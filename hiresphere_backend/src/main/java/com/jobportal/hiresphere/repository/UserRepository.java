package com.jobportal.hiresphere.repository;

import com.jobportal.hiresphere.entity.UserEntity;
import com.jobportal.hiresphere.enums.AuthProvider;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.Optional;
import java.util.UUID;

@Repository
public interface UserRepository extends JpaRepository<UserEntity, UUID> {

    Optional<UserEntity> findByEmail(String email);
    boolean existsByEmail(String email);
    boolean existsByAuthProviderAndProviderId(AuthProvider authProvider, String providerId);
    Optional<UserEntity> findByAuthProviderAndProviderId(AuthProvider authProvider, String providerId);

    Optional<UserEntity> findByProviderId(String providerId);

    @Query("""
        SELECT u
            FROM UserEntity u
                WHERE
                    LOWER(u.fullName) LIKE LOWER(CONCAT('%', :keyword, '%'))
                    OR LOWER(u.country) LIKE LOWER(CONCAT('%', :keyword, '%'))
                    OR LOWER(u.city) LIKE LOWER(CONCAT('%', :keyword, '%'))
                    OR LOWER(u.occupationRole) LIKE LOWER(CONCAT('%', :keyword, '%'))
    """)
    Page<UserEntity> findUserByKeyword(@Param("keyword") String keyword, Pageable pageable);

}
