package com.outdoorpartner.entity;

/**
 * 订单状态机：
 * 电话咨询 → 付费 → 线下见面(订单开始) → 订单结束
 * 违约分支：游客失约(扣30%返70%) / 导游失约(全额退款+赔付20%+信誉分扣除)
 */
public enum OrderStatus {

    /** 电话咨询中（下单后的初始状态） */
    CONTACTING,

    /** 已付费，订单确认成行 */
    PAID,

    /** 线下见面，订单开始 */
    STARTED,

    /** 订单结束（正常完成） */
    FINISHED,

    /** 游客失约：扣除已付金额30%，其余返还 */
    CANCELLED_GUEST,

    /** 导游失约：全额退款 + 赔付订单金额20% + 导游信誉分扣除 */
    CANCELLED_GUIDE;

    /** 是否处于可流转的进行中状态 */
    public boolean isActive() {
        return this == CONTACTING || this == PAID || this == STARTED;
    }
}
