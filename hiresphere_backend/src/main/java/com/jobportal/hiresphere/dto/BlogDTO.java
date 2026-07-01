package com.jobportal.hiresphere.dto;


import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.UUID;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class BlogDTO {

    private UUID id;
    private String title;
    private String slug;
    private String excerpt;
    private String content;
    private String category;
    private String tags;
    private String metaTitle;
    private String metaDescription;
    private String authorName;
    private LocalDateTime createAt;
}
