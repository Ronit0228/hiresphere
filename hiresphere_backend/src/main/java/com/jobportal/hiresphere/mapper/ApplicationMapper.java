package com.jobportal.hiresphere.mapper;

import com.jobportal.hiresphere.dto.ApplicationResponseDTO;
import com.jobportal.hiresphere.entity.Application;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class ApplicationMapper {

    private final JobToDTO jobToDTO;
    private final UserToFetchDetailsDTO userToFetchDetailsDTO;

    public ApplicationResponseDTO mapToDTO(Application application) {

        return ApplicationResponseDTO.builder()
                .id(application.getId())
                .job(jobToDTO.mapToDTO(application.getJob()))
                .applicant(userToFetchDetailsDTO.mapEntityDto(application.getApplicant()))
                .coverLetter(application.getCoverLetter())
                .status(application.getStatus())
                .appliedAt(application.getAppliedAt())
                .build();
    }
}
