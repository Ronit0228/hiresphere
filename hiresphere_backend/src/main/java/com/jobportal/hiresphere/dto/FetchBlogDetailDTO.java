package com.jobportal.hiresphere.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.NoArgsConstructor;

import java.util.UUID;

@Builder
@NoArgsConstructor
@AllArgsConstructor
public class FetchBlogDetailDTO {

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
}
