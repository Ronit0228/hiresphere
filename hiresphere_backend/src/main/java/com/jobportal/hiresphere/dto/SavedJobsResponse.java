package com.jobportal.hiresphere.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.UUID;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class SavedJobsResponse {

    private UUID id;
    private UUID savedJobId;
    private String jobTitle;
    private UUID jobId;
    private String companyName;
}
