package com.jobportal.hiresphere.security.auth;

import com.jobportal.hiresphere.auth.OAuth2AuthService;
import com.jobportal.hiresphere.auth.dto.LoginResponse;
import com.jobportal.hiresphere.enums.UserRole;
import com.jobportal.hiresphere.exception.exceptionclasses.UserAlreadyExistException;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpHeaders;
import org.springframework.http.ResponseCookie;
import org.springframework.security.core.Authentication;
import org.springframework.security.oauth2.client.authentication.OAuth2AuthenticationToken;
import org.springframework.security.oauth2.core.user.OAuth2User;
import org.springframework.security.web.authentication.AuthenticationSuccessHandler;
import org.springframework.stereotype.Component;

import java.io.IOException;

@Component
@RequiredArgsConstructor
public class OAuthSuccessHandler implements AuthenticationSuccessHandler {

    private final OAuth2AuthService oAuth2AuthService;

    @Override
    public void onAuthenticationSuccess(HttpServletRequest request, HttpServletResponse response, Authentication authentication) throws IOException, ServletException {

        try {
            OAuth2AuthenticationToken authenticationToken = (OAuth2AuthenticationToken) authentication;
            OAuth2User oAuth2User = authenticationToken.getPrincipal();
            String registrationId = authenticationToken.getAuthorizedClientRegistrationId();

            String action = (String) request.getSession().getAttribute("oauth_action");
            String role = (String) request.getSession() .getAttribute("oauth_role");

            if("signup".equalsIgnoreCase(action)){
                oAuth2AuthService.signupForOAuth2User( oAuth2User, registrationId, role);
            }

            LoginResponse loginResponse = oAuth2AuthService.loginForOAuthUser(oAuth2User, registrationId);

            ResponseCookie responseCookie = ResponseCookie
                    .from("refreshToken", loginResponse.getRefreshToken())
                    .httpOnly(true)
                    .secure(false)
                    .path("/")
                    .maxAge(7 * 24 * 60 * 60)
                    .sameSite("Lax")
                    .build();

            response.addHeader(HttpHeaders.SET_COOKIE, responseCookie.toString());

            String redirectURL =
                    "http://localhost:5173/oauth-success"
                            + "?accessToken=" + loginResponse.getAccessToken()
                            + "&userId=" + loginResponse.getId();

            response.sendRedirect(redirectURL);
        } catch(UserAlreadyExistException exception) {
            response.sendRedirect(
                    "http://localhost:5173/signup?error=oauth_exists"
            );
        }

    }
}
