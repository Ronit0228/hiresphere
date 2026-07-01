package com.jobportal.hiresphere.mapper;

import com.jobportal.hiresphere.entity.UserEntity;
import com.jobportal.hiresphere.auth.dto.UserResponse;
import org.springframework.stereotype.Component;

@Component
public class UserToUserResponse {

    public UserResponse userToUserResponseMapper(UserEntity user){

        return UserResponse.builder()
                .fullName(user.getFullName())
                .email(user.getEmail())
                .country(user.getCountry())
                .aboutUser(user.getAboutUser())
                .city(user.getCity())
                .role(user.getRole())
                .authProvider(user.getAuthProvider())
                .verified(user.isVerified())
                .resumePath(user.getResumePath())
                .profileAvatar(user.getProfileAvatar())
                .build();
    }
}
