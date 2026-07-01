package com.jobportal.hiresphere.repository;

import com.jobportal.hiresphere.entity.RegisterEmailEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.UUID;

@Repository
public interface RegisterEmailEntityRepository extends JpaRepository<RegisterEmailEntity, UUID> {
    boolean existsByEmail(String email);
}
