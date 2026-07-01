package com.jobportal.hiresphere.mapper;

import com.jobportal.hiresphere.dto.JobDTO;
import com.jobportal.hiresphere.entity.JobEntity;
import org.springframework.stereotype.Component;

@Component
public class JobToDTO {

    public JobDTO mapToDTO(JobEntity jobEntity) {
        return JobDTO.builder()
                .id(jobEntity.getId())
                .jobTitle(jobEntity.getJobTitle())
                .jobDescription(jobEntity.getJobDescription())
                .companyName(jobEntity.getCompanyName())
                .companyLogo(jobEntity.getCompanyLogo())
                .companyWebsite(jobEntity.getCompanyWebsite())
                .jobOpening(jobEntity.getJobOpening())
                .location(jobEntity.getLocation())
                .jobType(jobEntity.getJobType())
                .minSalary(jobEntity.getMinSalary())
                .maxSalary(jobEntity.getMaxSalary())
                .salaryCurrency(jobEntity.getSalaryCurrency())
                .deadLine(jobEntity.getDeadLine())
                .active(jobEntity.getActive())
                .postedAt(jobEntity.getPostedAt())
                .tags(jobEntity.getTags())
                .category(jobEntity.getCategory())
                .postedBy(jobEntity.getPostedBy().getFullName())
                .build();
    }
}
