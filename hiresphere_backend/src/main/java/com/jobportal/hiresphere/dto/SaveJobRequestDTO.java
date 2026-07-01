package com.jobportal.hiresphere.dto;

import com.jobportal.hiresphere.entity.UserEntity;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.UUID;

@NoArgsConstructor
@AllArgsConstructor
@Data
@Builder
public class SaveJobRequestDTO {
    private UUID jobId;
}
