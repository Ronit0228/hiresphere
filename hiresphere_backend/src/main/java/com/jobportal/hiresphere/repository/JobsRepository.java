package com.jobportal.hiresphere.repository;

import com.jobportal.hiresphere.entity.JobEntity;
import com.jobportal.hiresphere.entity.UserEntity;
import jakarta.transaction.Transactional;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface JobsRepository extends JpaRepository<JobEntity, UUID> {

    // All posted jobs of Authenticated User current login user
    List<JobEntity> findByPostedBy(UserEntity user);

    // Delete by id and posted
    @Transactional
    @Modifying
    @Query("DELETE FROM JobEntity j WHERE j.id = :id AND j.postedBy = :user")
    int deleteJob(@Param("id") UUID id, @Param("user") UserEntity user);

    // Search in posted jobs of Authenticated User current login user
    @Query("""
        SELECT j FROM JobEntity j WHERE
            j.postedBy = :user
            AND
                (
                    LOWER(j.jobTitle) LIKE LOWER(CONCAT('%', :keyword, '%')) OR
                    LOWER(j.companyName) LIKE LOWER(CONCAT('%', :keyword, '%')) OR
                    LOWER(j.location) LIKE LOWER(CONCAT('%', :keyword, '%')) OR
                    LOWER(j.jobType) LIKE LOWER(CONCAT('%', :keyword, '%'))
                )
    """)
    List<JobEntity> findByKeywordInOwnPostedJobs(@Param("keyword") String keyword, @Param("user") UserEntity user);

    // Search jobs in Jobs page for all users
    @Query("""
        SELECT j FROM JobEntity j WHERE
            LOWER(j.jobTitle) LIKE LOWER(CONCAT('%', :keyword, '%')) OR
            LOWER(j.companyName) LIKE LOWER(CONCAT('%', :keyword, '%')) OR
            LOWER(j.location) LIKE LOWER(CONCAT('%', :keyword, '%')) OR
            LOWER(j.jobType) LIKE LOWER(CONCAT('%', :keyword, '%'))
    """)
    Page<JobEntity> findByKeywordInAllJobs(@Param("keyword") String keyword, Pageable pageable);
}
