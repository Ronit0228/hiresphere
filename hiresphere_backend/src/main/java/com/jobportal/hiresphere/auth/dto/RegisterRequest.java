package com.jobportal.hiresphere.auth.dto;

import com.jobportal.hiresphere.enums.UserRole;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public  class RegisterRequest {

    private String fullName;
    private String email;
    private String country;
    private String city;
    private UserRole role;
    private String password;

}
