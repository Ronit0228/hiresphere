package com.jobportal.hiresphere.service;

import com.jobportal.hiresphere.dto.ApplicationDTO;
import com.jobportal.hiresphere.dto.ApplicationResponseDTO;
import com.jobportal.hiresphere.entity.Application;
import com.jobportal.hiresphere.entity.JobEntity;
import com.jobportal.hiresphere.entity.UserEntity;
import com.jobportal.hiresphere.enums.ApplicationStatus;
import com.jobportal.hiresphere.exception.exceptionclasses.DuplicateApplicationException;
import com.jobportal.hiresphere.exception.exceptionclasses.ResourceNotFoundException;
import com.jobportal.hiresphere.mapper.ApplicationMapper;
import com.jobportal.hiresphere.repository.ApplicationRepository;
import com.jobportal.hiresphere.repository.JobsRepository;
import com.jobportal.hiresphere.repository.UserRepository;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ApplicationService {

    private final ApplicationRepository applicationRepository;
    private final UserRepository userRepository;
    private final JobsRepository jobsRepository;
    private final ApplicationMapper applicationMapper;

    @Transactional
    public ApplicationResponseDTO applyApplication(Authentication authentication, ApplicationDTO applicationDTO) {

        // 1. Resolve the logged-in applicant
        String email = authentication.getName(); // adjust based on what your principal stores
        UserEntity applicant = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("Authenticated user not found"));

        // 2. Resolve the job being applied to
        JobEntity job = jobsRepository.findById(applicationDTO.getJobId())
                .orElseThrow(() -> new ResourceNotFoundException("Job not found"));

        // 3. Guard: job must be active
        if (Boolean.FALSE.equals(job.getActive())) {
            throw new IllegalStateException("This job is no longer accepting applications");
        }

        // 4. Guard: prevent duplicate applications (defense-in-depth alongside the DB unique constraint)
        boolean alreadyApplied = applicationRepository
                .existsByApplicant_IdAndJob_Id(applicant.getId(), job.getId());
        if (alreadyApplied) {
            throw new DuplicateApplicationException("You have already applied to this job");
        }

        // 5. Build and save
        Application application = Application.builder()
                .applicant(applicant)
                .job(job)
                .coverLetter(applicationDTO.getCoverLetter())
                .status(ApplicationStatus.APPLIED)
                .build();

        try {
            Application saved = applicationRepository.save(application);
            return applicationMapper.mapToDTO(saved);
        } catch (DataIntegrityViolationException e) {
            // race-condition fallback if two requests slip past the existsBy check at once
            throw new DuplicateApplicationException("You have already applied to this job");
        }
    }

    public List<ApplicationResponseDTO> allAppliedApplication(Authentication authentication) {
        String email = authentication.getName(); // adjust based on what your principal stores
        UserEntity applicant = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("Authenticated user not found"));

        List<Application> applicationList = applicationRepository.findByApplicant(applicant);

        return applicationList.stream().map(applicationMapper::mapToDTO).toList();
    }

    public List<ApplicationResponseDTO> allApplicationsForRecruiter(Authentication authentication) {
        String email = authentication.getName();
        // verify recruiter exists
        userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("Authenticated user not found"));

        List<Application> applicationList = applicationRepository.findByJob_PostedBy_Email(email);

        return applicationList.stream().map(applicationMapper::mapToDTO).toList();
    }
}
