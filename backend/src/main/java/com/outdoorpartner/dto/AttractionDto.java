package com.outdoorpartner.dto;

import java.util.List;

/** 返回给前端的景点/目的地数据 */
public record AttractionDto(
        Long id,
        String name,
        String region,
        String category,
        int difficulty,
        String bestSeason,
        String summary,
        List<String> tags,
        String color,
        String score,
        int reviews,
        int sortOrder
) {
}
