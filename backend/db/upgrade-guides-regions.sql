-- 导游服务地点扩展脚本（对已有库执行一次，可重复执行）
-- 目的：让每个省份都有对应导游，搜索省份时可直接展示相关导游

USE outdoor_partner;

-- 1. 给现有导游补充省份级服务地点（不影响原有地点）
UPDATE guides SET places = '川西,贡嘎,四姑娘山,四川,成都,四川阿坝,四川甘孜' WHERE id = 1;
UPDATE guides SET places = '黄山,莫干山,安徽,浙江,安徽黄山,浙江杭州' WHERE id = 2;
UPDATE guides SET places = '莫干山,黄山,浙江,安徽,浙江杭州,安徽黄山' WHERE id = 3;
UPDATE guides SET places = '雨崩,川西,云南,四川,云南迪庆,四川西部' WHERE id = 4;
UPDATE guides SET places = '川西,贡嘎,秦岭,四川,陕西,四川西部,陕西宝鸡' WHERE id = 5;
UPDATE guides SET places = '武功山,江西,江西萍乡' WHERE id = 6;
UPDATE guides SET places = '武功山,江西,江西萍乡' WHERE id = 7;
UPDATE guides SET places = '黄山,安徽,安徽黄山' WHERE id = 8;

-- 2. 新增覆盖全国主要地区的导游（name 无唯一键，用 INSERT ... WHERE NOT EXISTS 防重复）
INSERT INTO guides (name, verified, years_experience, rating, reviews, orders_count, price, color, type, intro, tags, places, languages, credit_score)
SELECT * FROM (SELECT
  '北京向导-长城' AS n, 1 AS v, 8 AS y, 4.8 AS r, 620 AS rv, 410 AS o, 580 AS p, '#8c3a3a' AS c,
  '人文导游' AS t, '熟悉北京中轴线与长城线路，带您深度游览故宫、天坛、八达岭与慕田峪。' AS i,
  '人文历史,长城,亲子' AS tg, '北京,故宫博物院,天坛公园,颐和园,八达岭长城,慕田峪长城,明十三陵,圆明园' AS pl,
  '普通话,英语' AS l, 100 AS cs
) AS tmp WHERE NOT EXISTS (SELECT 1 FROM guides WHERE name = '北京向导-长城');

INSERT INTO guides (name, verified, years_experience, rating, reviews, orders_count, price, color, type, intro, tags, places, languages, credit_score)
SELECT * FROM (SELECT
  '上海向导-都市' AS n, 1 AS v, 6 AS y, 4.7 AS r, 480 AS rv, 320 AS o, 620 AS p, '#3a4a5c' AS c,
  '摄影导游' AS t, '深耕上海都市摄影与建筑线路，外滩夜景、豫园、田子坊与迪士尼均可安排。' AS i,
  '都市摄影,夜景,亲子' AS tg, '上海,东方明珠,外滩,豫园,上海迪士尼乐园,朱家角古镇' AS pl,
  '普通话,英语' AS l, 100 AS cs
) AS tmp WHERE NOT EXISTS (SELECT 1 FROM guides WHERE name = '上海向导-都市');

INSERT INTO guides (name, verified, years_experience, rating, reviews, orders_count, price, color, type, intro, tags, places, languages, credit_score)
SELECT * FROM (SELECT
  '西安向导-古都' AS n, 1 AS v, 12 AS y, 4.9 AS r, 980 AS rv, 760 AS o, 700 AS p, '#5c4a3a' AS c,
  '人文导游' AS t, '十三朝古都资深讲解，兵马俑、城墙、大雁塔、华山一条龙服务。' AS i,
  '历史人文,博物馆,五岳' AS tg, '陕西,西安,秦始皇帝陵博物院,西安城墙,大雁塔,华山,法门寺' AS pl,
  '普通话,英语' AS l, 100 AS cs
) AS tmp WHERE NOT EXISTS (SELECT 1 FROM guides WHERE name = '西安向导-古都');

