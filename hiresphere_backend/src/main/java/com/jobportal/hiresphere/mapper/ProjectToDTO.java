package com.jobportal.hiresphere.mapper;

import com.jobportal.hiresphere.dto.ProjectDTO;
import com.jobportal.hiresphere.entity.ProjectEntity;
import org.springframework.stereotype.Component;

@Component
public class ProjectToDTO {

    public ProjectDTO mapToDTO(ProjectEntity projectEntity) {
        return ProjectDTO.builder()
                .id(projectEntity.getId())
                .projectName(projectEntity.getProjectName())
                .projectDescription(projectEntity.getProjectDescription())
                .projectUrl(projectEntity.getProjectUrl())
                .projectTagline(projectEntity.getProjectTagline())
                .type(projectEntity.getType())
                .techStack(projectEntity.getTechStack())
                .role(projectEntity.getRole())
                .githubUrl(projectEntity.getGithubUrl())
                .fullName(projectEntity.getProjectOwner().getFullName())
                .build();
    }

}
