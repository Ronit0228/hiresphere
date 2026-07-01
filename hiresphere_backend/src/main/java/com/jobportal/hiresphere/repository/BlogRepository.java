package com.jobportal.hiresphere.repository;

import com.jobportal.hiresphere.entity.BlogEntity;
import com.jobportal.hiresphere.entity.UserEntity;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface BlogRepository extends JpaRepository<BlogEntity, UUID> {

    List<BlogEntity> findByAuthor(UserEntity author);
    void deleteByIdAndAuthor(UUID id, UserEntity author);

    @Query("""
        SELECT b FROM BlogEntity b
            WHERE
                LOWER(b.title) LIKE LOWER(CONCAT('%', :keyword, '%')) OR
                LOWER(b.slug) LIKE LOWER(CONCAT('%', :keyword, '%'))
    """)
    Page<BlogEntity> findByKeywordForAllUsers(@Param("keyword") String keyword, Pageable pageable);

    @Query("""
        SELECT b FROM BlogEntity b
            WHERE
                b.author = :user
                AND
                (
                    LOWER(b.title) LIKE LOWER(CONCAT('%', :keyword, '%')) OR
                    LOWER(b.slug) LIKE LOWER(CONCAT('%', :keyword, '%'))
                )
    """)
    List<BlogEntity> findByKeywordInOwnBlogs(@Param("keyword") String keyword, @Param("user") UserEntity user);
}
