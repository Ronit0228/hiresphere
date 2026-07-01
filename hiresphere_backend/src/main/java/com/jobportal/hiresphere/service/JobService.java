package com.jobportal.hiresphere.service;

import com.jobportal.hiresphere.dto.JobDTO;
import com.jobportal.hiresphere.entity.JobEntity;
import com.jobportal.hiresphere.entity.UserEntity;
import com.jobportal.hiresphere.exception.exceptionclasses.ResourceNotFoundException;
import com.jobportal.hiresphere.exception.exceptionclasses.UserNotFoundException;
import com.jobportal.hiresphere.mapper.JobToDTO;
import com.jobportal.hiresphere.pages.RestPageImpl;
import com.jobportal.hiresphere.repository.JobsRepository;
import com.jobportal.hiresphere.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.redis.core.RedisTemplate;
import tools.jackson.core.JacksonException;
import tools.jackson.core.type.TypeReference;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;
import tools.jackson.databind.ObjectMapper;

import java.time.Duration;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Set;
import java.util.UUID;

@Slf4j
@Service
@RequiredArgsConstructor
public class JobService {

    private final JobsRepository jobsRepository;
    private final UserRepository userRepository;
    private final JobToDTO jobToDTO;
    private final RedisTemplate<String, String> redisTemplate;
    private final ObjectMapper objectMapper;

    private static final TypeReference<RestPageImpl<JobDTO>> JOBS_TYPE_PAGE =
            new TypeReference<RestPageImpl<JobDTO>>() {};

    private final static String ALL_JOBS_PREFIX = "projects:all:";
    private final static String SEARCH_KEY_PREFIX = "projects:search:byKeyword:";
    private final static Duration CACHE_TTL = Duration.ofHours(6);

    public JobDTO postJob(Authentication authentication, JobDTO jobDTO) {
        String email = authentication.getName();
        UserEntity user = userRepository.findByEmail(email).orElseThrow(
                () -> new UserNotFoundException("User not found with this email: " + email)
        );

        JobEntity jobEntity = JobEntity.builder()
                .jobTitle(jobDTO.getJobTitle())
                .jobDescription(jobDTO.getJobDescription())
                .companyName(user.getFullName())
                .companyLogo(user.getProfileAvatar())
                .companyWebsite(user.getWebsiteOrPortfolioUrl())
                .jobOpening(jobDTO.getJobOpening())
                .location(jobDTO.getLocation())
                .jobType(jobDTO.getJobType())
                .minSalary(jobDTO.getMinSalary())
                .maxSalary(jobDTO.getMaxSalary())
                .salaryCurrency(jobDTO.getSalaryCurrency())
                .deadLine(jobDTO.getDeadLine())
                .active(true)
                .postedAt(LocalDateTime.now())
                .tags(jobDTO.getTags())
                .category(jobDTO.getCategory())
                .postedBy(user)
                .build();

        jobEntity = jobsRepository.save(jobEntity);
        evictJobCaches();
        return jobToDTO.mapToDTO(jobEntity);
    }

    public Page<JobDTO> getAllJobs(Pageable pageable) {
        String cacheKey = ALL_JOBS_PREFIX + "_page_" + pageable.getPageNumber() + "_size_" + pageable.getPageSize();

        String cached = redisTemplate.opsForValue().get(cacheKey);
        if(cached != null) {
            log.info("Cache hit for the jobs");
            try {
                return objectMapper.readValue(
                        objectMapper.tokenStreamFactory().createParser(cached), JOBS_TYPE_PAGE
                );
            } catch (Exception e) {
                log.error("Failed to deserialize Jobs from cache, falling back to DB", e);
            }
        }

        Page<JobEntity> allJobs = jobsRepository.findAll(pageable);
        Page<JobDTO> allJobsToDto = allJobs.map(jobToDTO::mapToDTO);

        log.info("re-cache jobs to redis from user service");

        try{
            redisTemplate.opsForValue().set(cacheKey, objectMapper.writeValueAsString(allJobsToDto), CACHE_TTL);
        } catch (Exception e){
            log.error("Failed to save Jobs to cache", e);
        }

        return allJobsToDto;
    }

    public Page<JobDTO> getJobByKeywordForAll(Pageable pageable, String keyword) {
        String cacheKey = SEARCH_KEY_PREFIX + keyword.toLowerCase() + "_page_" + pageable.getPageNumber() + "_size_" + pageable.getPageSize();

        String cached = redisTemplate.opsForValue().get(cacheKey);
        if(cached != null) {
            log.info("cache hit for jobs by keyword");
            try {
                return objectMapper.readValue(
                        objectMapper.tokenStreamFactory().createParser(cached), JOBS_TYPE_PAGE
                );
            } catch (Exception e) {
                log.error("Failed to deserialize Jobs from cache, falling back to DB", e);
            }
        }

        Page<JobEntity> allSearchedJobs = jobsRepository.findByKeywordInAllJobs(keyword, pageable);
        Page<JobDTO> allSearchedJobsToDto = allSearchedJobs.map(jobToDTO::mapToDTO);

        log.info("Re-cache the redis for the search jobs");

        try {
            redisTemplate.opsForValue().set(cacheKey, objectMapper.writeValueAsString(allSearchedJobsToDto), CACHE_TTL);
        } catch (Exception e) {
            log.error("Failed to save search Jobs to cache", e);
        }

        return allSearchedJobsToDto;
    }

    public List<JobDTO> getAllPostedJobOfAuthenticateUser(Authentication authentication) {
        String email = authentication.getName();
        UserEntity user = userRepository.findByEmail(email).orElseThrow(
                () -> new UserNotFoundException("User not found with this email: " + email)
        );

        List<JobEntity> allPostedJobs = jobsRepository.findByPostedBy(user);

        return allPostedJobs.stream().map(jobToDTO::mapToDTO).toList();
    }

    public List<JobDTO> searchByKeywordInOwnPostedJobs(Authentication authentication, String keyword) {
        String email = authentication.getName();
        UserEntity user = userRepository.findByEmail(email).orElseThrow(
                () -> new UserNotFoundException("User not found with this email: " + email)
        );

        List<JobEntity> allJobs = jobsRepository.findByKeywordInOwnPostedJobs(keyword, user);

        return allJobs.stream().map(jobToDTO::mapToDTO).toList();
    }

    public JobDTO findById(UUID id) {

        JobEntity job = jobsRepository.findById(id).orElseThrow(
                () -> new ResourceNotFoundException("Job not found.")
        );

        return jobToDTO.mapToDTO(job);
    }

    public void deleteJob(Authentication authentication, UUID id) {
        System.out.println("Request is coming in the delete job in job service ");
        String email = authentication.getName();
        UserEntity user = userRepository.findByEmail(email).orElseThrow(
                () -> new UserNotFoundException("User not found with this email: " + email)
        );

        int deletedCount = jobsRepository.deleteJob(id, user);
        if (deletedCount == 0) {
            throw new ResourceNotFoundException("Job not found or you don't have permission to delete it.");
        }
        evictJobCaches();
    }

    private void evictJobCaches() {
        Set<String> allJobsKeys = redisTemplate.keys(ALL_JOBS_PREFIX + "*");
        Set<String> searchKeys = redisTemplate.keys(SEARCH_KEY_PREFIX + "*");
        if (allJobsKeys != null && !allJobsKeys.isEmpty()) redisTemplate.delete(allJobsKeys);
        if (searchKeys != null && !searchKeys.isEmpty()) redisTemplate.delete(searchKeys);
    }
}
