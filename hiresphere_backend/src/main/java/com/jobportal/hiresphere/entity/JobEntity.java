package com.jobportal.hiresphere.entity;

import com.jobportal.hiresphere.enums.JobType;
import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import lombok.*;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.UUID;

@Getter
@Setter
@Builder
@Entity
@AllArgsConstructor
@NoArgsConstructor
@Table(
        name = "jobs",
        indexes = {
                @Index(name = "idx_job_title", columnList = "job_title"),
                @Index(name = "idx_company_name", columnList = "company_name"),
                @Index(name = "idx_location", columnList = "location"),
                @Index(name = "idx_job_type", columnList = "job_type"),
                @Index(name = "idx_location_job_type", columnList = "location, job_type"),
                @Index(name = "idx_job_title_location", columnList = "job_title, location"),
                @Index(name = "idx_postedBy", columnList = "recruiter_name")
        }
)
public class JobEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Column(name = "job_title", nullable = false)
    @NotBlank(message = "Job title is required")
    private String jobTitle;

    @Column(name = "job_description", columnDefinition = "TEXT")
    private String jobDescription;

    @Column(name = "company_name", nullable = false)
    @NotBlank(message = "Company name is required")
    private String companyName;

    @Column(name = "company_logo")
    private String companyLogo;

    @Column(name = "company_website")
    private String companyWebsite;

    @Column(name = "job_opening")
    private Integer jobOpening;

    @Column(name = "location", nullable = false)
    @NotBlank(message = "Job location is required")
    private String location;

    @Enumerated(EnumType.STRING)
    @Column(name = "job_type")
    private JobType jobType;

    @Column(name = "min_salary")
    private Integer minSalary;

    @Column(name = "max_salary")
    private Integer maxSalary;

    @Column(name = "salary_currency")
    private String salaryCurrency;

    @Column(name = "deadline")
    private LocalDate deadLine;

    @Column(name = "active")
    private Boolean active = true;

    @Column(name = "posted_at")
    private LocalDateTime postedAt;

    @Column(name = "tags", columnDefinition = "TEXT")
    private String tags;

    @Column(name = "category")
    private String category;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "recruiter_name")
    private UserEntity postedBy;

    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @PrePersist
    public void prePersist() {
        this.createdAt = LocalDateTime.now();
        if (this.postedAt == null) this.postedAt = LocalDateTime.now();
    }
}
