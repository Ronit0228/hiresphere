package com.jobportal.hiresphere.controller;

import com.jobportal.hiresphere.dto.*;
import com.jobportal.hiresphere.service.BlogService;
import com.jobportal.hiresphere.service.JobService;
import com.jobportal.hiresphere.service.ProjectService;
import com.jobportal.hiresphere.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;


import java.util.UUID;

@RestController
@RequestMapping("/api/all")
@RequiredArgsConstructor
public class ForAllUserController {

    private final UserService userService;
    private final ProjectService projectService;
    private final BlogService blogService;
    private final JobService jobService;

    @PostMapping("/register-email-unauthorized-user")
    public ResponseEntity<RegisterEmailDTO> registerEmail(@RequestBody RegisterEmailDTO registerEmailDTO) {
        return ResponseEntity.ok(userService.registerEmail(registerEmailDTO));
    }

    @GetMapping("/candidate/all-candidate")
    public ResponseEntity<Page<FetchUserDetailsDTO>> getAllCandidate(Pageable pageable){
        Page<FetchUserDetailsDTO> fetchUserDetailsDTOS = userService.getAllCandidate(pageable);

        return new ResponseEntity<>(fetchUserDetailsDTOS, HttpStatus.OK);
    }

    @GetMapping("/candidate/keyword")
    public ResponseEntity<Page<FetchUserDetailsDTO>> getCandidateWithKeyWord(
            @RequestParam String keyword,
            Pageable pageable) {
        return ResponseEntity.ok(
                userService.getCandidateWithKeyWord(keyword, pageable)
        );
    }

    @GetMapping("/candidate/profile/{id}")
    public ResponseEntity<FetchUserDetailsDTO> getCandidateProfile(@PathVariable UUID id) {
        return ResponseEntity.ok(
                userService.getCandidateProfile(id)
        );
    }

    @GetMapping("/projects/all-projects")
    public ResponseEntity<Page<ProjectDTO>> getAllProjects(Pageable pageable) {
        Page<ProjectDTO> allProjects = projectService.getAllProjects(pageable);
        return new ResponseEntity<>(allProjects, HttpStatus.OK);
    }

    @GetMapping("/projects/keyword")
    public ResponseEntity<Page<ProjectDTO>> getProjectsWithKeywordForAll(@RequestParam String keyword, Pageable pageable) {
        Page<ProjectDTO> allProjects = projectService.getProjectsWithKeywordForAll(keyword, pageable);
        return new ResponseEntity<>(allProjects, HttpStatus.OK);
    }

    @GetMapping("/project-details/{id}")
    public ResponseEntity<ProjectDTO> getProjectById(@PathVariable UUID id) {
        ProjectDTO allProjects = projectService.getProjectById(id);
        return new ResponseEntity<>(allProjects, HttpStatus.OK);
    }

    @GetMapping("blog/{id}")
    public ResponseEntity<BlogDTO> getBlogById(@PathVariable UUID id){
        BlogDTO blog = blogService.getBlogById(id);
        return new ResponseEntity<>(blog, HttpStatus.OK);
    }

    @GetMapping("/blogs/all-blogs")
    public ResponseEntity<Page<BlogDTO>> allBlogsForAllUser(Pageable pageable) {
        Page<BlogDTO> allBlog = blogService.allBlogsForAllUser(pageable);
        return new ResponseEntity<>(allBlog, HttpStatus.OK);
    }

    @GetMapping("/blogs/keyword")
    public ResponseEntity<Page<BlogDTO>> searchByKeywordInAllBlogs(@RequestParam String keyword, Pageable pageable) {
        Page<BlogDTO> allBlogs = blogService.searchByKeywordInAllBlog(keyword, pageable);
        return new ResponseEntity<>(allBlogs, HttpStatus.OK);
    }

    @GetMapping("/job/{id}")
    public ResponseEntity<JobDTO> getJobById(@PathVariable UUID id){
        JobDTO jobDTO = jobService.findById(id);
        return new ResponseEntity<>(jobDTO, HttpStatus.OK);
    }

    @GetMapping("/jobs/all-jobs")
    public ResponseEntity<Page<JobDTO>> allJobsForAllUser(Pageable pageable) {
        Page<JobDTO> allJobs = jobService.getAllJobs(pageable);
        return new ResponseEntity<>(allJobs, HttpStatus.OK);
    }

    @GetMapping("/jobs/keyword")
    public ResponseEntity<Page<JobDTO>> searchByKeywordInAllJobs(@RequestParam String keyword, Pageable pageable) {
        Page<JobDTO> allJobs = jobService.getJobByKeywordForAll(pageable, keyword);
        return new ResponseEntity<>(allJobs, HttpStatus.OK);
    }

}
