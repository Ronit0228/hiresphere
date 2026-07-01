package com.jobportal.hiresphere.controller;

import com.jobportal.hiresphere.dto.ApplicationDTO;
import com.jobportal.hiresphere.dto.ApplicationResponseDTO;
import com.jobportal.hiresphere.service.ApplicationService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/application")
@RequiredArgsConstructor
public class ApplicationController {

    private final ApplicationService applicationService;

    @PostMapping("/apply-application")
    public ResponseEntity<ApplicationResponseDTO> applyApplication(Authentication authentication, @RequestBody ApplicationDTO applicationDTO) {
        ApplicationResponseDTO applicationResponseDTO = applicationService.applyApplication(authentication, applicationDTO);

        return new ResponseEntity<>(applicationResponseDTO, HttpStatus.OK);
    }

    // For jobseeker — their own submitted applications
    @GetMapping("/my-applications")
    @PreAuthorize("hasRole('JOBSEEKER')")
    public ResponseEntity<List<ApplicationResponseDTO>> myApplications(Authentication authentication) {
        return ResponseEntity.ok(applicationService.allAppliedApplication(authentication));
    }

    // For recruiter — applications received on their job postings
    @GetMapping("/received-applications")
    @PreAuthorize("hasRole('RECRUITER')")
    public ResponseEntity<List<ApplicationResponseDTO>> receivedApplications(Authentication authentication) {
        return ResponseEntity.ok(applicationService.allApplicationsForRecruiter(authentication));
    }
}
