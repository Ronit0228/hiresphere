package com.jobportal.hiresphere.security.jwt;

import com.jobportal.hiresphere.entity.UserEntity;
import com.jobportal.hiresphere.enums.AuthProvider;
import com.jobportal.hiresphere.exception.exceptionclasses.EmailNotProvidedByOAuthProviderException;
import io.jsonwebtoken.ExpiredJwtException;
import io.jsonwebtoken.JwtException;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.io.Decoders;
import io.jsonwebtoken.security.Keys;
import jakarta.servlet.http.HttpServletRequest;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;
import org.springframework.security.oauth2.core.user.OAuth2User;

import javax.crypto.SecretKey;
import java.security.Key;
import java.util.Date;
import java.util.Objects;

@Component
@Slf4j
public class JwtUtil {

    @Value("${app.jwt.secretKey}")
    private String JWT_SECRET_KEY;

    @Value("${app.jwt.expiration}")
    private Long JWT_EXPIRATION;

    private Key getSecretKey(){
        return Keys.hmacShaKeyFor(Decoders.BASE64.decode(JWT_SECRET_KEY));
    }

    public String generateJwtToken(UserEntity user){
        String email = user.getEmail();
        String role = user.getRole().name();

        return Jwts
                .builder()
                .subject(email)
                .claim("id", user.getId())
                .claim("fullName", user.getFullName())
                .claim("role", role)
                .signWith(getSecretKey())
                .issuedAt(new Date(System.currentTimeMillis()))
                .expiration(new Date(System.currentTimeMillis() + JWT_EXPIRATION))
                .compact();
    }

    public String getJwtFromHeader(HttpServletRequest httpServletRequest){
        String bearerToken = httpServletRequest.getHeader("Authorization");

        if(bearerToken != null && bearerToken.startsWith("Bearer ")) return bearerToken.substring(7);
        return null;
    }

    public String getNameFromToken(String token){
        try {
            return Jwts
                    .parser()
                    .verifyWith((SecretKey) getSecretKey())
                    .build()
                    .parseSignedClaims(token)
                    .getPayload()
                    .getSubject();
        } catch (ExpiredJwtException exception) {
            log.warn("JWT expired: {}", exception.getMessage());
            return null;
        } catch (JwtException e) {
            log.warn("Invalid JWT: {}", e.getMessage());
            return null;
        }

    }

    public boolean isValidToken(String authToken) {
        try {
            Jwts
                    .parser()
                    .verifyWith((SecretKey) getSecretKey())
                    .build()
                    .parseSignedClaims(authToken);

            return true;
        } catch (ExpiredJwtException exception) {
            log.warn("JWT expired: {}", exception.getMessage());
            return false; // ← was throwing RuntimeException before
        } catch (JwtException exception){
            throw new RuntimeException(exception);
        } catch (IllegalArgumentException exception){
            throw new IllegalArgumentException(exception);
        }
    }

    public AuthProvider getProviderFromRegistrationId(String registrationId){

        return switch (registrationId.toLowerCase()) {
            case "google" -> AuthProvider.GOOGLE;
            case "github" -> AuthProvider.GITHUB;
            default -> throw new IllegalArgumentException(
                    "Unsupported OAuth2 provider: " + registrationId);
        };

    }

    public String determineProviderIdFromOAuth2User(OAuth2User oAuth2User, String registrationId){

        String providerId = switch (registrationId.toLowerCase()){
            case "google" ->
                    oAuth2User.getAttribute("sub");

            case "github" ->
                    String.valueOf(Objects.requireNonNull(oAuth2User.getAttribute("id")));

            default -> {
                log.error("Unsupported OAuth2 provider: {}", registrationId);
                throw new IllegalArgumentException("Unsupported OAuth2 provider: " + registrationId);
            }
        };

        if(providerId == null || providerId.isBlank()) {
            log.error("Unsupported OAuth2 provider: {}", registrationId);
            throw new IllegalArgumentException("Unsupported OAuth2 provider: " + registrationId);
        }

        return providerId;
    }

    public String determineEmailFromOAuth2User(OAuth2User oAuth2User, String providerId, String registrationId){

        String email = oAuth2User.getAttribute("email");

        if(email != null && !email.isBlank()) return email;

        switch (registrationId.toLowerCase()){
            case "google":
                throw new EmailNotProvidedByOAuthProviderException( "Google account did not provide an email address." );

            case "github":
                throw new EmailNotProvidedByOAuthProviderException( "GitHub email not available. Please grant email permission." );

            default:
                throw new EmailNotProvidedByOAuthProviderException( "Email not provided by OAuth provider." );
        }
    }
}
