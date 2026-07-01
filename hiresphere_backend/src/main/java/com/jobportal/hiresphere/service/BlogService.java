package com.jobportal.hiresphere.service;

import com.jobportal.hiresphere.dto.BlogDTO;
import com.jobportal.hiresphere.entity.BlogEntity;
import com.jobportal.hiresphere.entity.UserEntity;
import com.jobportal.hiresphere.exception.exceptionclasses.ResourceNotFoundException;
import com.jobportal.hiresphere.exception.exceptionclasses.UserNotFoundException;
import com.jobportal.hiresphere.mapper.BlogToDTO;
import com.jobportal.hiresphere.repository.BlogRepository;
import com.jobportal.hiresphere.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class BlogService {

    private final BlogRepository blogRepository;
    private final BlogToDTO blogToDTO;
    private final UserRepository userRepository;

    public BlogDTO createBlog(Authentication authentication, BlogDTO blog) {
        String email = authentication.getName();
        UserEntity user = userRepository.findByEmail(email)
                .orElseThrow(() -> new UserNotFoundException("User not found"));

        BlogEntity blogEntity = BlogEntity.builder()
                .title(blog.getTitle())
                .slug(blog.getSlug())
                .excerpt(blog.getExcerpt())
                .content(blog.getContent())
                .category(blog.getCategory())
                .tags(blog.getTags())
                .metaTitle(blog.getMetaTitle())
                .metaDescription(blog.getMetaDescription())
                .author(user)
                .createdAt(LocalDateTime.now())
                .build();

        blogEntity = blogRepository.save(blogEntity);

        System.out.println("request is coming for the create blog in service" + blogEntity);

        return blogToDTO.mapToDTO(blogEntity);
    }

    public Page<BlogDTO> allBlogsForAllUser(Pageable pageable) {
        Page<BlogEntity> allBlogs = blogRepository.findAll(pageable);
        return allBlogs.map(blogToDTO::mapToDTO);
    }

    public Page<BlogDTO> searchByKeywordInAllBlog(String keyword, Pageable pageable){
        Page<BlogEntity> searchedBlogs = blogRepository.findByKeywordForAllUsers(keyword, pageable);
        return searchedBlogs.map(blogToDTO::mapToDTO);
    }

    public List<BlogDTO> allOwnBlogs(Authentication authentication) {
        String email = authentication.getName();
        UserEntity user = userRepository.findByEmail(email)
                .orElseThrow(() -> new UserNotFoundException("User not found"));

        List<BlogEntity> allOwnBlogs = blogRepository.findByAuthor(user);

        return allOwnBlogs.stream().map(blogToDTO::mapToDTO).toList();
    }

    public List<BlogDTO> searchInAllOwnBlogs(Authentication authentication, String keyword) {
        String email = authentication.getName();
        UserEntity user = userRepository.findByEmail(email)
                .orElseThrow(() -> new UserNotFoundException("User not found"));

        List<BlogEntity> allOwnBlogs = blogRepository.findByKeywordInOwnBlogs(keyword, user);
        return allOwnBlogs.stream().map(blogToDTO::mapToDTO).toList();
    }

    public BlogDTO getBlogById(UUID id) {
        BlogEntity blog = blogRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Blog not found"));

        return blogToDTO.mapToDTO(blog);
    }

    @Transactional
    public void deleteBlog(UUID id, Authentication authentication) {
        String email = authentication.getName();
        UserEntity user = userRepository.findByEmail(email)
                .orElseThrow(() -> new UserNotFoundException("User not found"));

        blogRepository.deleteByIdAndAuthor(id, user);
    }

}
