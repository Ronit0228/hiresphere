package com.jobportal.hiresphere.token;

import com.jobportal.hiresphere.entity.UserEntity;
import com.jobportal.hiresphere.exception.exceptionclasses.RefreshTokenExpiredException;
import com.jobportal.hiresphere.exception.exceptionclasses.RefreshTokenNotFoundException;
import com.jobportal.hiresphere.exception.exceptionclasses.UserNotFoundException;
import com.jobportal.hiresphere.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class RefreshTokenService {

    private final RefreshTokenRepository refreshTokenRepository;
    private final UserRepository userRepository;

    @Value("${app.jwt.refresh-expiration}")
    private Long JWT_REFRESH_TOKEN_EXPIRATION;

    public RefreshTokenEntity createRefreshToken(UUID userId){
        UserEntity user = userRepository.findById(userId).orElseThrow(() ->
                new UserNotFoundException("User not found with this id " + userId));

        RefreshTokenEntity refreshTokenEntity = new RefreshTokenEntity();

        refreshTokenEntity.setUser(user);
        refreshTokenEntity.setToken(UUID.randomUUID().toString());
        refreshTokenEntity.setExpiryDate(LocalDateTime.now().plusSeconds(JWT_REFRESH_TOKEN_EXPIRATION / 1000));
        refreshTokenEntity.setRevoked(false);

        return refreshTokenRepository.save(refreshTokenEntity);
    }

    public RefreshTokenEntity verifyRefreshToken(String token){
        RefreshTokenEntity refreshToken = refreshTokenRepository.findByToken(token).orElseThrow(() ->
                new RefreshTokenNotFoundException("Refresh Token not found or already revoked"));

        if(refreshToken.getExpiryDate().isBefore(LocalDateTime.now())){
            refreshTokenRepository.delete(refreshToken);
            throw new RefreshTokenExpiredException("Refresh token has expired. Please log in again.");
        }

        return refreshToken;
    }

    // Called on logout — revokes all tokens for the user
    public void revokeAllToken(UserEntity user){
        refreshTokenRepository.revokeAllTokensByUser(user);
    }

    //Called on /auth/refresh — rotate token (revoke old, issue new)
    public RefreshTokenEntity rotateRefreshToken(RefreshTokenEntity oldToken){
        oldToken.setRevoked(true);
        refreshTokenRepository.save(oldToken);

        return createRefreshToken(oldToken.getUser().getId());
    }

    @Scheduled(cron = "0 0 0 * * *")
    public void purgeExpireTokens(){
        refreshTokenRepository.deleteAllByExpiryDateBefore(LocalDateTime.now());
    }
}
