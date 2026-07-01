package com.jobportal.hiresphere.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Table(
        name = "projects",
        indexes = {
                @Index(name = "idx_project_name", columnList = "project_name")
        }
)
public class ProjectEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Column(name = "project_name", nullable = false)
    @NotBlank(message = "Project name is required")
    private String projectName;

    @Column(name = "project_tagline")
    private String projectTagline;

    @Column(name = "project_description", nullable = false, columnDefinition = "TEXT")
    @NotBlank(message = "Project description is required")
    private String projectDescription;

    @Column(name = "project_url", nullable = false)
    @NotBlank(message = "Project live url is required")
    private String projectUrl;

    @Column(name = "github_url")
    private String githubUrl;

    // Stored as comma-separated string e.g. "React,Spring Boot,Redis"
    @Column(name = "tech_stack", columnDefinition = "TEXT")
    private String techStack;

    @Column(name = "project_type")
    private String type;         // e.g. "Web application", "Mobile app"

    @Column(name = "project_role")
    private String role;         // e.g. "Solo developer", "Team lead"

    @Column(name = "project_status")
    private String status;       // e.g. "Active", "Completed", "Archived"

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "project_owner", nullable = false)
    @NotNull(message = "Owner is required")
    private UserEntity projectOwner;

    @CreationTimestamp
    private LocalDateTime createdAt;

    @UpdateTimestamp
    private LocalDateTime updatedAt;
}