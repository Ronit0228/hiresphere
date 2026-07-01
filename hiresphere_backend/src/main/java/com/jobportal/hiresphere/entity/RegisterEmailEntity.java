package com.jobportal.hiresphere.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import lombok.*;

import java.util.UUID;

@Getter
@Setter
@Builder
@Entity
@AllArgsConstructor
@NoArgsConstructor
@Table(
        name = "register_emails_unauthorize_users",
        indexes = {
                @Index(name = "idx_email", columnList = "email")
        }
)
public class RegisterEmailEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Column(name = "email", nullable = false)
    @NotBlank(message = "Email is required")
    private String email;
}
