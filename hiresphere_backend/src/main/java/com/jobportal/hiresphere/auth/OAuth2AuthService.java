package com.jobportal.hiresphere.auth;

import com.jobportal.hiresphere.auth.dto.LoginResponse;
import com.jobportal.hiresphere.auth.dto.UserResponse;
import com.jobportal.hiresphere.email.EmailService;
import com.jobportal.hiresphere.email.OTPService;
import com.jobportal.hiresphere.entity.UserEntity;
import com.jobportal.hiresphere.enums.AuthProvider;
import com.jobportal.hiresphere.enums.UserRole;
import com.jobportal.hiresphere.exception.exceptionclasses.EmailNotProvidedByOAuthProviderException;
import com.jobportal.hiresphere.exception.exceptionclasses.UserAlreadyExistException;
import com.jobportal.hiresphere.exception.exceptionclasses.UserNotFoundException;
import com.jobportal.hiresphere.mapper.UserToUserResponse;
import com.jobportal.hiresphere.repository.UserRepository;
import com.jobportal.hiresphere.security.jwt.JwtUtil;
import com.jobportal.hiresphere.token.RefreshTokenEntity;
import com.jobportal.hiresphere.token.RefreshTokenService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.oauth2.core.user.OAuth2User;
import org.springframework.stereotype.Service;

@Slf4j
@Service
@RequiredArgsConstructor
public class OAuth2AuthService {

    private final JwtUtil jwtUtil;
    private final UserRepository userRepository;
    private final RefreshTokenService refreshTokenService;

    public String getAvatar(String fullName) {
        String[] nameParts = fullName.trim().split(" ");

        String avatar;

        if(nameParts.length >= 2) {
            avatar = ("" + nameParts[0].charAt(0) + nameParts[1].charAt(0)).toUpperCase();
        } else {
            avatar = nameParts[0].substring(0, Math.min(2, nameParts[0].length())).toUpperCase();
        }

        return avatar;
    }

    public void signupForOAuth2User(OAuth2User oAuth2User, String registrationId, String role) {

        AuthProvider authProvider = jwtUtil.getProviderFromRegistrationId(registrationId);
        String providerId = jwtUtil.determineProviderIdFromOAuth2User(oAuth2User, registrationId);

        if(userRepository.existsByAuthProviderAndProviderId(authProvider, providerId)) {
            throw new UserAlreadyExistException("User already exists with " + authProvider);
        }

        String email = jwtUtil.determineEmailFromOAuth2User(oAuth2User, providerId, registrationId);

        if(userRepository.existsByEmail(email))
            throw new UserAlreadyExistException("User already exist with this " + email + " email");

        String name = oAuth2User.getAttribute("name");

        if (name == null || name.isBlank()) {
            name = email.substring(0, email.indexOf("@"));
        }

        String avatar = getAvatar(name);

        userRepository.save(
                UserEntity.builder()
                        .fullName(name)
                        .email(email)
                        .role(UserRole.valueOf(role))
                        .profileAvatar(avatar)
                        .authProvider(authProvider)
                        .providerId(providerId)
                        .verified(true)
                        .build()
        );
    }

    public LoginResponse loginForOAuthUser(OAuth2User oAuth2User, String registrationId){

        AuthProvider authProvider = jwtUtil.getProviderFromRegistrationId(registrationId);
        String providerId = jwtUtil.determineProviderIdFromOAuth2User(oAuth2User, registrationId);

        UserEntity existUser = userRepository.findByAuthProviderAndProviderId(authProvider, providerId).orElseThrow(() ->
                new UserNotFoundException("User not found with your credentials")
        );

        RefreshTokenEntity refreshToken = refreshTokenService.createRefreshToken(existUser.getId());

        return new LoginResponse(
                jwtUtil.generateJwtToken(existUser),
                refreshToken.getToken(),
                existUser.getRole(),
                existUser.getId()
        );
    }
}
