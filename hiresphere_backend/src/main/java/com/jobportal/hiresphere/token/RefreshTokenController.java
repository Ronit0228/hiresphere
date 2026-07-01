package com.jobportal.hiresphere.token;

import com.jobportal.hiresphere.auth.dto.LoginResponse;
import com.jobportal.hiresphere.entity.UserEntity;
import com.jobportal.hiresphere.security.jwt.JwtUtil;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpHeaders;
import org.springframework.http.ResponseCookie;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CookieValue;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class RefreshTokenController {

    private final RefreshTokenService refreshTokenService;
    private final JwtUtil jwtUtil;

    @PostMapping("/refresh")
    public ResponseEntity<LoginResponse> refreshToken(@CookieValue("refreshToken") String token, HttpServletResponse httpServletResponse) {

        RefreshTokenEntity oldToken = refreshTokenService.verifyRefreshToken(token);

        RefreshTokenEntity newRefreshToken = refreshTokenService.rotateRefreshToken(oldToken);

        UserEntity user = newRefreshToken.getUser();
        String newAccessToken = jwtUtil.generateJwtToken(user);

        ResponseCookie responseCookie = ResponseCookie.from("refreshToken", newRefreshToken.getToken())
                .httpOnly(true)
                .maxAge(7 * 24 * 60 * 60)
                .secure(false)
                .path("/")
                .sameSite("Lax")
                .build();

        httpServletResponse.addHeader(HttpHeaders.SET_COOKIE, responseCookie.toString());

        return ResponseEntity.ok(
                new LoginResponse(
                        newAccessToken,
                        null,
                        user.getRole(),
                        user.getId()
                )
        );

    }

    @PostMapping("/logout")
    public ResponseEntity<String> logout(@CookieValue(value = "refreshToken", required = false) String refreshToken, HttpServletResponse response){

        if(refreshToken != null) {
            RefreshTokenEntity verifyToken = refreshTokenService.verifyRefreshToken(refreshToken);
            refreshTokenService.revokeAllToken(verifyToken.getUser());
        }

        ResponseCookie deleteCookie = ResponseCookie.from("refreshToken", "")
                .httpOnly(true)
                .secure(false)
                .path("/")
                .maxAge(0)
                .sameSite("Lax")
                .build();

        response.addHeader(
                HttpHeaders.SET_COOKIE,
                deleteCookie.toString()
        );

        return ResponseEntity.ok("Logged out successfully");
    }

}