INSERT INTO guides (name, verified, years_experience, rating, reviews, orders_count, price, color, type, intro, tags, places, languages, credit_score)
SELECT * FROM (SELECT
  '桂林向导-山水' AS n, 1 AS v, 9 AS y, 4.8 AS r, 720 AS rv, 520 AS o, 560 AS p, '#7ec8a0' AS c,
  '徒步领队' AS t, '桂林山水甲天下，漓江游船、龙脊梯田、遇龙河竹筏与阳朔西街深度游。' AS i,
  '山水摄影,竹筏,亲子' AS tg, '广西,桂林,桂林漓江,阳朔西街,龙脊梯田,遇龙河,北海涠洲岛' AS pl,
  '普通话,粤语' AS l, 100 AS cs
) AS tmp WHERE NOT EXISTS (SELECT 1 FROM guides WHERE name = '桂林向导-山水');

INSERT INTO guides (name, verified, years_experience, rating, reviews, orders_count, price, color, type, intro, tags, places, languages, credit_score)
SELECT * FROM (SELECT
  '云南向导-秘境' AS n, 1 AS v, 10 AS y, 4.9 AS r, 860 AS rv, 640 AS o, 750 AS p, '#6b4a5c' AS c,
  '登山向导' AS t, '云南全境深度徒步，大理洱海、丽江古城、玉龙雪山、香格里拉与雨崩线路。' AS i,
  '高原徒步,秘境,摄影' AS tg, '云南,大理,丽江,大理洱海,丽江古城,玉龙雪山,香格里拉,梅里雪山,雨崩村,西双版纳' AS pl,
  '普通话,英语' AS l, 100 AS cs
) AS tmp WHERE NOT EXISTS (SELECT 1 FROM guides WHERE name = '云南向导-秘境');

INSERT INTO guides (name, verified, years_experience, rating, reviews, orders_count, price, color, type, intro, tags, places, languages, credit_score)
SELECT * FROM (SELECT
  '新疆向导-天山' AS n, 1 AS v, 14 AS y, 4.9 AS r, 540 AS rv, 380 AS o, 980 AS p, '#4a6741' AS c,
  '自驾向导' AS t, '新疆自驾与徒步专家，喀纳斯、赛里木湖、那拉提、伊犁与独库公路线路。' AS i,
  '自驾,草原,雪山' AS tg, '新疆,喀纳斯湖,赛里木湖,那拉提草原,伊犁,独库公路,天山天池,喀什' AS pl,
  '普通话,维吾尔语' AS l, 100 AS cs
) AS tmp WHERE NOT EXISTS (SELECT 1 FROM guides WHERE name = '新疆向导-天山');

INSERT INTO guides (name, verified, years_experience, rating, reviews, orders_count, price, color, type, intro, tags, places, languages, credit_score)
SELECT * FROM (SELECT
  '西藏向导-高原' AS n, 1 AS v, 16 AS y, 4.9 AS r, 620 AS rv, 450 AS o, 1200 AS p, '#6b4a5c' AS c,
  '登山向导' AS t, '西藏高原线路资深向导，布达拉宫、纳木错、羊卓雍措、珠峰大本营与林芝。' AS i,
  '高原,朝圣,雪山' AS tg, '西藏,拉萨,布达拉宫,纳木错,羊卓雍措,珠穆朗玛峰大本营,林芝,雅鲁藏布大峡谷' AS pl,
  '普通话,藏语' AS l, 100 AS cs
) AS tmp WHERE NOT EXISTS (SELECT 1 FROM guides WHERE name = '西藏向导-高原');

INSERT INTO guides (name, verified, years_experience, rating, reviews, orders_count, price, color, type, intro, tags, places, languages, credit_score)
SELECT * FROM (SELECT
  '贵州向导-山水' AS n, 1 AS v, 7 AS y, 4.7 AS r, 410 AS rv, 290 AS o, 520 AS p, '#5a7a4a' AS c,
  '徒步领队' AS t, '贵州山水与民族风情，黄果树瀑布、荔波小七孔、西江千户苗寨与梵净山。' AS i,
  '瀑布,苗寨,喀斯特' AS tg, '贵州,黄果树瀑布,荔波小七孔,西江千户苗寨,梵净山,镇远古城' AS pl,
  '普通话,苗族语' AS l, 100 AS cs
) AS tmp WHERE NOT EXISTS (SELECT 1 FROM guides WHERE name = '贵州向导-山水');

