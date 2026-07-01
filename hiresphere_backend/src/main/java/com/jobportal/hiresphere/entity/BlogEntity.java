package com.jobportal.hiresphere.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Table(
        name = "blogs",
        indexes = {
                @Index(name = "idx_title", columnList = "title"),
                @Index(name = "idx_blog_slug", columnList = "slug", unique = true),
                @Index(name = "idx_blog_author", columnList = "author_id")
        }
)
public class BlogEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Column(nullable = false)
    @NotBlank(message = "Title is required")
    private String title;

    // URL-friendly version of title e.g. "my-first-blog-post"
    @Column(nullable = false, unique = true)
    @NotBlank(message = "Slug is required")
    private String slug;

    // Short preview text shown on cards
    @Column(columnDefinition = "TEXT")
    private String excerpt;

    // Full blog content (HTML or Markdown)
    @Column(nullable = false, columnDefinition = "TEXT")
    @NotBlank(message = "Content is required")
    private String content;

    // e.g. "Career Tips", "Tech", "Interview Prep"
    @Column(name = "category")
    private String category;

    // Comma-separated e.g. "spring-boot,java,career"
    @Column(name = "tags", columnDefinition = "TEXT")
    private String tags;

    @Column(name = "meta_title")
    private String metaTitle;

    @Column(name = "meta_description", columnDefinition = "TEXT")
    private String metaDescription;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "author_id", nullable = false)
    @NotNull(message = "Author is required")
    private UserEntity author;

    @CreationTimestamp
    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;

    @UpdateTimestamp
    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

}
