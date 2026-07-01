package com.jobportal.hiresphere.auth;

import com.jobportal.hiresphere.auth.dto.LoginRequest;
import com.jobportal.hiresphere.auth.dto.LoginResponse;
import com.jobportal.hiresphere.email.EmailService;
import com.jobportal.hiresphere.email.OTPService;
import com.jobportal.hiresphere.entity.UserEntity;
import com.jobportal.hiresphere.enums.AuthProvider;
import com.jobportal.hiresphere.exception.exceptionclasses.*;
import com.jobportal.hiresphere.mapper.UserToUserResponse;
import com.jobportal.hiresphere.repository.UserRepository;
import com.jobportal.hiresphere.auth.dto.RegisterRequest;
import com.jobportal.hiresphere.auth.dto.UserResponse;
import com.jobportal.hiresphere.security.jwt.JwtUtil;
import com.jobportal.hiresphere.security.user.UserDetailsImpl;
import com.jobportal.hiresphere.token.RefreshTokenEntity;
import com.jobportal.hiresphere.token.RefreshTokenService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseCookie;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final AuthenticationManager authenticationManager;
    private final JwtUtil jwtUtil;
    private final PasswordEncoder passwordEncoder;
    private final RefreshTokenService refreshTokenService;
    private final UserRepository userRepository;
    private final UserToUserResponse userToUserResponse;
    private final EmailService emailService;
    private final OTPService otpService;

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

    public UserEntity handleSignup(RegisterRequest registerRequest, AuthProvider authProvider, String providerId) {

        if(userRepository.existsByEmail(registerRequest.getEmail())){
            throw new UserAlreadyExistException("User already exists with this email " + registerRequest.getEmail());
        }

        String hashPassword = (authProvider == AuthProvider.LOCAL && registerRequest.getPassword() != null)
                ? passwordEncoder.encode(registerRequest.getPassword())
                : null;

        String avatar = getAvatar(registerRequest.getFullName());

        return userRepository.save(
                UserEntity.builder()
                        .fullName(registerRequest.getFullName())
                        .email(registerRequest.getEmail())
                        .country(registerRequest.getCountry())
                        .city(registerRequest.getCity())
                        .password(hashPassword)
                        .profileAvatar(avatar)
                        .role(registerRequest.getRole())
                        .authProvider(authProvider)
                        .providerId(providerId)
                        .verified(false)
                        .build()
        );
    }

    @Transactional
    public UserResponse signup(RegisterRequest registerRequest){
        UserEntity user = handleSignup(registerRequest, AuthProvider.LOCAL, null);

        String otp = otpService.generateAndStoreOtp(user.getEmail());
        emailService.sendOTPEmail(user.getEmail(), otp);

        return userToUserResponse.userToUserResponseMapper(user);
    }

    @Transactional
    public void verifyOtp(String inputOtp, String email){

        UserEntity user = userRepository.findByEmail(email).orElseThrow(
                () -> new UserNotFoundException("User not found: " + email));

        if(!otpService.verifyOtp(email, inputOtp)) {
            throw new InvalidOtpException("Invalid or expired OTP");
        }

        user.setVerified(true);
        userRepository.save(user);

        otpService.deleteOtp(email);
        emailService.sendGreetingMessage(email, user.getFullName());
    }

    public void resendOtp(String email){
        UserEntity user = userRepository.findByEmail(email)
                .orElseThrow(() -> new UserNotFoundException("User not found: " + email));

        if(user.isVerified()) {
            throw new RuntimeException("User is already verified");
        }

        String otp = otpService.generateAndStoreOtp(email);
        emailService.sendOTPEmail(email, otp);
    }

    public void sendOtpToNotVerifiedUser(String email) {
        UserEntity user = userRepository.findByEmail(email).orElseThrow(() ->
                new UserNotFoundException("User not found with this email: " + email));

        String otp = otpService.generateAndStoreOtp(email);
        emailService.sendOTPEmail(email, otp);
    }


    public LoginResponse login(LoginRequest loginRequest) {
        UserEntity user = userRepository.findByEmail(loginRequest.getEmail()).orElseThrow(() ->
                new UserNotFoundException("User not found with this email: " + loginRequest.getEmail()));

        if(user.getAuthProvider() != null && !user.getAuthProvider().equals(AuthProvider.LOCAL)) {
            throw new UserFromDifferentAuthProviderException(
                    "This account uses " + user.getAuthProvider() + " login. Please use that instead."
            );
        }

        if(!user.isVerified()) {
            throw new UserNotVerifiedException("User not Verified. Please verify your account");
        }

        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(loginRequest.getEmail(), loginRequest.getPassword()));

        UserDetailsImpl userDetails = (UserDetailsImpl) authentication.getPrincipal();

        String accessToken = jwtUtil.generateJwtToken(user);
        RefreshTokenEntity refreshToken = refreshTokenService.createRefreshToken(user.getId());

        return new LoginResponse(accessToken, refreshToken.getToken(), user.getRole(), user.getId());
    }

}
