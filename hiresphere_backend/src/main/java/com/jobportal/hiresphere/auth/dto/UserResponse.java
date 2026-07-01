package com.jobportal.hiresphere.auth.dto;

import com.jobportal.hiresphere.enums.AuthProvider;
import com.jobportal.hiresphere.enums.UserRole;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.UUID;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class UserResponse{

    private String fullName;
    private String email;
    private String currentCompany;
    private String occupationRole;
    private String aboutUser;
    private String country;
    private String city;
    private UserRole role;
    private String githubUrl;
    private String linkedinUrl;
    private AuthProvider authProvider;
    private boolean verified;
    private String resumePath;
    private String profileAvatar;

}
