package com.jobportal.hiresphere.auth;

import com.jobportal.hiresphere.auth.dto.LoginRequest;
import com.jobportal.hiresphere.auth.dto.LoginResponse;
import com.jobportal.hiresphere.auth.dto.RegisterRequest;
import com.jobportal.hiresphere.auth.dto.UserResponse;
import com.jobportal.hiresphere.email.dto.OtpVerifyRequest;
import com.jobportal.hiresphere.email.dto.ResendOtpRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseCookie;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;

    @PostMapping("/signup")
    public ResponseEntity<UserResponse> signup(@RequestBody RegisterRequest registerRequest){
        UserResponse user = authService.signup(registerRequest);

        return new ResponseEntity<>(user, HttpStatus.CREATED);
    }

    @PostMapping("/login")
    public ResponseEntity<LoginResponse> login(@RequestBody LoginRequest loginRequest, HttpServletResponse response) {
        LoginResponse loginResponse = authService.login(loginRequest);

        ResponseCookie responseCookie = ResponseCookie.from(
            "refreshToken", loginResponse.getRefreshToken()
        )
                .httpOnly(true)
                .secure(false)
                .maxAge(7 * 24 * 60 * 60)
                .path("/")
                .sameSite("Lax")
                .build();

        response.addHeader(
                HttpHeaders.SET_COOKIE,
                responseCookie.toString()
        );

        return ResponseEntity.ok(
                new LoginResponse(
                        loginResponse.getAccessToken(),
                        null,
                        loginResponse.getRole(),
                        loginResponse.getId()
                )
        );
    }

    @PostMapping("/send-otp-not-verified")
    public ResponseEntity<String> sendOtpToNotVerifiedUser(@RequestBody ResendOtpRequest resendOtpRequest) {
        authService.sendOtpToNotVerifiedUser(resendOtpRequest.getEmail());
        return ResponseEntity.ok("Otp Sent successfully");
    }

    @PostMapping("/verify-otp")
    public ResponseEntity<String> verifyOtp(@RequestBody OtpVerifyRequest otpVerifyRequest){
        authService.verifyOtp(otpVerifyRequest.getOtp(), otpVerifyRequest.getEmail());
        return ResponseEntity.ok("Account verified successfully");
    }

    @PostMapping("/resend-otp")
    public ResponseEntity<String> resendOtp(@RequestBody ResendOtpRequest request) {
        authService.resendOtp(request.getEmail());
        return ResponseEntity.ok("OTP resent");
    }

}
