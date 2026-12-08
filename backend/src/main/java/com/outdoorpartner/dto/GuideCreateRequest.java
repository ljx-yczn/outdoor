package com.outdoorpartner.dto;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.Size;

import java.util.List;

/** 前端提交的导游服务发布请求 */
public record GuideCreateRequest(
        @NotBlank @Size(max = 50) String name,
        @NotBlank @Size(max = 30) String type,
        @Min(0) @Max(50) int years,
        @Min(1) @Max(99999) int price,
        @NotEmpty List<String> places,
        @NotEmpty List<String> languages,
        @NotBlank @Size(max = 500) String intro,
        List<String> tags,
        @Size(max = 20) String color
) {
}
