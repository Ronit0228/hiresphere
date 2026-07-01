package com.jobportal.hiresphere.dto;

import com.jobportal.hiresphere.entity.UserEntity;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.UUID;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ProjectDTO {

    private UUID id;
    private String projectName;
    private String projectDescription;
    private String projectUrl;
    private String projectTagline;
    private String githubUrl;
    private String techStack;
    private String type;
    private String role;
    private String status;
    private String fullName;

}
