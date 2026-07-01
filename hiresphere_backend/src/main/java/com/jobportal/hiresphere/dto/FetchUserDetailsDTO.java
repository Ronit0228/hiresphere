package com.jobportal.hiresphere.dto;

import com.jobportal.hiresphere.entity.ProjectEntity;
import com.jobportal.hiresphere.enums.AuthProvider;
import com.jobportal.hiresphere.enums.UserRole;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;
import java.util.UUID;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class FetchUserDetailsDTO {

    private UUID id;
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
    private String websiteOrPortfolioUrl;
    private AuthProvider authProvider;
    private boolean verified;
    private String resumePath;
    private String profileAvatar;
    private List<ProjectDTO> allProjects;
    private List<BlogDTO> allBlogs;

}
