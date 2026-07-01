package com.jobportal.hiresphere.controller;

import com.jobportal.hiresphere.dto.SaveJobRequestDTO;
import com.jobportal.hiresphere.dto.SavedJobsResponse;
import com.jobportal.hiresphere.service.SavedJobsService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/authenticate/user/jobs")
@RequiredArgsConstructor
public class SavedJobController {

    private final SavedJobsService savedJobsService;

    @PostMapping("/save-job")
    public ResponseEntity<SavedJobsResponse> saveJob(Authentication authentication, @RequestBody SaveJobRequestDTO saveJobRequestDTO) {
        System.out.println("Request is coming.... fro saved jobs");
        SavedJobsResponse saveJob = savedJobsService.saveJob(saveJobRequestDTO, authentication);
        return new ResponseEntity<>(saveJob, HttpStatus.OK);
    }

    @GetMapping("/all-saved-jobs")
    public ResponseEntity<List<SavedJobsResponse>> getSavedJobs(Authentication authentication) {
        List<SavedJobsResponse> savedJobs = savedJobsService.getSavedJobs(authentication);

        return new ResponseEntity<>(savedJobs, HttpStatus.OK);
    }

    @GetMapping("/saved-jobs/search")
    public ResponseEntity<List<SavedJobsResponse>> getSavedJobsWithKeyword(Authentication authentication,
                                                                           @RequestParam String keyword) {
        List<SavedJobsResponse> savedJobs = savedJobsService.getSavedJobsWithKeyword(authentication, keyword);

        return new ResponseEntity<>(savedJobs, HttpStatus.OK);
    }

    @DeleteMapping("/delete-saved-jobs/{id}")
    public ResponseEntity<Void> deleteSavedJobs(Authentication authentication, @PathVariable UUID id) {
        savedJobsService.deleteSavedJobs(authentication, id);

        return new ResponseEntity<>(HttpStatus.NO_CONTENT);
    }
}
