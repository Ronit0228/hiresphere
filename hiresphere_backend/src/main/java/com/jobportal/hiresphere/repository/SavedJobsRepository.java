package com.jobportal.hiresphere.repository;

import com.jobportal.hiresphere.entity.JobEntity;
import com.jobportal.hiresphere.entity.SavedJobs;
import com.jobportal.hiresphere.entity.UserEntity;
import jakarta.transaction.Transactional;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface SavedJobsRepository extends JpaRepository<SavedJobs, UUID> {
    void deleteByApplicant(UserEntity user);
    boolean existsByApplicantAndJob(UserEntity user, JobEntity job);

    List<SavedJobs> findByApplicant(UserEntity user);

    @Query("""
        SELECT sb
        FROM SavedJobs sb
        WHERE
            sb.applicant = :user
            AND (
                LOWER(sb.job.jobTitle) LIKE LOWER(CONCAT('%', :keyword, '%'))
                OR LOWER(sb.job.companyName) LIKE LOWER(CONCAT('%', :keyword, '%'))
            )
    """)
    List<SavedJobs> findSavedJobsByKeyword( @Param("user") UserEntity user, @Param("keyword") String keyword);

    @Transactional
    void deleteByIdAndApplicant(UUID id, UserEntity user);
}
