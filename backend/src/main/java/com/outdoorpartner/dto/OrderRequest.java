package com.outdoorpartner.dto;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;

import java.time.LocalDate;

/** 前端提交的预约订单请求 */
public record OrderRequest(
        @NotNull Long guideId,
        @NotBlank String place,
        @NotNull LocalDate date,
        @Min(1) @Max(30) int days,
        @Min(1) @Max(50) int people,
        @NotBlank String contact,
        @NotBlank @Pattern(regexp = "^1\\d{10}$", message = "手机号格式不正确") String phone,
        String note
) {
}
