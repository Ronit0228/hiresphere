package com.jobportal.hiresphere.security.auth;

import jakarta.servlet.http.HttpServletRequest;
import org.springframework.security.oauth2.client.registration.ClientRegistrationRepository;
import org.springframework.security.oauth2.client.web.DefaultOAuth2AuthorizationRequestResolver;
import org.springframework.security.oauth2.client.web.OAuth2AuthorizationRequestResolver;
import org.springframework.security.oauth2.core.endpoint.OAuth2AuthorizationRequest;
import org.springframework.security.oauth2.core.endpoint.OAuth2ParameterNames;
import org.springframework.stereotype.Component;

@Component
public class CustomOAuth2AuthorizationRequestResolver implements OAuth2AuthorizationRequestResolver {

    private final OAuth2AuthorizationRequestResolver defaultResolver;

    public CustomOAuth2AuthorizationRequestResolver( ClientRegistrationRepository repo ) {
        this.defaultResolver = new DefaultOAuth2AuthorizationRequestResolver(
                repo, "/oauth2/authorization"
        );
    }

    private OAuth2AuthorizationRequest customize( OAuth2AuthorizationRequest authRequest, HttpServletRequest request ) {
        if (authRequest == null) return null;

        // ✅ Manually rebuild with correct redirect URI
        String registrationId = authRequest.getAttribute(
                OAuth2ParameterNames.REGISTRATION_ID
        );

        String redirectUri = "http://localhost:8080/login/oauth2/code/" + registrationId;

        request.getSession().setAttribute( "oauth_action", request.getParameter("action") );
        request.getSession().setAttribute( "oauth_role", request.getParameter("role") );

        return OAuth2AuthorizationRequest.from(authRequest)
                .redirectUri(redirectUri)
                .build();
    }

    @Override
    public OAuth2AuthorizationRequest resolve(HttpServletRequest request) {
        OAuth2AuthorizationRequest authorizationRequest = defaultResolver.resolve(request);

        return customize(authorizationRequest, request);
    }

    @Override
    public OAuth2AuthorizationRequest resolve(HttpServletRequest request, String clientRegistrationId) {
        OAuth2AuthorizationRequest oAuth2AuthorizationRequest = defaultResolver.resolve(request, clientRegistrationId);

        return customize(oAuth2AuthorizationRequest, request);
    }

}
