-- 订单结束评星功能迁移脚本（对已有库执行一次）
-- 评星随订单结束提交，或由已完成订单补评；评分会重算导游平均分

USE outdoor_partner;

ALTER TABLE orders
  ADD COLUMN rating   TINYINT      NOT NULL DEFAULT 0 COMMENT '星级评价1-5, 0未评价',
  ADD COLUMN review   VARCHAR(500) COMMENT '文字评价',
  ADD COLUMN rated_at DATETIME     COMMENT '评价时间';
