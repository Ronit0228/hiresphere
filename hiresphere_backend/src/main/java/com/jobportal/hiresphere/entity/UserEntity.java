package com.jobportal.hiresphere.entity;

import com.jobportal.hiresphere.enums.AuthProvider;
import com.jobportal.hiresphere.enums.UserRole;
import jakarta.persistence.*;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

@Getter
@Setter
@Builder
@Entity
@AllArgsConstructor
@NoArgsConstructor
@Table(
        name = "users",
        indexes = {
                @Index(name = "idx_fullName", columnList = "fullName"),
                @Index(name = "idx_country", columnList = "country"),
                @Index(name = "idx_city", columnList = "city"),
                @Index(name = "idx_country_city", columnList = "country, city"),
                @Index(name = "idx_occupationRole", columnList = "occupationRole")
        }
)
public class UserEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @NotBlank(message = "Full name is required")
    @Column(name = "full_name", nullable = false)
    private String fullName;

    @Email(message = "Invalid email format")
    @Column(name = "email", unique = true, nullable = false)
    @NotBlank(message = "Email is required")
    private String email;

    @Column(name = "about_user", columnDefinition = "TEXT")
    private String aboutUser;

    @Column(name = "occupation_role")
    private String occupationRole;

    @Column(name = "current_company")
    private String currentCompany;

    @Column(name = "github_url")
    private String githubUrl;

    @Column(name = "linkedin_url")
    private String linkedinUrl;

    @Column(name = "website_portfilio_url")
    private String websiteOrPortfolioUrl;

    @Column(name = "country")
    private String country;

    @Column(name = "city")
    private String city;

    @Column(name = "profile_avatar")
    private String profileAvatar;

    @Column(name = "password")
    @Size(min = 8, message = "Password must be at least 8 characters long")
    private String password;

    @Enumerated(EnumType.STRING)
    @Column(name = "role", nullable = false)
    @NotNull(message = "Role is required")
    private UserRole role;

    @NotNull(message = "Auth provider is required")
    @Enumerated(EnumType.STRING)
    @Column(name = "auth_provider", nullable = false)
    private AuthProvider authProvider;

    @Column(name = "provider_id")
    private String providerId;

    @Column(name = "verified", nullable = false)
    private boolean verified = false;

    @Column(name = "resume_path")
    private String resumePath;

    @CreationTimestamp
    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @OneToMany(mappedBy = "projectOwner", cascade = CascadeType.ALL, fetch = FetchType.LAZY, orphanRemoval = true)
    private List<ProjectEntity> allProjects = new ArrayList<>();

    @OneToMany(mappedBy = "applicant", cascade = CascadeType.ALL, fetch = FetchType.LAZY, orphanRemoval = true)
    private List<SavedJobs> savedJobs = new ArrayList<>();

    @OneToMany(mappedBy = "applicant", cascade = CascadeType.ALL, fetch = FetchType.LAZY, orphanRemoval = true)
    private List<Application> applications = new ArrayList<>();

    @OneToMany(mappedBy = "author", cascade = CascadeType.ALL, fetch = FetchType.LAZY, orphanRemoval = true)
    private List<BlogEntity> blogs = new ArrayList<>();

}