INSERT INTO guides (name, verified, years_experience, rating, reviews, orders_count, price, color, type, intro, tags, places, languages, credit_score)
SELECT * FROM (SELECT
  '福建向导-海岛' AS n, 1 AS v, 8 AS y, 4.8 AS r, 580 AS rv, 400 AS o, 600 AS p, '#4a5c6b' AS c,
  '摄影导游' AS t, '福建海岛与土楼摄影，厦门鼓浪屿、武夷山、霞浦滩涂与福建土楼。' AS i,
  '海岛摄影,茶文化,滩涂' AS tg, '福建,厦门,鼓浪屿,武夷山,霞浦滩涂,福建土楼,平潭岛' AS pl,
  '普通话,闽南语' AS l, 100 AS cs
) AS tmp WHERE NOT EXISTS (SELECT 1 FROM guides WHERE name = '福建向导-海岛');

INSERT INTO guides (name, verified, years_experience, rating, reviews, orders_count, price, color, type, intro, tags, places, languages, credit_score)
SELECT * FROM (SELECT
  '海南向导-海岛' AS n, 1 AS v, 6 AS y, 4.7 AS r, 460 AS rv, 330 AS o, 680 AS p, '#7ea0c8' AS c,
  '休闲导游' AS t, '海南热带海岛度假，三亚亚龙湾、天涯海角、蜈支洲岛与热带雨林。' AS i,
  '海岛度假,潜水,亲子' AS tg, '海南,三亚,三亚亚龙湾,天涯海角,蜈支洲岛,南山文化旅游区,海口' AS pl,
  '普通话,英语' AS l, 100 AS cs
) AS tmp WHERE NOT EXISTS (SELECT 1 FROM guides WHERE name = '海南向导-海岛');

INSERT INTO guides (name, verified, years_experience, rating, reviews, orders_count, price, color, type, intro, tags, places, languages, credit_score)
SELECT * FROM (SELECT
  '湖北向导-三峡' AS n, 1 AS v, 9 AS y, 4.7 AS r, 390 AS rv, 270 AS o, 540 AS p, '#4a6741' AS c,
  '徒步领队' AS t, '湖北三峡与武当山线路，黄鹤楼、三峡大坝、武当山与恩施大峡谷。' AS i,
  '水利工程,道教,峡谷' AS tg, '湖北,武汉,黄鹤楼,三峡大坝,武当山,恩施大峡谷,神农架' AS pl,
  '普通话,英语' AS l, 100 AS cs
) AS tmp WHERE NOT EXISTS (SELECT 1 FROM guides WHERE name = '湖北向导-三峡');

INSERT INTO guides (name, verified, years_experience, rating, reviews, orders_count, price, color, type, intro, tags, places, languages, credit_score)
SELECT * FROM (SELECT
  '河南向导-中原' AS n, 1 AS v, 11 AS y, 4.8 AS r, 670 AS rv, 480 AS o, 580 AS p, '#5c4a3a' AS c,
  '人文导游' AS t, '中原文化深度游，龙门石窟、少林寺、云台山、老君山与清明上河园。' AS i,
  '石窟,武术,中原文化' AS tg, '河南,洛阳,郑州,龙门石窟,少林寺,云台山,老君山,清明上河园' AS pl,
  '普通话,英语' AS l, 100 AS cs
) AS tmp WHERE NOT EXISTS (SELECT 1 FROM guides WHERE name = '河南向导-中原');

INSERT INTO guides (name, verified, years_experience, rating, reviews, orders_count, price, color, type, intro, tags, places, languages, credit_score)
SELECT * FROM (SELECT
  '山东向导-齐鲁' AS n, 1 AS v, 10 AS y, 4.8 AS r, 590 AS rv, 420 AS o, 620 AS p, '#8c3a3a' AS c,
  '登山向导' AS t, '齐鲁文化与五岳之首，泰山日出、曲阜三孔、趵突泉与崂山。' AS i,
  '五岳,儒家文化,泉水' AS tg, '山东,泰安,济南,青岛,泰山,曲阜三孔,趵突泉,大明湖,崂山' AS pl,
  '普通话,英语' AS l, 100 AS cs
) AS tmp WHERE NOT EXISTS (SELECT 1 FROM guides WHERE name = '山东向导-齐鲁');

