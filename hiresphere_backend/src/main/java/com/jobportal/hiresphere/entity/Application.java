package com.jobportal.hiresphere.entity;

import com.jobportal.hiresphere.enums.ApplicationStatus;
import jakarta.persistence.*;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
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
        name = "job_applications",

        indexes = {
                @Index(name = "idx_applicant_id", columnList = "applicant_id"),
                @Index(name = "idx_job_id", columnList = "job_id"),
                @Index(name = "idx_job_status", columnList = "job_id, status")
        },

        uniqueConstraints = {
                @UniqueConstraint(
                        name = "uk_applicant_job",
                        columnNames = {"applicant_id", "job_id"}
                )
        }
)
public class Application {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @ManyToOne
    @JoinColumn(name = "applicant_id", nullable = false)
    @NotNull(message = "Applicant is required")
    private UserEntity applicant;

    @ManyToOne
    @JoinColumn(name = "job_id", nullable = false)
    @NotNull(message = "Job is required")
    private JobEntity job;

    @Column(name = "cover_letter", columnDefinition = "TEXT")
    @Size(max = 2000, message = "Cover letter must not exceed 2000 characters")
    private String coverLetter;

    @NotNull(message = "Status is required")
    @Enumerated(EnumType.STRING)
    @Column(name = "status", nullable = false)
    private ApplicationStatus status = ApplicationStatus.APPLIED;

    @CreationTimestamp
    @Column(name = "applied_at", nullable = false, updatable = false)
    private LocalDateTime appliedAt;

}
