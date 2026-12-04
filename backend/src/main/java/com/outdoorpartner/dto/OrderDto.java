package com.outdoorpartner.dto;

import java.time.LocalDate;

/** 返回给前端的订单数据（含违约处理金额） */
public record OrderDto(
        Long id,
        String no,
        String guide,
        String color,
        String place,
        LocalDate date,
        int days,
        int people,
        String contact,
        String phone,
        int total,
        String status,
        int paidAmount,
        int refundAmount,
        int compensation,
        int creditChange,
        int rating,
        String review
) {
}
