package com.jobportal.hiresphere.controller;

import com.jobportal.hiresphere.dto.FetchUserDetailsDTO;
import com.jobportal.hiresphere.dto.UpdateDTO;
import com.jobportal.hiresphere.service.UserService;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/user")
@RequiredArgsConstructor
public class UserController {

    private final UserService userService;

    @GetMapping("/fetch-persional-details")
    public ResponseEntity<FetchUserDetailsDTO> fetchUserPersonalDetail(Authentication authentication) {

        System.out.println("Authentication = " + authentication);
        System.out.println("Name = " + authentication.getName());
        System.out.println("Principal = " + authentication.getPrincipal());

        FetchUserDetailsDTO personalDetails = userService.fetchUserPersonalDetail(authentication);

        return new ResponseEntity<>(personalDetails, HttpStatus.OK);
    }

    @PatchMapping("/update-user-details")
    public ResponseEntity<UpdateDTO> updateUser(Authentication authentication, @RequestBody UpdateDTO updateDTO){
        UpdateDTO updatedDetails = userService.updateUser(authentication, updateDTO);

        return new ResponseEntity<>(updatedDetails, HttpStatus.OK);
    }

    @DeleteMapping("/delete-user")
    public ResponseEntity<Void> deleteUser(Authentication authentication, HttpServletResponse response) {
        userService.deleteUser(authentication, response);
        return new ResponseEntity<>(HttpStatus.NO_CONTENT);
    }
}
