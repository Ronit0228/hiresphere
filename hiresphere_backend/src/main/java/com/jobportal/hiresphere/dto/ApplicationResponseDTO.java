package com.jobportal.hiresphere.dto;

import com.jobportal.hiresphere.enums.ApplicationStatus;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.UUID;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ApplicationResponseDTO {

    private UUID id;
    private JobDTO job;
    private FetchUserDetailsDTO applicant;
    private String coverLetter;
    private ApplicationStatus status;
    private LocalDateTime appliedAt;

}
