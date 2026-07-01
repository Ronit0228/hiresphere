package com.jobportal.hiresphere.service;

import com.jobportal.hiresphere.dto.ProjectDTO;
import com.jobportal.hiresphere.entity.ProjectEntity;
import com.jobportal.hiresphere.entity.UserEntity;
import com.jobportal.hiresphere.exception.exceptionclasses.ResourceNotFoundException;
import com.jobportal.hiresphere.exception.exceptionclasses.UserNotFoundException;
import com.jobportal.hiresphere.mapper.ProjectToDTO;
import com.jobportal.hiresphere.pages.RestPageImpl;
import com.jobportal.hiresphere.repository.ProjectRepository;
import com.jobportal.hiresphere.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import tools.jackson.core.JacksonException;
import tools.jackson.core.type.TypeReference;
import tools.jackson.databind.ObjectMapper;

import java.time.Duration;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
@Slf4j
public class ProjectService {


    private static final TypeReference<RestPageImpl<ProjectDTO>> PROJECTS_PAGE_TYPE =
            new TypeReference<RestPageImpl<ProjectDTO>>() {};
    private final static String ALL_PROJECTS_PREFIX = "projects:all:";
    private final static String SEARCH_KEY_PREFIX = "project:search:key";

    private static final Duration CACHE_TTL = Duration.ofHours(6);

    private final ProjectRepository projectRepository;
    private final UserRepository userRepository;
    private final ProjectToDTO projectToDTO;
    private final RedisTemplate<String, String> redisTemplate;
    private final ObjectMapper objectMapper;

    public ProjectDTO saveProject(Authentication authentication, ProjectDTO projectDTO){
        String email = authentication.getName();
        UserEntity user = userRepository.findByEmail(email).orElseThrow(() -> new UserNotFoundException("user no found"));

        ProjectEntity projectEntity = ProjectEntity.builder()
                .projectName(projectDTO.getProjectName())
                .projectDescription(projectDTO.getProjectDescription())
                .projectUrl(projectDTO.getProjectUrl())
                .projectTagline(projectDTO.getProjectTagline())
                .githubUrl(projectDTO.getGithubUrl())
                .techStack(projectDTO.getTechStack())
                .type(projectDTO.getType())
                .role(projectDTO.getRole())
                .status(projectDTO.getStatus())
                .projectOwner(user)
                .build();

        projectEntity = projectRepository.save(projectEntity);


        return projectToDTO.mapToDTO(projectEntity);
    }

    public Page<ProjectDTO> getAllProjects(Pageable pageable) {
        String cacheKey = ALL_PROJECTS_PREFIX + "_page_" + pageable.getPageNumber() + "_size_" + pageable.getPageSize();

        String cached = redisTemplate.opsForValue().get(cacheKey);
        if(cached != null) {
            log.info("Cache HIT for all Projects");
            try {
                return objectMapper.readValue(
                        objectMapper.tokenStreamFactory().createParser(cached), PROJECTS_PAGE_TYPE
                );
            } catch (Exception e) {
                log.error("Failed to deserialize Projects from cache, falling back to DB", e);
            }
        }

        Page<ProjectEntity> allProjects = projectRepository.findAll(pageable);
        Page<ProjectDTO> projectDTOPage = allProjects.map(projectToDTO::mapToDTO);

        log.info("re-cache to redis from user service");

        try {
            redisTemplate.opsForValue().set(cacheKey, objectMapper.writeValueAsString(projectDTOPage), CACHE_TTL);
        } catch (Exception e) {
            log.error("Failed to save Projects to cache", e);
        }

        return projectDTOPage;
    }

    public Page<ProjectDTO> getProjectsWithKeywordForAll(String keyword, Pageable pageable) {

        String cacheKey = SEARCH_KEY_PREFIX
                + keyword.toLowerCase().replace(" ", "_")
                + "_page_" + pageable.getPageNumber()
                + "_size_" + pageable.getPageSize();
        String cached = redisTemplate.opsForValue().get(cacheKey);

        if(cached != null) {
            log.info("Cache hit for the fetch projects");
            return objectMapper.readValue(
                    objectMapper.tokenStreamFactory().createParser(cached),
                    PROJECTS_PAGE_TYPE
            );
        }

        log.info("DB hit for the Projects");
        Page<ProjectEntity> allProjects = projectRepository.findByKeywordInAllProjects(keyword, pageable);
        Page<ProjectDTO> projectDTOPage = allProjects.map(projectToDTO::mapToDTO);

        log.info("re-Cache the Redis");
        try {
            redisTemplate.opsForValue().set(cacheKey, objectMapper.writeValueAsString(projectDTOPage), CACHE_TTL);
        } catch (JacksonException e) {
            throw new RuntimeException(e);
        } catch (Exception e){
            log.error("Failed to save projects in cache");
        }

        return projectDTOPage;
    }

    public List<ProjectDTO> getAllOwnProjects(Authentication authentication) {
        String email = authentication.getName();
        UserEntity user = userRepository.findByEmail(email)
                .orElseThrow(() -> new UserNotFoundException("user no found"));

        List<ProjectEntity> projects = projectRepository.findByProjectOwner(user);

        return projects.stream().map(projectToDTO::mapToDTO).toList();
    }

    public List<ProjectDTO> getProjectsWithKeywordForAuthenticateUser(Authentication authentication, String keyword) {
        String email = authentication.getName();
        UserEntity user = userRepository.findByEmail(email)
                .orElseThrow(() -> new UserNotFoundException("user no found"));

        List<ProjectEntity> allProjects = projectRepository.findByKeywordInOwnProjects(user, keyword);
        return allProjects.stream().map(projectToDTO::mapToDTO).toList();
    }

    @Transactional
    public void deleteProject(Authentication authentication, UUID id) {
        String email = authentication.getName();

        UserEntity user = userRepository.findByEmail(email)
                .orElseThrow(() -> new UserNotFoundException("User not found"));

        projectRepository.deleteByIdAndProjectOwner(id, user);
    }

    public ProjectDTO getProjectById(UUID id) {
        ProjectEntity project = projectRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("projects not find"));

        return projectToDTO.mapToDTO(project);
    }
}
