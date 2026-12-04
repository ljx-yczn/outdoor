-- Outdoor Partner 数据库初始化脚本
-- 使用方式：mysql -u root -p < db/init.sql

CREATE DATABASE IF NOT EXISTS outdoor_partner
  DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE outdoor_partner;

-- 导游表
CREATE TABLE IF NOT EXISTS guides (
  id               BIGINT AUTO_INCREMENT PRIMARY KEY,
  name             VARCHAR(50)  NOT NULL COMMENT '姓名',
  verified         TINYINT(1)   NOT NULL DEFAULT 0 COMMENT '是否持证',
  years_experience INT          NOT NULL COMMENT '从业年限',
  rating           DECIMAL(2,1) NOT NULL COMMENT '评分',
  reviews          INT          NOT NULL DEFAULT 0 COMMENT '评价数',
  orders_count     INT          NOT NULL DEFAULT 0 COMMENT '已服务单数',
  price            INT          NOT NULL COMMENT '日薪(元/天)',
  color            VARCHAR(20)  COMMENT '头像背景色',
  type             VARCHAR(30)  COMMENT '导游类型',
  intro            VARCHAR(500) COMMENT '个人简介',
  tags             VARCHAR(200) COMMENT '标签,逗号分隔',
  places           VARCHAR(200) COMMENT '服务地点,逗号分隔',
  languages        VARCHAR(200) COMMENT '语言,逗号分隔',
  credit_score     INT          NOT NULL DEFAULT 100 COMMENT '信誉分(导游失约扣除)'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='导游';

-- 预约订单表
CREATE TABLE IF NOT EXISTS orders (
  id         BIGINT AUTO_INCREMENT PRIMARY KEY,
  order_no   VARCHAR(20)  NOT NULL UNIQUE COMMENT '订单号',
  guide_id   BIGINT       NOT NULL COMMENT '导游ID',
  guide_name VARCHAR(50)  NOT NULL COMMENT '导游姓名(冗余)',
  color      VARCHAR(20)  COMMENT '头像背景色(冗余)',
  place      VARCHAR(50)  NOT NULL COMMENT '目的地',
  date       DATE         NOT NULL COMMENT '出发日期',
  days       INT          NOT NULL COMMENT '行程天数',
  people     INT          NOT NULL COMMENT '出行人数',
  contact    VARCHAR(50)  NOT NULL COMMENT '联系人',
  phone      VARCHAR(20)  NOT NULL COMMENT '手机号',
  note       VARCHAR(500) COMMENT '备注',
  total      INT          NOT NULL COMMENT '订单总额',
  status     VARCHAR(20)  NOT NULL DEFAULT 'CONTACTING' COMMENT '状态:CONTACTING电话咨询/PAID已付费/STARTED进行中/FINISHED已完成/CANCELLED_GUEST游客失约/CANCELLED_GUIDE导游失约',
  paid_amount INT         NOT NULL DEFAULT 0 COMMENT '已付金额',
  refund_amount INT      NOT NULL DEFAULT 0 COMMENT '退款金额',
  compensation  INT      NOT NULL DEFAULT 0 COMMENT '赔付金额(导游失约20%)',
  credit_change INT      NOT NULL DEFAULT 0 COMMENT '导游信誉分变动',
  finished_at DATETIME   COMMENT '结束时间',
  rating        TINYINT  NOT NULL DEFAULT 0 COMMENT '星级评价1-5, 0未评价',
  review        VARCHAR(500) COMMENT '文字评价',
  rated_at      DATETIME COMMENT '评价时间',
  created_at DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_guide (guide_id),
  INDEX idx_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='导游预约订单';

-- 初始导游数据（与前端演示数据一致）
INSERT INTO guides (name, verified, years_experience, rating, reviews, orders_count, price, color, type, intro, tags, places, languages) VALUES
('扎西顿珠', 1, 12, 4.9, 1286, 860, 680, '#4a6741', '登山向导',
 '土生土长的康巴汉子，熟悉川西高原每条沟谷，高海拔经验丰富，常年带队贡嘎、四姑娘山。',
 '高海拔专家,急救认证,露营达人', '川西,贡嘎,四姑娘山', '普通话,藏语,英语'),
('陈晓峰', 1, 8, 4.8, 942, 610, 520, '#5c4a3a', '徒步领队',
 '专注黄山及周边徒步线路，路线规划细致，擅长带新手完成第一次户外徒步。',
 '新手友好,路线规划,摄影跟拍', '黄山,莫干山', '普通话,英语'),
('李梅', 1, 6, 4.9, 1103, 720, 480, '#3a4a5c', '亲子导游',
 '前小学教师转型户外教育，亲子活动设计经验丰富，注重安全与自然科普。',
 '亲子友好,自然科普,细致耐心', '莫干山,黄山', '普通话,粤语'),
('阿旺', 0, 10, 4.7, 538, 340, 880, '#6b4a5c', '摄影导游',
 '户外摄影师兼向导，知道每个机位的最佳到达时间，梅里雨崩线路深耕多年。',
 '摄影指导,星空拍摄,日出机位', '雨崩,川西', '普通话,藏语'),
('王铁军', 1, 15, 4.8, 1675, 980, 750, '#5a7a4a', '自驾向导',
 '川藏线老司机，车队保障经验丰富，越野救援持证，自带对讲机与拖车绳。',
 '车队保障,越野救援,改装经验', '川西,贡嘎,秦岭', '普通话'),
('小鹿', 0, 4, 4.6, 289, 160, 380, '#4a5c6b', '徒步领队',
 '年轻活力型领队，武功山反穿线路走过30余次，擅长轻装快线与帐篷露营教学。',
 '性价比高,露营教学,氛围担当', '武功山', '普通话,英语');
