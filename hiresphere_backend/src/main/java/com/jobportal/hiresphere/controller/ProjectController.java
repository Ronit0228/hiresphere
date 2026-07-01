package com.jobportal.hiresphere.controller;

import com.jobportal.hiresphere.dto.ProjectDTO;
import com.jobportal.hiresphere.service.ProjectService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/projects")
@RequiredArgsConstructor
public class ProjectController {

    private final ProjectService projectService;

    @PostMapping("/save")
    public ResponseEntity<ProjectDTO> saveProject(Authentication authentication, @RequestBody ProjectDTO projectDTO) {
        ProjectDTO project = projectService.saveProject(authentication, projectDTO);

        return new ResponseEntity<>(project, HttpStatus.OK);
    }

    @DeleteMapping("/delete/{id}")
    public ResponseEntity<Void> deleteProject(Authentication authentication, @PathVariable UUID id) {
        projectService.deleteProject(authentication, id);

        return new ResponseEntity<>(HttpStatus.NO_CONTENT);
    }

    @GetMapping("/all-own-projects")
    public ResponseEntity<List<ProjectDTO>> getAllOwnProjects(Authentication authentication){
        List<ProjectDTO> allProjects = projectService.getAllOwnProjects(authentication);

        return new ResponseEntity<>(allProjects, HttpStatus.OK);
    }

    @GetMapping("/search/authenticated-user")
    public ResponseEntity<List<ProjectDTO>> getProjectsWithKeyword(Authentication authentication, @RequestParam String keyword){
        List<ProjectDTO> allProjects = projectService.getProjectsWithKeywordForAuthenticateUser(authentication, keyword);

        return new ResponseEntity<>(allProjects, HttpStatus.OK);
    }

}
