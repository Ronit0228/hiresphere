package com.jobportal.hiresphere.dto;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.UUID;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ApplicationDTO {

    @NotNull(message = "Job id is required")
    private UUID jobId;

    @Size(max = 2000, message = "Cover letter must not exceed 2000 characters")
    private String coverLetter;

}
