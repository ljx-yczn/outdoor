-- 订单流程升级迁移脚本（对已有库执行一次）
-- 流程：电话咨询 → 付费 → 线下见面(订单开始) → 订单结束
-- 违约：游客失约扣30%返70%；导游失约全额退款+赔付20%+信誉分扣除

USE outdoor_partner;

-- 导游表：信誉分
ALTER TABLE guides
  ADD COLUMN credit_score INT NOT NULL DEFAULT 100 COMMENT '信誉分(导游失约扣除)';

-- 订单表：状态与违约结算字段
ALTER TABLE orders
  ADD COLUMN paid_amount  INT      NOT NULL DEFAULT 0 COMMENT '已付金额',
  ADD COLUMN refund_amount INT     NOT NULL DEFAULT 0 COMMENT '退款金额',
  ADD COLUMN compensation  INT     NOT NULL DEFAULT 0 COMMENT '赔付金额(导游失约20%)',
  ADD COLUMN credit_change INT     NOT NULL DEFAULT 0 COMMENT '导游信誉分变动',
  ADD COLUMN finished_at   DATETIME COMMENT '结束时间';

-- 旧状态映射：原 PENDING（待确认）→ 电话咨询中
UPDATE orders SET status = 'CONTACTING' WHERE status = 'PENDING';
