package com.outdoorpartner.dto;

import java.util.List;

/** 返回给前端的导游数据（逗号分隔字段已转为数组） */
public record GuideDto(
        Long id,
        String name,
        boolean verified,
        int years,
        String rating,
        int reviews,
        int orders,
        int price,
        String color,
        String type,
        String intro,
        List<String> tags,
        List<String> places,
        List<String> languages,
        int creditScore
) {
}
