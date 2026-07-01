package com.jobportal.hiresphere.token;

import com.jobportal.hiresphere.entity.UserEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface RefreshTokenRepository extends JpaRepository<RefreshTokenEntity, UUID> {

    Optional<RefreshTokenEntity> findByToken(String token);
    Optional<RefreshTokenEntity> findByTokenAndIsRevokedFalse(String token);
    void deleteAllByExpiryDateBefore(LocalDateTime dateTime);

    @Modifying
    @Query("DELETE FROM RefreshTokenEntity r WHERE r.user.id = :userId")
    void deleteByUserId(@Param("userId") UUID userId);

    @Modifying
    @Transactional
    @Query("UPDATE RefreshTokenEntity r SET r.isRevoked = true WHERE r.user = :user")
    void revokeAllTokensByUser(@Param("user") UserEntity user);
}
