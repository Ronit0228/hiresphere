package com.jobportal.hiresphere.mapper;

import com.jobportal.hiresphere.dto.FetchBlogDetailDTO;
import com.jobportal.hiresphere.entity.BlogEntity;
import org.springframework.stereotype.Component;

@Component
public class BlogToFetchBlogDetails {

    public FetchBlogDetailDTO blogToFetchDetailDTO(BlogEntity blogEntity) {
        return FetchBlogDetailDTO.builder()
                .id(blogEntity.getId())
                .title(blogEntity.getTitle())
                .slug(blogEntity.getSlug())
                .excerpt(blogEntity.getExcerpt())
                .content(blogEntity.getContent())
                .category(blogEntity.getCategory())
                .tags(blogEntity.getTags())
                .metaTitle(blogEntity.getMetaTitle())
                .metaDescription(blogEntity.getMetaDescription())
                .authorName(blogEntity.getAuthor().getFullName())
                .build();
    }
}
