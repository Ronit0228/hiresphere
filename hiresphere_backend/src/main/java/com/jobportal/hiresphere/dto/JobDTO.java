package com.jobportal.hiresphere.dto;

import com.jobportal.hiresphere.entity.UserEntity;
import com.jobportal.hiresphere.enums.JobType;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.UUID;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class JobDTO {

    private UUID id;
    private String jobTitle;
    private String jobDescription;
    private String companyName;
    private String companyLogo;
    private String companyWebsite;
    private Integer jobOpening;
    private String location;
    private JobType jobType;
    private Integer minSalary;
    private Integer maxSalary;
    private String salaryCurrency;
    private LocalDate deadLine;
    private Boolean active = true;
    private LocalDateTime postedAt;
    private String tags;
    private String category;
    private String postedBy;

}
