package com.jobportal.hiresphere.mapper;

import com.jobportal.hiresphere.dto.UpdateDTO;
import com.jobportal.hiresphere.entity.UserEntity;
import org.springframework.stereotype.Component;


@Component
public class UserToUpdateDTO {

    public UpdateDTO mapIntoDto(UserEntity userEntity) {
        return UpdateDTO.builder()
                .fullName(userEntity.getFullName())
                .email(userEntity.getEmail())
                .currentCompany(userEntity.getCurrentCompany())
                .occupationRole(userEntity.getOccupationRole())
                .websiteOrPortfolioUrl(userEntity.getWebsiteOrPortfolioUrl())
                .aboutUser(userEntity.getAboutUser())
                .githubUrl(userEntity.getGithubUrl())
                .linkedinUrl(userEntity.getLinkedinUrl())
                .country(userEntity.getCountry())
                .city(userEntity.getCity())
                .resumePath(userEntity.getResumePath())
                .build();
    }
}
