package com.jobportal.hiresphere.controller;

import com.jobportal.hiresphere.dto.BlogDTO;
import com.jobportal.hiresphere.service.BlogService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/blogs")
@RequiredArgsConstructor
public class BlogController {

    private final BlogService blogService;

    @PostMapping("/create-blog")
    public ResponseEntity<BlogDTO> createBlog(Authentication authentication, @RequestBody BlogDTO blogDTO) {
        System.out.println("request is coming for the create blog in controller");
        BlogDTO blog = blogService.createBlog(authentication, blogDTO);
        return new ResponseEntity<>(blog, HttpStatus.OK);
    }

    @DeleteMapping("/detele-blog/{id}")
    public ResponseEntity<Void> deleteBlog(Authentication authentication, @PathVariable UUID id) {
        blogService.deleteBlog(id, authentication);
        return new ResponseEntity<>(HttpStatus.NO_CONTENT);
    }

    @GetMapping("/authenticated-user-blogs")
    public ResponseEntity<List<BlogDTO>> allOwnBlogs(Authentication authentication) {
        List<BlogDTO> blogs = blogService.allOwnBlogs(authentication);
        return new ResponseEntity<>(blogs, HttpStatus.OK);
    }

    @GetMapping("/authenticated-user-blogs/search")
    public ResponseEntity<List<BlogDTO>> searchInAllOwnBlogs(Authentication authentication, @RequestParam String keyword) {
        List<BlogDTO> blog = blogService.searchInAllOwnBlogs(authentication, keyword);
        return new ResponseEntity<>(blog, HttpStatus.OK);
    }
}
