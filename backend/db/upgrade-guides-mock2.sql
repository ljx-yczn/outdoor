-- 虚拟导游补充数据（对已有库执行一次，可重复执行不会重复录入）
-- 覆盖尚未安排导游的省份，并为热门地区增加第二位导游

USE outdoor_partner;

INSERT INTO guides (name, verified, years_experience, rating, reviews, orders_count, price, color, type, intro, tags, places, languages, credit_score)
SELECT * FROM (SELECT '草原之鹰-巴特尔' AS n, 1 AS v, 11 AS y, 4.8 AS r, 420 AS rv, 310 AS o, 720 AS p, '#5a7a4a' AS c, '自驾向导' AS t,
'土生土长的蒙古族向导，熟悉呼伦贝尔与锡林郭勒草原线路，擅长骑马体验与草原星空摄影。' AS i,
'草原,骑马,星空摄影' AS tg, '内蒙古,呼伦贝尔,呼伦贝尔草原,乌兰布统草原,辉腾锡勒草原,阿尔山国家森林公园,响沙湾,库布齐沙漠,额济纳胡杨林,昭君博物院' AS pl,
'普通话,蒙古语' AS l, 100 AS cs) AS tmp WHERE NOT EXISTS (SELECT 1 FROM guides WHERE name = '草原之鹰-巴特尔');

INSERT INTO guides (name, verified, years_experience, rating, reviews, orders_count, price, color, type, intro, tags, places, languages, credit_score)
SELECT * FROM (SELECT '北国冰雪-雪松' AS n, 1 AS v, 9 AS y, 4.7 AS r, 310 AS rv, 220 AS o, 580 AS p, '#7ea0c8' AS c, '摄影导游' AS t,
'长期带团吉林雾凇岛与长白山北坡，冬季雪景拍摄与温泉度假路线经验丰富。' AS i,
'雾凇,雪景摄影,温泉' AS tg, '吉林,长春,吉林,长白山天池,雾凇岛,净月潭,松花湖,伪满皇宫博物院,六鼎山文化旅游区,查干湖' AS pl,
'普通话,朝鲜语' AS l, 100 AS cs) AS tmp WHERE NOT EXISTS (SELECT 1 FROM guides WHERE name = '北国冰雪-雪松');

INSERT INTO guides (name, verified, years_experience, rating, reviews, orders_count, price, color, type, intro, tags, places, languages, credit_score)
SELECT * FROM (SELECT '塞上江南-沙舟' AS n, 1 AS v, 8 AS y, 4.6 AS r, 260 AS rv, 190 AS o, 520 AS p, '#c8a07e' AS c, '自驾向导' AS t,
'宁夏中卫沙坡头与沙湖线路专家，沙漠黄河交汇景观与贺兰山东麓酒庄游。' AS i,
'沙漠,黄河,自驾' AS tg, '宁夏,银川,中卫,沙坡头,镇北堡西部影城,沙湖,西夏王陵,水洞沟' AS pl,
'普通话,英语' AS l, 100 AS cs) AS tmp WHERE NOT EXISTS (SELECT 1 FROM guides WHERE name = '塞上江南-沙舟');

INSERT INTO guides (name, verified, years_experience, rating, reviews, orders_count, price, color, type, intro, tags, places, languages, credit_score)
SELECT * FROM (SELECT '津门故里-海河' AS n, 1 AS v, 7 AS y, 4.6 AS r, 340 AS rv, 250 AS o, 480 AS p, '#4a5c6b' AS c, '人文导游' AS t,
'天津本地向导，五大道万国建筑与古文化街民俗讲解生动，擅长城市漫步路线。' AS i,
'城市漫步,近代建筑,民俗' AS tg, '天津,五大道,意式风情区,天津之眼,盘山,古文化街,黄崖关长城,独乐寺,天津博物馆' AS pl,
'普通话,英语' AS l, 100 AS cs) AS tmp WHERE NOT EXISTS (SELECT 1 FROM guides WHERE name = '津门故里-海河');

INSERT INTO guides (name, verified, years_experience, rating, reviews, orders_count, price, color, type, intro, tags, places, languages, credit_score)
SELECT * FROM (SELECT '赣鄱山水-庐山' AS n, 1 AS v, 10 AS y, 4.7 AS r, 450 AS rv, 330 AS o, 560 AS p, '#4a6741' AS c, '徒步领队' AS t,
'江西全境徒步线路专家，庐山、三清山、武功山与婺源花海线路深耕多年。' AS i,
'名山徒步,花海,红色旅游' AS tg, '江西,南昌,庐山,三清山,婺源,武功山金顶,龙虎山,井冈山,滕王阁,景德镇古窑' AS pl,
'普通话,英语' AS l, 100 AS cs) AS tmp WHERE NOT EXISTS (SELECT 1 FROM guides WHERE name = '赣鄱山水-庐山');