INSERT INTO guides (name, verified, years_experience, rating, reviews, orders_count, price, color, type, intro, tags, places, languages, credit_score)
SELECT * FROM (SELECT
  '甘肃向导-丝路' AS n, 1 AS v, 13 AS y, 4.9 AS r, 510 AS rv, 360 AS o, 820 AS p, '#c8a07e' AS c,
  '自驾向导' AS t, '丝绸之路自驾与石窟艺术，莫高窟、鸣沙山月牙泉、嘉峪关与张掖丹霞。' AS i,
  '丝路,石窟,沙漠' AS tg, '甘肃,敦煌,莫高窟,鸣沙山月牙泉,嘉峪关,张掖七彩丹霞,甘南草原' AS pl,
  '普通话,英语' AS l, 100 AS cs
) AS tmp WHERE NOT EXISTS (SELECT 1 FROM guides WHERE name = '甘肃向导-丝路');

INSERT INTO guides (name, verified, years_experience, rating, reviews, orders_count, price, color, type, intro, tags, places, languages, credit_score)
SELECT * FROM (SELECT
  '青海向导-高原湖' AS n, 1 AS v, 12 AS y, 4.8 AS r, 430 AS rv, 310 AS o, 760 AS p, '#7ea0c8' AS c,
  '自驾向导' AS t, '青海高原湖泊与骑行线路，青海湖、塔尔寺、茶卡盐湖与可可西里。' AS i,
  '高原湖泊,骑行,盐湖' AS tg, '青海,青海湖,塔尔寺,茶卡盐湖,察尔汗盐湖,门源油菜花,可可西里' AS pl,
  '普通话,藏语' AS l, 100 AS cs
) AS tmp WHERE NOT EXISTS (SELECT 1 FROM guides WHERE name = '青海向导-高原湖');

INSERT INTO guides (name, verified, years_experience, rating, reviews, orders_count, price, color, type, intro, tags, places, languages, credit_score)
SELECT * FROM (SELECT
  '重庆向导-山城' AS n, 1 AS v, 7 AS y, 4.7 AS r, 720 AS rv, 510 AS o, 520 AS p, '#3a4a5c' AS c,
  '人文导游' AS t, '山城重庆立体城市体验，洪崖洞、武隆天生三桥、大足石刻与长江索道。' AS i,
  '山城夜景,喀斯特,人文' AS tg, '重庆,洪崖洞,武隆天生三桥,大足石刻,磁器口古镇,长江索道,仙女山' AS pl,
  '普通话,英语' AS l, 100 AS cs
) AS tmp WHERE NOT EXISTS (SELECT 1 FROM guides WHERE name = '重庆向导-山城');

INSERT INTO guides (name, verified, years_experience, rating, reviews, orders_count, price, color, type, intro, tags, places, languages, credit_score)
SELECT * FROM (SELECT
  '江苏向导-江南' AS n, 1 AS v, 9 AS y, 4.8 AS r, 640 AS rv, 450 AS o, 600 AS p, '#4a6741' AS c,
  '人文导游' AS t, '江南园林与六朝古都，南京中山陵、苏州拙政园、周庄古镇与瘦西湖。' AS i,
  '江南园林,六朝古都,水乡' AS tg, '江苏,南京,苏州,中山陵,明孝陵,夫子庙秦淮河,拙政园,周庄古镇,瘦西湖' AS pl,
  '普通话,英语' AS l, 100 AS cs
) AS tmp WHERE NOT EXISTS (SELECT 1 FROM guides WHERE name = '江苏向导-江南');

INSERT INTO guides (name, verified, years_experience, rating, reviews, orders_count, price, color, type, intro, tags, places, languages, credit_score)
SELECT * FROM (SELECT
  '浙江向导-江南' AS n, 1 AS v, 8 AS y, 4.8 AS r, 580 AS rv, 410 AS o, 580 AS p, '#4a6741' AS c,
  '徒步领队' AS t, '浙江山水与古镇，杭州西湖、乌镇、普陀山、千岛湖与雁荡山。' AS i,
  '江南水乡,佛教名山,山海' AS tg, '浙江,杭州,西湖,灵隐寺,乌镇,普陀山,千岛湖,雁荡山,西塘古镇' AS pl,
  '普通话,英语' AS l, 100 AS cs
) AS tmp WHERE NOT EXISTS (SELECT 1 FROM guides WHERE name = '浙江向导-江南');

