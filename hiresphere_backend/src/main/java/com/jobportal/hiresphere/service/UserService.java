package com.jobportal.hiresphere.service;

import com.jobportal.hiresphere.dto.FetchUserDetailsDTO;
import com.jobportal.hiresphere.dto.RegisterEmailDTO;
import com.jobportal.hiresphere.dto.UpdateDTO;
import com.jobportal.hiresphere.entity.RegisterEmailEntity;
import com.jobportal.hiresphere.entity.UserEntity;
import com.jobportal.hiresphere.exception.exceptionclasses.UserAlreadyExistException;
import com.jobportal.hiresphere.exception.exceptionclasses.UserNotFoundException;
import com.jobportal.hiresphere.mapper.UserToFetchDetailsDTO;
import com.jobportal.hiresphere.mapper.UserToUpdateDTO;
import com.jobportal.hiresphere.pages.RestPageImpl;
import com.jobportal.hiresphere.repository.ApplicationRepository;
import com.jobportal.hiresphere.repository.RegisterEmailEntityRepository;
import com.jobportal.hiresphere.repository.SavedJobsRepository;
import com.jobportal.hiresphere.repository.UserRepository;
import com.jobportal.hiresphere.token.RefreshTokenRepository;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.http.HttpHeaders;
import org.springframework.http.ResponseCookie;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import tools.jackson.core.JacksonException;
import tools.jackson.databind.ObjectMapper;
import tools.jackson.core.type.TypeReference;

import java.time.Duration;
import java.util.UUID;

@Service
@RequiredArgsConstructor
@Slf4j
public class UserService {

    private final UserRepository userRepository;
    private final RegisterEmailEntityRepository registerEmailEntityRepository;
    private final RefreshTokenRepository refreshTokenRepository;
    private final ApplicationRepository applicationRepository;
    private final SavedJobsRepository savedJobsRepository;
    private final RedisTemplate<String, String> redisTemplate;
    private final ObjectMapper redisObjectMapper;
    private final UserToFetchDetailsDTO userToFetchDetailsDTO;
    private final UserToUpdateDTO userToUpdateDTO;

    private static final String ALL_CANDIDATE_PREFIX = "user:candidate:all";
    private static final String CACHE_KEY_PREFIX = "user:canditate:";
    private static final Duration CACHE_TTL = Duration.ofHours(6);

    private static final TypeReference<RestPageImpl<FetchUserDetailsDTO>> CANDIDATE_PAGE_TYPE =
            new TypeReference<RestPageImpl<FetchUserDetailsDTO>>() {};

    public String getAvatar(String fullName) {
        String[] nameParts = fullName.trim().split(" ");

        String avatar;

        if(nameParts.length >= 2) {
            avatar = ("" + nameParts[0].charAt(0) + nameParts[1].charAt(0)).toUpperCase();
        } else {
            avatar = nameParts[0].substring(0, Math.min(2, nameParts[0].length())).toUpperCase();
        }

        return avatar;
    }

    public UpdateDTO updateUser(Authentication authentication, UpdateDTO updateDTO) {
        String email = authentication.getName();

        UserEntity user = userRepository.findByEmail(email).orElseThrow(() ->
                new UserNotFoundException("User not found " + email));

        if(updateDTO.getEmail() != null && !updateDTO.getEmail().isBlank()) {
            user.setEmail(updateDTO.getEmail());
        }

        if (updateDTO.getGithubUrl() != null && !updateDTO.getGithubUrl().isBlank()) {
            user.setGithubUrl(updateDTO.getGithubUrl());
        }

        if(updateDTO.getLinkedinUrl() != null && !updateDTO.getLinkedinUrl().isBlank()){
            user.setLinkedinUrl(updateDTO.getLinkedinUrl());
        }

        if(updateDTO.getFullName() != null && !updateDTO.getFullName().isBlank()) {
            user.setFullName(updateDTO.getFullName());
            user.setProfileAvatar(getAvatar(updateDTO.getFullName()));
        }

        if(updateDTO.getCity() != null && !updateDTO.getCity().isBlank()){
            user.setCity(updateDTO.getCity());
        }

        if(updateDTO.getCountry() != null && !updateDTO.getCountry().isBlank()) {
            user.setCountry(updateDTO.getCountry());
        }

        if(updateDTO.getResumePath() != null && !updateDTO.getResumePath().isBlank()){
            user.setResumePath(updateDTO.getResumePath());
        }

        if(updateDTO.getCurrentCompany() != null && !updateDTO.getCurrentCompany().isBlank()){
            user.setCurrentCompany(updateDTO.getCurrentCompany());
        }

        if (updateDTO.getOccupationRole() != null && !updateDTO.getOccupationRole().isBlank()) {
            user.setOccupationRole(updateDTO.getOccupationRole());
        }

        if(updateDTO.getAboutUser() != null && !updateDTO.getAboutUser().isBlank()){
            user.setAboutUser(updateDTO.getAboutUser());
        }

        if(updateDTO.getWebsiteOrPortfolioUrl() != null && !updateDTO.getWebsiteOrPortfolioUrl().isBlank()){
            user.setWebsiteOrPortfolioUrl(updateDTO.getWebsiteOrPortfolioUrl());
        }

        if(updateDTO.getProfileAvatar() != null && !updateDTO.getProfileAvatar().isBlank()) {
            user.setProfileAvatar(updateDTO.getProfileAvatar());
        }

        userRepository.save(user);

        return userToUpdateDTO.mapIntoDto(user);
    }

