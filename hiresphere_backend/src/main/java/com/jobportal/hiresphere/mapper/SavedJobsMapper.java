package com.jobportal.hiresphere.mapper;

import com.jobportal.hiresphere.dto.SavedJobsResponse;
import com.jobportal.hiresphere.entity.JobEntity;
import com.jobportal.hiresphere.entity.SavedJobs;
import org.springframework.stereotype.Component;

@Component
public class SavedJobsMapper {


    public SavedJobsResponse mapEntityToDto(SavedJobs savedJobs) {

        JobEntity job = savedJobs.getJob();

        return SavedJobsResponse.builder()
                .id(savedJobs.getId())
                .savedJobId(job.getId())
                .jobTitle(job.getJobTitle())
                .jobId(job.getId())
                .companyName(job.getCompanyName())
                .build();
    }

}
