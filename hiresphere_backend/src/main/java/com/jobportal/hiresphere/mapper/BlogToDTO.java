package com.jobportal.hiresphere.mapper;

import com.jobportal.hiresphere.dto.BlogDTO;
import com.jobportal.hiresphere.entity.BlogEntity;
import org.springframework.stereotype.Component;

@Component
public class BlogToDTO {

    public BlogDTO mapToDTO(BlogEntity blogEntity) {
        return BlogDTO.builder()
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
                .createAt(blogEntity.getCreatedAt())
                .build();
    }
}
