package com.jobportal.hiresphere.mapper;

import com.jobportal.hiresphere.dto.FetchUserDetailsDTO;
import com.jobportal.hiresphere.entity.UserEntity;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class UserToFetchDetailsDTO {

    private final ProjectToDTO projectToDTO;
    private final BlogToDTO blogToDTO;
    public FetchUserDetailsDTO mapEntityDto(UserEntity userEntity) {

        return FetchUserDetailsDTO.builder()
                .id(userEntity.getId())
                .fullName(userEntity.getFullName())
                .email(userEntity.getEmail())
                .currentCompany(userEntity.getCurrentCompany())
                .occupationRole(userEntity.getOccupationRole())
                .aboutUser(userEntity.getAboutUser())
                .country(userEntity.getCountry())
                .city(userEntity.getCity())
                .role(userEntity.getRole())
                .websiteOrPortfolioUrl(userEntity.getWebsiteOrPortfolioUrl())
                .githubUrl(userEntity.getGithubUrl())
                .linkedinUrl(userEntity.getLinkedinUrl())
                .authProvider(userEntity.getAuthProvider())
                .verified(userEntity.isVerified())
                .resumePath(userEntity.getResumePath())
                .profileAvatar(userEntity.getProfileAvatar())
                .allProjects(userEntity.getAllProjects().stream().map(projectToDTO::mapToDTO).toList())
                .allBlogs(userEntity.getBlogs().stream().map(blogToDTO::mapToDTO).toList())
                .build();
    }
}
