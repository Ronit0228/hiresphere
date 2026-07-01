package com.jobportal.hiresphere.repository;

import com.jobportal.hiresphere.entity.Application;
import com.jobportal.hiresphere.entity.JobEntity;
import com.jobportal.hiresphere.entity.UserEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface ApplicationRepository extends JpaRepository<Application, UUID> {
    void deleteByApplicant(UserEntity user);
    boolean existsByApplicant_IdAndJob_Id(UUID applicantId, UUID jobId);

    List<Application> findByApplicant(UserEntity applicant);
    List<Application> findByApplicantId(UUID applicantId);
    List<Application> findByJob(JobEntity job);
    List<Application> findByJobId(UUID jobId);

    // Find all applications for jobs posted by a specific recruiter
    List<Application> findByJob_PostedBy_Email(String postedByEmail);

}
