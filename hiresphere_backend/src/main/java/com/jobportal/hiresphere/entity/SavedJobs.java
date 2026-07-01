package com.jobportal.hiresphere.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotNull;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDateTime;
import java.util.UUID;

@Getter
@Setter
@Builder
@Entity
@AllArgsConstructor
@NoArgsConstructor
@Table(
        name = "saved_jobs",
        indexes = {
                @Index(name = "idx_saved_jobs_applicant", columnList = "applicant_id"),
                @Index(name = "idx_saved_jobs_job", columnList = "job_id")
        },
        uniqueConstraints = {
                @UniqueConstraint(
                        name = "uk_saved_job_applicant_job",
                        columnNames = {"applicant_id", "job_id"}
                )
        }
)
public class SavedJobs {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @NotNull(message = "Applicant is required")
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "applicant_id", nullable = false)
    private UserEntity applicant;

    @NotNull(message = "Job is required")
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "job_id", nullable = false)
    private JobEntity job;

    @CreationTimestamp
    @Column(name = "saved_at", nullable = false, updatable = false)
    private LocalDateTime savedAt;
}
