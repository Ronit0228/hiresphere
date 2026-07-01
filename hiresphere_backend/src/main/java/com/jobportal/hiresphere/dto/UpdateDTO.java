package com.jobportal.hiresphere.dto;

import com.jobportal.hiresphere.enums.UserRole;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class UpdateDTO {

    private String fullName;
    private String email;
    private String currentCompany;
    private String occupationRole;
    private String profileAvatar;
    private String aboutUser;
    private String githubUrl;
    private String linkedinUrl;
    private String websiteOrPortfolioUrl;
    private String country;
    private String city;
    private String resumePath;

}