    @Transactional
    public void deleteUser(Authentication authentication, HttpServletResponse response) {
        String email = authentication.getName();

        UserEntity user = userRepository.findByEmail(email).orElseThrow(() ->
                new UserNotFoundException("User not found " + email));

        ResponseCookie deleteCookie = ResponseCookie.from("refreshToken", "")
                .httpOnly(true)
                .secure(false)
                .path("/")
                .maxAge(0)
                .sameSite("Lax")
                .build();

        response.addHeader(
                HttpHeaders.SET_COOKIE,
                deleteCookie.toString()
        );

        refreshTokenRepository.deleteByUserId(user.getId());
        savedJobsRepository.deleteByApplicant(user);
        applicationRepository.deleteByApplicant(user);
        userRepository.deleteById(user.getId());
    }

    public FetchUserDetailsDTO fetchUserPersonalDetail(Authentication authentication) {

        String email = authentication.getName();

        UserEntity user = userRepository.findByEmail(email).orElseThrow(() ->
                new UserNotFoundException("User not found " + email));


        return userToFetchDetailsDTO.mapEntityDto(user);
    }

    public RegisterEmailDTO registerEmail(RegisterEmailDTO registerEmailDTO) {
        if(registerEmailEntityRepository.existsByEmail(registerEmailDTO.getEmail())){
            throw new UserAlreadyExistException("Email Registered already");
        }
        RegisterEmailEntity registerEmail = registerEmailEntityRepository.save(
                RegisterEmailEntity.builder().email(registerEmailDTO.getEmail()).build()
        );

        return new RegisterEmailDTO(
                registerEmail.getEmail()
        );
    }

    public Page<FetchUserDetailsDTO> getAllCandidate(Pageable pageable) {
        String cacheKey = ALL_CANDIDATE_PREFIX + "_page_" + pageable.getPageNumber() + "_size_" + pageable.getPageSize();

        String cached = redisTemplate.opsForValue().get(cacheKey);
        if(cached != null) {
            log.info("Cache HIT for all Candidates");
            try {
                // Deserialize back into our Page implementation
                return redisObjectMapper.readValue(
                        redisObjectMapper.tokenStreamFactory().createParser(cached),
                        CANDIDATE_PAGE_TYPE
                );
            } catch (Exception e) {
                log.error("Failed to deserialize candidates from cache, falling back to DB", e);
            }
        }

        log.info("DB hit for the all the candidates");
        Page<UserEntity> userEntityPage = userRepository.findAll(pageable);
        Page<FetchUserDetailsDTO> usersDetails = userEntityPage.map(userToFetchDetailsDTO::mapEntityDto);

        log.info("re-cache to redis from user service");
        try {
            redisTemplate.opsForValue().set(cacheKey, redisObjectMapper.writeValueAsString(usersDetails), CACHE_TTL);
        } catch (JacksonException e) {
            throw new RuntimeException(e);
        } catch (Exception e) {
            log.error("Failed to save candidates to cache", e);
        }

        return usersDetails;
    }

    public Page<FetchUserDetailsDTO> getCandidateWithKeyWord(String keyword, Pageable pageable) {
        String cacheKey = CACHE_KEY_PREFIX
                + keyword.toLowerCase().replace(" ", "_")
                + "_page_" + pageable.getPageNumber()
                + "_size_" + pageable.getPageSize();

        String cached = redisTemplate.opsForValue().get(cacheKey);

        if (cached != null) {
            log.info("Cache HIT for candidates with keyword");
            try {
                return redisObjectMapper.readValue(
                        redisObjectMapper.tokenStreamFactory().createParser(cached),
                        CANDIDATE_PAGE_TYPE  // ← same TypeReference as getAllCandidate
                );
            } catch (JacksonException e) {
                throw new RuntimeException(e);
            } catch (Exception e) {
                log.error("Failed to deserialize candidates from cache, falling back to DB", e);
            }
        }

        log.info("DB hit for the all the candidates, from with key");
        Page<UserEntity> usersPage  = userRepository.findUserByKeyword(keyword, pageable);

        Page<FetchUserDetailsDTO> usersDetails = usersPage.map(userToFetchDetailsDTO::mapEntityDto);
        log.info("re-cache to redis from user service, with keyword");
        try {  // ← wrapped in try-catch
            redisTemplate.opsForValue().set(
                    cacheKey,
                    redisObjectMapper.writeValueAsString(usersDetails),
                    CACHE_TTL
            );
        } catch (Exception e) {
            log.error("Failed to cache candidates with keyword", e);
        }

        return usersDetails;
    }

    public FetchUserDetailsDTO getCandidateProfile(UUID id) {
        UserEntity user = userRepository.findById(id).orElseThrow(() -> new UserNotFoundException("User not found"));
        return userToFetchDetailsDTO.mapEntityDto(user);
    }

}
