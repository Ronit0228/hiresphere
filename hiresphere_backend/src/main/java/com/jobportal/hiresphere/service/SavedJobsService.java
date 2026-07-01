package com.jobportal.hiresphere.service;

import com.jobportal.hiresphere.dto.SaveJobRequestDTO;
import com.jobportal.hiresphere.dto.SavedJobsResponse;
import com.jobportal.hiresphere.entity.JobEntity;
import com.jobportal.hiresphere.entity.SavedJobs;
import com.jobportal.hiresphere.entity.UserEntity;
import com.jobportal.hiresphere.exception.exceptionclasses.ResourceNotFoundException;
import com.jobportal.hiresphere.exception.exceptionclasses.UserNotFoundException;
import com.jobportal.hiresphere.mapper.SavedJobsMapper;
import com.jobportal.hiresphere.repository.JobsRepository;
import com.jobportal.hiresphere.repository.SavedJobsRepository;
import com.jobportal.hiresphere.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class SavedJobsService {

    private final UserRepository userRepository;
    private final JobsRepository jobsRepository;
    private final SavedJobsRepository savedJobsRepository;
    private final SavedJobsMapper savedJobsMapper;

    @Transactional
    public SavedJobsResponse saveJob(SaveJobRequestDTO saveJobRequest, Authentication authentication) {
        System.out.println("Now request is in service ");
        String email = authentication.getName();

        UserEntity user = userRepository.findByEmail(email).orElseThrow(() -> new UserNotFoundException("User not found"));
        JobEntity job = jobsRepository.findById(saveJobRequest.getJobId()).orElseThrow(() -> new ResourceNotFoundException("Job not found"));
        if(savedJobsRepository.existsByApplicantAndJob(user, job)) {
            throw new IllegalArgumentException("Job already saved");
        }

        SavedJobs savedJobs = SavedJobs.builder()
                .applicant(user)
                .job(job)
                .savedAt(LocalDateTime.now())
                .build();

        savedJobs = savedJobsRepository.save(savedJobs);
        return savedJobsMapper.mapEntityToDto(savedJobs);
    }


    public List<SavedJobsResponse> getSavedJobs(Authentication authentication) {
        String email = authentication.getName();
        UserEntity user = userRepository.findByEmail(email).orElseThrow(() -> new UserNotFoundException("User not found"));
        return savedJobsRepository.findByApplicant(user).stream().map(savedJobsMapper::mapEntityToDto).toList();
    }

    public List<SavedJobsResponse> getSavedJobsWithKeyword(Authentication authentication, String keyword) {
        String email = authentication.getName();

        UserEntity user = userRepository.findByEmail(email).orElseThrow(() -> new UserNotFoundException("User not found"));

        return savedJobsRepository.findSavedJobsByKeyword(user, keyword).stream().map(savedJobsMapper::mapEntityToDto).toList();
    }

    public void deleteSavedJobs(Authentication authentication, UUID savedJobId) {
        String email = authentication.getName();
        UserEntity user = userRepository.findByEmail(email).orElseThrow(() -> new UserNotFoundException("User not found"));

        savedJobsRepository.deleteByIdAndApplicant(savedJobId, user);
    }

}