INSERT INTO guides (name, verified, years_experience, rating, reviews, orders_count, price, color, type, intro, tags, places, languages, credit_score)
SELECT * FROM (SELECT
  '湖南向导-红土' AS n, 1 AS v, 10 AS y, 4.8 AS r, 690 AS rv, 490 AS o, 640 AS p, '#7ea0c8' AS c,
  '登山向导' AS t, '湖南山水与红色旅游，张家界、天门山、凤凰古城、岳阳楼与韶山。' AS i,
  '峰林,玻璃栈道,古城' AS tg, '湖南,张家界,张家界武陵源,天门山,凤凰古城,岳阳楼,韶山,橘子洲' AS pl,
  '普通话,英语' AS l, 100 AS cs
) AS tmp WHERE NOT EXISTS (SELECT 1 FROM guides WHERE name = '湖南向导-红土');

INSERT INTO guides (name, verified, years_experience, rating, reviews, orders_count, price, color, type, intro, tags, places, languages, credit_score)
SELECT * FROM (SELECT
  '辽宁向导-东北' AS n, 1 AS v, 8 AS y, 4.6 AS r, 340 AS rv, 240 AS o, 500 AS p, '#4a5c6b' AS c,
  '人文导游' AS t, '辽宁历史与海滨，沈阳故宫、千山、大连老虎滩与本溪水洞。' AS i,
  '清史,海滨,溶洞' AS tg, '辽宁,沈阳,大连,沈阳故宫,千山,大连老虎滩,本溪水洞,鸭绿江断桥' AS pl,
  '普通话,英语' AS l, 100 AS cs
) AS tmp WHERE NOT EXISTS (SELECT 1 FROM guides WHERE name = '辽宁向导-东北');

INSERT INTO guides (name, verified, years_experience, rating, reviews, orders_count, price, color, type, intro, tags, places, languages, credit_score)
SELECT * FROM (SELECT
  '黑龙江向导-冰雪' AS n, 1 AS v, 9 AS y, 4.7 AS r, 380 AS rv, 270 AS o, 560 AS p, '#7ea0c8' AS c,
  '休闲导游' AS t, '黑龙江冰雪与边境风光，哈尔滨冰雪大世界、圣索菲亚教堂、亚布力与漠河北极村。' AS i,
  '冰雪,俄式建筑,滑雪' AS tg, '黑龙江,哈尔滨,哈尔滨冰雪大世界,圣索菲亚教堂,中央大街,亚布力滑雪场,漠河北极村' AS pl,
  '普通话,俄语' AS l, 100 AS cs
) AS tmp WHERE NOT EXISTS (SELECT 1 FROM guides WHERE name = '黑龙江向导-冰雪');

INSERT INTO guides (name, verified, years_experience, rating, reviews, orders_count, price, color, type, intro, tags, places, languages, credit_score)
SELECT * FROM (SELECT
  '山西向导-古建' AS n, 1 AS v, 12 AS y, 4.8 AS r, 520 AS rv, 370 AS o, 620 AS p, '#8c3a3a' AS c,
  '人文导游' AS t, '山西古建筑宝库，平遥古城、云冈石窟、五台山、悬空寺与晋祠。' AS i,
  '古建筑,佛教,晋商' AS tg, '山西,平遥古城,云冈石窟,五台山,悬空寺,晋祠,乔家大院,王家大院' AS pl,
  '普通话,英语' AS l, 100 AS cs
) AS tmp WHERE NOT EXISTS (SELECT 1 FROM guides WHERE name = '山西向导-古建');

INSERT INTO guides (name, verified, years_experience, rating, reviews, orders_count, price, color, type, intro, tags, places, languages, credit_score)
SELECT * FROM (SELECT
  '河北向导-燕赵' AS n, 1 AS v, 10 AS y, 4.7 AS r, 410 AS rv, 290 AS o, 540 AS p, '#5c4a3a' AS c,
  '人文导游' AS t, '河北燕赵文化与皇家园林，承德避暑山庄、山海关、白洋淀与野三坡。' AS i,
  '皇家园林,长城,红色' AS tg, '河北,承德避暑山庄,山海关,老龙头,白洋淀,野三坡,白石山,清东陵' AS pl,
  '普通话,英语' AS l, 100 AS cs
) AS tmp WHERE NOT EXISTS (SELECT 1 FROM guides WHERE name = '河北向导-燕赵');