INSERT INTO guides (name, verified, years_experience, rating, reviews, orders_count, price, color, type, intro, tags, places, languages, credit_score)
SELECT * FROM (SELECT '京城漫游-胡同' AS n, 0 AS v, 5 AS y, 4.6 AS r, 280 AS rv, 190 AS o, 420 AS p, '#8c3a3a' AS c, '人文导游' AS t,
'北京胡同文化达人，专做小众深度城市漫游，南锣鼓巷与什刹海夜游路线深受年轻人喜爱。' AS i,
'胡同文化,城市漫游,夜游' AS tg, '北京,什刹海,南锣鼓巷,雍和宫,北海公园,紫竹院公园,玉渊潭公园,北京植物园,中国国家博物馆' AS pl,
'普通话,英语' AS l, 100 AS cs) AS tmp WHERE NOT EXISTS (SELECT 1 FROM guides WHERE name = '京城漫游-胡同');

INSERT INTO guides (name, verified, years_experience, rating, reviews, orders_count, price, color, type, intro, tags, places, languages, credit_score)
SELECT * FROM (SELECT '魔都夜行-外滩' AS n, 0 AS v, 6 AS y, 4.7 AS r, 390 AS rv, 280 AS o, 550 AS p, '#3a4a5c' AS c, '摄影导游' AS t,
'上海本地摄影向导，外滩夜景与田子坊人文街拍路线成熟，熟悉各类展览与演出信息。' AS i,
'夜景摄影,人文街拍,展览' AS tg, '上海,外滩,田子坊,上海科技馆,中华艺术宫,上海野生动物园,豫园' AS pl,
'普通话,英语,粤语' AS l, 100 AS cs) AS tmp WHERE NOT EXISTS (SELECT 1 FROM guides WHERE name = '魔都夜行-外滩');

INSERT INTO guides (name, verified, years_experience, rating, reviews, orders_count, price, color, type, intro, tags, places, languages, credit_score)
SELECT * FROM (SELECT '蜀道深耕-青城' AS n, 1 AS v, 13 AS y, 4.9 AS r, 890 AS rv, 680 AS o, 780 AS p, '#4a6741' AS c, '登山向导' AS t,
'四川资深登山向导，青城山、峨眉山与四姑娘山线路带团经验丰富，注重高海拔安全。' AS i,
'高海拔,道教名山,安全带队' AS tg, '四川,成都,青城山,都江堰,峨眉山金顶,乐山大佛,阆中古城,蜀南竹海,四姑娘山长坪沟,汶川映秀' AS pl,
'普通话,藏语,英语' AS l, 100 AS cs) AS tmp WHERE NOT EXISTS (SELECT 1 FROM guides WHERE name = '蜀道深耕-青城');

INSERT INTO guides (name, verified, years_experience, rating, reviews, orders_count, price, color, type, intro, tags, places, languages, credit_score)
SELECT * FROM (SELECT '齐鲁登高-岱宗' AS n, 1 AS v, 12 AS y, 4.8 AS r, 720 AS rv, 540 AS o, 650 AS p, '#5c4a3a' AS c, '登山向导' AS t,
'泰山夜爬观日出专线领队，熟悉泰山各条登山路线与山顶观景最佳点位。' AS i,
'五岳,日出,夜爬' AS tg, '山东,泰安,泰山,泰山日出,曲阜尼山,青岛啤酒博物馆,威海刘公岛,沂蒙山,济南' AS pl,
'普通话,英语' AS l, 100 AS cs) AS tmp WHERE NOT EXISTS (SELECT 1 FROM guides WHERE name = '齐鲁登高-岱宗');

INSERT INTO guides (name, verified, years_experience, rating, reviews, orders_count, price, color, type, intro, tags, places, languages, credit_score)
SELECT * FROM (SELECT '江南水乡-乌镇' AS n, 0 AS v, 6 AS y, 4.7 AS r, 510 AS rv, 380 AS o, 520 AS p, '#4a5c6b' AS c, '人文导游' AS t,
'浙北水乡古镇线路专家，乌镇西栅与西塘夜游、南浔古镇深度游，擅长慢节奏体验。' AS i,
'水乡古镇,夜游,慢旅行' AS tg, '浙江,嘉兴,乌镇,乌镇西栅,西塘古镇,南浔古镇,杭州宋城,雷峰塔,神仙居,缙云仙都' AS pl,
'普通话,英语' AS l, 100 AS cs) AS tmp WHERE NOT EXISTS (SELECT 1 FROM guides WHERE name = '江南水乡-乌镇');
