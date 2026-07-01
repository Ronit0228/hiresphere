package com.jobportal.hiresphere.controller;

import com.jobportal.hiresphere.dto.JobDTO;
import com.jobportal.hiresphere.service.JobService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/jobs")
@RequiredArgsConstructor
public class JobController {

    private final JobService jobService;

    @PostMapping("/post-job")
    public ResponseEntity<JobDTO> postJob(Authentication authentication, @RequestBody JobDTO jobDTO) {
        JobDTO job = jobService.postJob(authentication, jobDTO);

        return new ResponseEntity<>(job, HttpStatus.OK);
    }

    @GetMapping("/authenticate-user/all-posted-job")
    public ResponseEntity<List<JobDTO>> getAllPostedJobOfAuthenticateUser(Authentication authentication) {
        List<JobDTO> allJobs = jobService.getAllPostedJobOfAuthenticateUser(authentication);

        return new ResponseEntity<>(allJobs, HttpStatus.OK);
    }

    @GetMapping("/authenticate-user/search-job")
    public ResponseEntity<List<JobDTO>> searchByKeywordInOwnPostedJobs(Authentication authentication, @RequestParam String keyword){
        List<JobDTO> allJobs =jobService.searchByKeywordInOwnPostedJobs(authentication, keyword);

        return new ResponseEntity<>(allJobs, HttpStatus.OK);
    }

    @DeleteMapping("/authenticate-user/delete-posted-job/{id}")
    public ResponseEntity<Void> deleteJob(Authentication authentication, @PathVariable UUID id){
        System.out.println("Request is coming in the delete job in controller ");
        jobService.deleteJob(authentication, id);

        return new ResponseEntity<>(HttpStatus.NO_CONTENT);
    }
}
