package com.jobportal.hiresphere.repository;

import com.jobportal.hiresphere.entity.ProjectEntity;
import com.jobportal.hiresphere.entity.UserEntity;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

@Repository
public interface ProjectRepository extends JpaRepository<ProjectEntity, UUID> {

    List<ProjectEntity> findByProjectOwner(UserEntity user);

    @Transactional
    void deleteByIdAndProjectOwner(UUID id, UserEntity user);

    @Query("""
        SELECT p FROM ProjectEntity p WHERE
            LOWER(p.projectName) LIKE LOWER(CONCAT('%', :keyword, '%'))
    """)
    Page<ProjectEntity> findByKeywordInAllProjects(@Param("keyword") String keyword, Pageable pageable);

    @Query("""
        SELECT p FROM ProjectEntity p WHERE
            p.projectOwner = :user
            AND
            LOWER(p.projectName) LIKE LOWER(CONCAT('%', :keyword, '%'))
    """)
    List<ProjectEntity> findByKeywordInOwnProjects(@Param("user") UserEntity user, @Param("keyword") String keyword);
}
