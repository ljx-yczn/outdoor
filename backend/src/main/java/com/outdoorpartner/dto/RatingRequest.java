package com.outdoorpartner.dto;

/** 订单结束时的评星请求；rating 为 0 或 null 表示跳过评价 */
public record RatingRequest(
        Integer rating,
        String review
) {
}
