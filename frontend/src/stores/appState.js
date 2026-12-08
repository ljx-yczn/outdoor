import { ref, reactive, computed } from 'vue'

export const currentView = ref('gear')

/* ===== 户外装备：原 7 个分类菜单合并为一个入口，分类在内容区切换 ===== */
export const GEAR_CATEGORIES = [
  {
    key: 'camping', label: '露营装备', icon: '⛺', desc: '帐篷、睡袋、防潮垫，一应俱全的露营全套装备',
    products: [
      { id: 1, name: '专业登山帐篷套装', score: '4.8', reviews: '5197', price: '1,011', originalPrice: null, color: '#4a6741', imgText: '专业帐篷套装', isAd: true },
      { id: 2, name: '户外睡袋-15°C', score: '4.8', reviews: '3537', price: '597', originalPrice: null, color: '#3a4a5c', imgText: '保暖睡袋', isAd: true },
      { id: 3, name: '自动充气防潮垫', score: '4.7', reviews: '1826', price: '268', originalPrice: '299', color: '#5c4a3a', imgText: '充气防潮垫', isAd: true },
    ],
  },
  {
    key: 'hiking', label: '徒步鞋服', icon: '🥾', desc: '防水徒步鞋、冲锋衣与速干衣，长线徒步不走弯路',
    products: [
      { id: 1, name: 'GTX防水中帮徒步鞋', score: '4.9', reviews: '4210', price: '899', originalPrice: '1,099', color: '#5c4a3a', imgText: '防水徒步鞋', isAd: true },
      { id: 2, name: '三合一防风冲锋衣', score: '4.8', reviews: '3050', price: '760', originalPrice: null, color: '#3a4a5c', imgText: '三合一冲锋衣', isAd: true },
      { id: 3, name: '轻薄速干徒步裤', score: '4.7', reviews: '1290', price: '219', originalPrice: '259', color: '#4a6741', imgText: '速干徒步裤', isAd: true },
    ],
  },
  {
    key: 'backpack', label: '背包', icon: '🎒', desc: '从 20L 日包到 70L 重装包，背负系统按线路选',
    products: [
      { id: 1, name: '轻量徒步背包60L', score: '4.9', reviews: '2488', price: '341', originalPrice: '362', color: '#5c4a3a', imgText: '轻量背包', isAd: true },
      { id: 2, name: '城市通勤冲顶包20L', score: '4.7', reviews: '1560', price: '189', originalPrice: null, color: '#3a4a5c', imgText: '冲顶包', isAd: true },
      { id: 3, name: '重装背负系统70L', score: '4.8', reviews: '980', price: '1,280', originalPrice: '1,480', color: '#4a6741', imgText: '重装背包', isAd: true },
    ],
  },
  {
    key: 'tent', label: '帐篷', icon: '🏕️', desc: '高山帐、公园帐与天幕，按季节和人数挑',
    products: [
      { id: 1, name: '双人四季高山帐', score: '4.9', reviews: '2260', price: '1,680', originalPrice: null, color: '#4a6741', imgText: '四季高山帐', isAd: true },
      { id: 2, name: '速开公园帐3-4人', score: '4.7', reviews: '3120', price: '459', originalPrice: '529', color: '#5c4a3a', imgText: '速开公园帐', isAd: true },
      { id: 3, name: '黑胶防晒天幕', score: '4.8', reviews: '1840', price: '328', originalPrice: null, color: '#3a4a5c', imgText: '防晒天幕', isAd: true },
    ],
  },
  {
    key: 'lighting', label: '户外照明', icon: '🔦', desc: '头灯、营地灯与备用电源，夜行和营地都够亮',
    products: [
      { id: 1, name: '强光充电头灯', score: '4.8', reviews: '2760', price: '168', originalPrice: '199', color: '#3a4a5c', imgText: '强光头灯', isAd: true },
      { id: 2, name: '复古营地氛围灯', score: '4.7', reviews: '1420', price: '239', originalPrice: null, color: '#5c4a3a', imgText: '营地氛围灯', isAd: true },
      { id: 3, name: '便携户外电源300W', score: '4.9', reviews: '980', price: '899', originalPrice: '1,099', color: '#4a6741', imgText: '户外电源', isAd: true },
    ],
  },
  {
    key: 'navigation', label: '导航工具', icon: '🧭', desc: '智能路线规划与安全导航，出发前先看清路况',
    products: [],
  },
  {
    key: 'cooking', label: '野炊装备', icon: '🍳', desc: '炉头、套锅与气罐，山里也能好好吃一顿',
    products: [
      { id: 1, name: '一体式防风炉头', score: '4.8', reviews: '1960', price: '268', originalPrice: '318', color: '#5c4a3a', imgText: '防风炉头', isAd: true },
      { id: 2, name: '轻量钛合金套锅', score: '4.9', reviews: '1130', price: '498', originalPrice: null, color: '#3a4a5c', imgText: '钛合金套锅', isAd: true },
      { id: 3, name: '折叠餐具四件套', score: '4.6', reviews: '870', price: '89', originalPrice: '109', color: '#4a6741', imgText: '折叠餐具', isAd: true },
    ],
  },
]

export const gearCategory = ref('camping')
export const isGearView = computed(() => currentView.value === 'gear')
export const currentGear = computed(() => GEAR_CATEGORIES.find(c => c.key === gearCategory.value))
export const gearProducts = computed(() => currentGear.value ? currentGear.value.products : [])

export function openGear() {
  currentView.value = 'gear'
}

export function selectGear(key) {
  gearCategory.value = key
  currentView.value = 'gear'
}

export const tours = ref([
  { id: 1, rank: 1, name: '川西高原3日徒步穿越', score: '4.7', count: '35043', price: '458', color: '#7ec8a0' },
  { id: 2, rank: 2, name: '秦岭太白山2日登顶', score: '4.8', count: '117', price: '1242', color: '#c8a07e' },
  { id: 3, rank: 3, name: '黄山3日2晚露营', score: '4.9', count: '89', price: '1540', color: '#7ea0c8' },
])

export const flights = ref([
  { id: 1, rank: 1, from: '登山鞋', to: '防水款', tag: '户外精选', date: '秋冬款', price: '460', discount: '8折', color: '#c87e7e' },
  { id: 2, rank: 2, from: '冲锋衣', to: '三合一', tag: '户外精选', date: '防风防水', price: '480', discount: '7.5折', color: '#7ec8c8' },
  { id: 3, rank: 3, from: '登山杖', to: '碳纤维', tag: '户外精选', date: '超轻款', price: '480', discount: '8.5折', color: '#c8c87e' },
])

export const guideHotels = ref([
  { id: 1, name: '专业登山鞋...', price: '918.0', color: '#4a5568' },
  { id: 2, name: '防风冲锋衣', price: '798.0', color: '#5a6578' },
  { id: 3, name: '露营帐篷套装', price: '686.0', color: '#6a7588' },
])

export const routes = ref([
  {
    id: 1,
    name: '黄山环线',
    distance: '12.5km',
    duration: '6小时',
    elevation: '800m',
    score: '4.9',
    reviews: '2847',
    difficulty: 2,
    difficultyText: '中级',
    color: '#4a6741',
    region: 'near',
    tags: ['徒步', '云海', '经典'],
    favorite: true
  },
  {
    id: 2,
    name: '西湖环湖',
    distance: '8.2km',
    duration: '3小时',
    elevation: '120m',
    score: '4.8',
    reviews: '5123',
    difficulty: 1,
    difficultyText: '初级',
    color: '#5c4a3a',
    region: 'near',
    tags: ['休闲', '亲子', '城市'],
    favorite: false
  },
  {
    id: 3,
    name: '太白山穿越',
    distance: '25.6km',
    duration: '2天',
    elevation: '2200m',
    score: '4.9',
    reviews: '892',
    difficulty: 3,
    difficultyText: '高级',
    color: '#3a4a5c',
    region: 'nation',
    tags: ['穿越', '露营', '硬核'],
    favorite: false
  },
  {
    id: 4,
    name: '贡嘎西南坡',
    distance: '32km',
    duration: '3天',
    elevation: '3200m',
    score: '4.9',
    reviews: '654',
    difficulty: 3,
    difficultyText: '高级',
    color: '#6b4a5c',
    region: 'nation',
    tags: ['雪山', '摄影', '多日'],
    favorite: false
  },
  {
    id: 5,
    name: '莫干山竹海小环',
    distance: '9.8km',
    duration: '4小时',
    elevation: '450m',
    score: '4.7',
    reviews: '1806',
    difficulty: 1,
    difficultyText: '初级',
    color: '#5a7a4a',
    region: 'near',
    tags: ['竹海', '避暑', '轻徒步'],
    favorite: false
  },
  {
    id: 6,
    name: '武功山反穿',
    distance: '18.3km',
    duration: '1天',
    elevation: '1500m',
    score: '4.8',
    reviews: '3321',
    difficulty: 2,
    difficultyText: '中级',
    color: '#4a5c6b',
    region: 'nation',
    tags: ['草甸', '日出', '露营'],
    favorite: true
  },
])

export const routeTabs = [
  { key: 'near', label: '周边' },
  { key: 'nation', label: '全国' },
  { key: 'fav', label: '收藏' },
]
export const activeRouteTab = ref('near')
export const filteredRoutes = computed(() => {
  if (activeRouteTab.value === 'near') return routes.value.filter(r => r.region === 'near')
  if (activeRouteTab.value === 'nation') return routes.value.filter(r => r.region === 'nation')
  return routes.value.filter(r => r.favorite)
})

/* ===== 导航工具界面状态 ===== */
export const navMode = ref('safe')
export const navForm = reactive({
  start: '当前位置',
  destination: '',
  routeType: '徒步路线',
  difficulty: '不限',
  duration: '不限',
})

export const plannedRoute = ref(null)
export function swapPoints() {
  ;[navForm.start, navForm.destination] = [navForm.destination, navForm.start]
}
export function startNavigation() {
  const dest = navForm.destination.trim()
  if (!dest) return
  const seed = dest.length + navForm.routeType.length
  const km = (5 + (seed % 20) + (navForm.duration === '多日穿越' ? 20 : 0))
  const hours = Math.max(1, Math.round(km / (navMode.value === 'fast' ? 5.5 : 4)))
  const typeClimb = navForm.routeType === '骑行路线' ? 0.3 : navForm.routeType === '自驾路线' ? 0.5 : 1
  const climb = Math.round(km * 45 * typeClimb)
  plannedRoute.value = {
    distance: km.toFixed(1) + 'km',
    duration: hours >= 24 ? Math.round(hours / 24 * 10) / 10 + '天' : hours + '小时',
    climb: climb + 'm',
    calories: Math.round(km * 55),
    level: climb > 1000 ? '高级' : climb > 400 ? '中级' : '初级',
    waypoints: [navForm.start || '当前位置', '观景台', '补给点', dest],
  }
}

export const mapLayers = [
  { key: 'standard', label: '标准' },
  { key: 'satellite', label: '卫星' },
  { key: 'terrain', label: '地形' },
]
export const mapLayer = ref('standard')
export const mapZoom = ref(12)
export const scaleText = computed(() => {
  const meters = Math.round(2000 / Math.pow(2, mapZoom.value - 10))
  return meters >= 1000 ? (meters / 1000) + 'km' : meters + 'm'
})
export const mockCoord = computed(() => {
  const offset = (18 - mapZoom.value) * 0.002
  return `${(102.9 + offset).toFixed(4)}°E, ${(30.6 + offset).toFixed(4)}°N`
})
export const mockAltitude = computed(() => 1800 + (18 - mapZoom.value) * 120)

export const mapControls = [
  { key: 'mark', icon: '📍', label: '标记' },
  { key: 'measure', icon: '📏', label: '测距' },
  { key: 'reset', icon: '🔄', label: '重置' },
  { key: 'offline', icon: '💾', label: '离线' },
]
export const activeMapTool = ref('')
export function toggleMapTool(key) {
  if (key === 'reset') {
    mapZoom.value = 12
    mapLayer.value = 'standard'
    activeMapTool.value = ''
    plannedRoute.value = null
    return
  }
  activeMapTool.value = activeMapTool.value === key ? '' : key
}

export function goRoute(route) {
  navForm.destination = route.name
  navForm.routeType = '徒步路线'
  plannedRoute.value = null
  startNavigation()
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

export function useTool(tool) {
  if (tool.name === '智能导航') {
    selectGear('navigation')
  }
  activeMapTool.value = ''
  tool.disabled = false
}

/* ===== 景点/目的地（来自数据库，后端不可用时用本地兜底） ===== */
export const attractions = ref([])
const DEFAULT_HOT_PLACES = ['川西', '黄山', '武功山', '贡嘎', '雨崩', '莫干山']
const DEFAULT_PLACES = ['川西', '黄山', '武功山', '贡嘎', '雨崩', '莫干山', '秦岭', '四姑娘山']
const customPlaces = ref([])

/* 省级行政区（用于把「四川阿坝」等 region 归并为省份） */
export const PROVINCES = [
  '北京', '天津', '上海', '重庆', '河北', '山西', '内蒙古', '辽宁', '吉林', '黑龙江',
  '江苏', '浙江', '安徽', '福建', '江西', '山东', '河南', '湖北', '湖南', '广东',
  '广西', '海南', '四川', '贵州', '云南', '西藏', '陕西', '甘肃', '青海', '宁夏', '新疆',
]

export function provinceOf(region) {
  if (!region) return '其他'
  return PROVINCES.find(p => region.startsWith(p)) || '其他'
}

/** 景点按省份分组，供下拉 optgroup 使用；无数据库数据时用本地兜底单组 */
export const placeGroups = computed(() => {
  const source = attractions.value.length
    ? attractions.value.map(a => ({ name: a.name, province: provinceOf(a.region) }))
    : DEFAULT_PLACES.map(name => ({ name, province: provinceOf('') }))
  for (const name of customPlaces.value) {
    if (!source.some(s => s.name === name)) source.push({ name, province: '其他' })
  }
  const map = new Map()
  for (const { name, province } of source) {
    if (!map.has(province)) map.set(province, [])
    map.get(province).push(name)
  }
  return [...map.entries()]
    .sort((a, b) => a[0] === '其他' ? 1 : b[0] === '其他' ? -1 : a[0].localeCompare(b[0], 'zh'))
    .map(([label, places]) => ({ label, places }))
})

export const hotPlaces = computed(() =>
  attractions.value.length ? attractions.value.slice(0, 6).map(a => a.name) : DEFAULT_HOT_PLACES)
export const allPlaces = computed(() => [...new Set([
  ...(attractions.value.length ? attractions.value.map(a => a.name) : DEFAULT_PLACES),
  ...customPlaces.value,
])])
export const partnerPlaces = computed(() => allPlaces.value)

/** 搜索联想：按景点名/省份/地区匹配，最多返回 8 条 */
export function suggestAttractions(q) {
  const kw = (q || '').trim()
  if (!kw || !attractions.value.length) return []
  return attractions.value
    .filter(a =>
      a.name.includes(kw) ||
      (a.region || '').includes(kw) ||
      PROVINCES.some(p => (p.includes(kw) || kw.includes(p)) && provinceOf(a.region) === p)
    )
    .slice(0, 8)
}

/** 搜索词命中省份时，只返回该省下的景点名；否则返回全部景点 */
export function placesForQuery(q) {
  if (!q) return allPlaces.value.slice()
  const hitProvinces = PROVINCES.filter(p => p.includes(q) || q.includes(p))
  if (hitProvinces.length === 0) return allPlaces.value.slice()
  if (!attractions.value.length) {
    // 本地兜底模式：按已知地点归属做近似匹配（川西/贡嘎/四姑娘山属四川等）
    const FALLBACK_REGION = {
      四川: ['川西', '贡嘎', '四姑娘山'], 安徽: ['黄山'], 江西: ['武功山'],
      云南: ['雨崩'], 浙江: ['莫干山'], 陕西: ['秦岭'],
    }
    return [...new Set(hitProvinces.flatMap(p => FALLBACK_REGION[p] || []))]
  }
  return [...new Set(attractions.value
    .filter(a => hitProvinces.includes(provinceOf(a.region)))
    .map(a => a.name))]
}

/* ===== 寻找导游界面状态 ===== */
export const placeQuery = ref('')
export const searchedPlace = ref('')
export const guideTypes = ['登山向导', '徒步领队', '摄影导游', '亲子导游', '自驾向导']
export const filterPlace = ref('')
export const filterType = ref('')
export const filterLang = ref('')
export const sortBy = ref('recommend')
export const SORT_OPTIONS = [
  { value: 'recommend', label: '推荐排序' },
  { value: 'rating', label: '评分最高' },
  { value: 'orders', label: '服务单量最多' },
  { value: 'priceAsc', label: '价格从低到高' },
  { value: 'priceDesc', label: '价格从高到低' },
]
export const guidePage = ref(1)
export const GUIDE_PAGE_SIZE = 8

export function searchGuides() {
  // 搜索框只做文本匹配；服务地点下拉保持「全部」，不因搜索被自动改写
  searchedPlace.value = placeQuery.value.trim()
  filterPlace.value = ''
}

export function selectPlace(p) {
  placeQuery.value = p
  searchGuides()
  guidePage.value = 1
}

export function resetFilters() {
  placeQuery.value = ''
  searchedPlace.value = ''
  filterPlace.value = ''
  filterType.value = ''
  filterLang.value = ''
  sortBy.value = 'recommend'
  guidePage.value = 1
}

export const guides = ref([
  {
    id: 1, name: '扎西顿珠', verified: true, years: 12, rating: '4.9', reviews: '1286', orders: 860,
    price: 680, color: '#4a6741', type: '登山向导',
    intro: '土生土长的康巴汉子，熟悉川西高原每条沟谷，高海拔经验丰富，常年带队贡嘎、四姑娘山。',
    tags: ['高海拔专家', '急救认证', '露营达人'],
    places: ['川西', '贡嘎', '四姑娘山'],
    languages: ['普通话', '藏语', '英语'],
  },
  {
    id: 2, name: '陈晓峰', verified: true, years: 8, rating: '4.8', reviews: '942', orders: 610,
    price: 520, color: '#5c4a3a', type: '徒步领队',
    intro: '专注黄山及周边徒步线路，路线规划细致，擅长带新手完成第一次户外徒步。',
    tags: ['新手友好', '路线规划', '摄影跟拍'],
    places: ['黄山', '莫干山'],
    languages: ['普通话', '英语'],
  },
  {
    id: 3, name: '李梅', verified: true, years: 6, rating: '4.9', reviews: '1103', orders: 720,
    price: 480, color: '#3a4a5c', type: '亲子导游',
    intro: '前小学教师转型户外教育，亲子活动设计经验丰富，注重安全与自然科普。',
    tags: ['亲子友好', '自然科普', '细致耐心'],
    places: ['莫干山', '黄山'],
    languages: ['普通话', '粤语'],
  },
  {
    id: 4, name: '阿旺', verified: false, years: 10, rating: '4.7', reviews: '538', orders: 340,
    price: 880, color: '#6b4a5c', type: '摄影导游',
    intro: '户外摄影师兼向导，知道每个机位的最佳到达时间，梅里雨崩线路深耕多年。',
    tags: ['摄影指导', '星空拍摄', '日出机位'],
    places: ['雨崩', '川西'],
    languages: ['普通话', '藏语'],
  },
  {
    id: 5, name: '王铁军', verified: true, years: 15, rating: '4.8', reviews: '1675', orders: 980,
    price: 750, color: '#5a7a4a', type: '自驾向导',
    intro: '川藏线老司机，车队保障经验丰富，越野救援持证，自带对讲机与拖车绳。',
    tags: ['车队保障', '越野救援', '改装经验'],
    places: ['川西', '贡嘎', '秦岭'],
    languages: ['普通话'],
  },
  {
    id: 6, name: '小鹿', verified: false, years: 4, rating: '4.6', reviews: '289', orders: 160,
    price: 380, color: '#4a5c6b', type: '徒步领队',
    intro: '年轻活力型领队，武功山反穿线路走过30余次，擅长轻装快线与帐篷露营教学。',
    tags: ['性价比高', '露营教学', '氛围担当'],
    places: ['武功山'],
    languages: ['普通话', '英语'],
  },
])

export const filteredGuides = computed(() => {
  let list = guides.value.slice()
  if (searchedPlace.value && !filterPlace.value) {
    const q = searchedPlace.value
    // 搜索地区时，该地区下的所有景点都算命中
    const isRegion = PROVINCES.some(p => p.includes(q) || q.includes(p))
    const regionPlaces = isRegion ? placesForQuery(q) : []
    list = list.filter(g =>
      g.places.some(p =>
        p.includes(q) || q.includes(p) ||
        (isRegion && regionPlaces.includes(p))) ||
      g.intro.includes(q) || g.tags.some(t => t.includes(q))
    )
  }
  if (filterPlace.value) list = list.filter(g => g.places.includes(filterPlace.value))
  if (filterType.value) list = list.filter(g => g.type === filterType.value)
  if (filterLang.value) list = list.filter(g => g.languages.includes(filterLang.value))

  // 排序：推荐 = 评分×0.6 + 单量归一化×0.4，兼顾口碑与经验
  const maxOrders = Math.max(1, ...list.map(g => Number(g.orders) || 0))
  const score = g => (Number(g.rating) || 0) * 0.6 + ((Number(g.orders) || 0) / maxOrders) * 2 * 0.4
  switch (sortBy.value) {
    case 'rating': list.sort((a, b) => Number(b.rating) - Number(a.rating) || Number(b.orders) - Number(a.orders)); break
    case 'orders': list.sort((a, b) => Number(b.orders) - Number(a.orders)); break
    case 'priceAsc': list.sort((a, b) => Number(a.price) - Number(b.price)); break
    case 'priceDesc': list.sort((a, b) => Number(b.price) - Number(a.price)); break
    default: list.sort((a, b) => score(b) - score(a) || Number(b.orders) - Number(a.orders))
  }
  return list
})

/** 当前页的导游（分页切片） */
export const pagedGuides = computed(() => {
  const start = (guidePage.value - 1) * GUIDE_PAGE_SIZE
  return filteredGuides.value.slice(start, start + GUIDE_PAGE_SIZE)
})

export const guideTotalPages = computed(() => Math.max(1, Math.ceil(filteredGuides.value.length / GUIDE_PAGE_SIZE)))

/** 翻页（钳制到合法范围） */
export function goGuidePage(p) {
  guidePage.value = Math.min(Math.max(1, p), guideTotalPages.value)
  jumpPage.value = guidePage.value
}

/** 页码跳转输入框的双向绑定值 */
export const jumpPage = ref(1)

/** 跳转到用户输入的页码 */
export function jumpToPage() {
  const total = guideTotalPages.value
  const target = Number(jumpPage.value)
  if (!target || target < 1) {
    jumpPage.value = 1
    guidePage.value = 1
    return
  }
  if (target > total) {
    jumpPage.value = total
    guidePage.value = total
    return
  }
  guidePage.value = target
  jumpPage.value = target
}

/* ===== 导游服务发布 ===== */
export const publishOpen = ref(false)
export const publishError = ref('')
export const publishSuccess = ref('')
export const PUBLISH_COLORS = ['#4a6741', '#5c4a3a', '#3a4a5c', '#6b4a5c', '#5a7a4a', '#4a5c6b']
export const PUBLISH_LANGS = ['普通话', '英语', '粤语', '藏语']
export const publishForm = reactive({
  name: '',
  type: '登山向导',
  years: 1,
  price: 500,
  places: [],
  customPlace: '',
  langs: ['普通话'],
  tags: '',
  intro: '',
  color: '#4a6741',
})

export function openPublish() {
  publishError.value = ''
  Object.assign(publishForm, {
    name: '', type: '登山向导', years: 1, price: 500,
    places: [], customPlace: '', langs: ['普通话'], tags: '', intro: '',
    color: '#4a6741',
  })
  publishOpen.value = true
}

export function closePublish() {
  publishOpen.value = false
  publishError.value = ''
}

export function dismissPublishSuccess() {
  publishSuccess.value = ''
}

export function togglePublishPlace(p) {
  const i = publishForm.places.indexOf(p)
  if (i === -1) publishForm.places.push(p)
  else publishForm.places.splice(i, 1)
}

export function togglePublishLang(l) {
  const i = publishForm.langs.indexOf(l)
  if (i === -1) publishForm.langs.push(l)
  else publishForm.langs.splice(i, 1)
}

export async function submitPublish() {
  publishError.value = ''

  const places = publishForm.places.slice()
  const custom = publishForm.customPlace.trim().replace(/[,，]/g, '')
  if (custom && !places.includes(custom)) places.push(custom)

  const name = publishForm.name.trim()
  const intro = publishForm.intro.trim()
  const years = Number(publishForm.years)
  const price = Number(publishForm.price)

  if (!name) { publishError.value = '请填写导游姓名'; return }
  if (places.length === 0) { publishError.value = '请至少选择一个服务地点'; return }
  if (publishForm.langs.length === 0) { publishError.value = '请至少选择一种服务语言'; return }
  if (!Number.isInteger(years) || years < 0 || years > 50) { publishError.value = '从业年限请填写 0-50 的整数'; return }
  if (!Number.isInteger(price) || price < 1 || price > 99999) { publishError.value = '服务价格请填写 1-99999 的整数'; return }
  if (!intro) { publishError.value = '请填写服务简介'; return }

  const payload = {
    name, type: publishForm.type, years, price, places,
    languages: publishForm.langs.slice(),
    intro,
    tags: publishForm.tags.split(/[,，]/).map(s => s.trim()).filter(Boolean),
    color: publishForm.color,
  }

  const finish = (guide, offline) => {
    // 无论是后端返回还是本地降级，都插到首位保证立刻可见
    guides.value.unshift(guide)
    upsertPartnerOrder({
      id: 'guide-publish-' + guide.id,
      orderNo: 'GP' + String(guide.id).slice(-8),
      kind: 'guide-publish',
      guideId: guide.id,
      guide: name,
      color: guide.color || publishForm.color,
      place: places.join('、'),
      date: '',
      days: 0,
      people: 0,
      contact: '我',
      phone: '',
      total: price,
      status: 'PUBLISHED',
      rating: 0,
      review: '',
    })
    for (const p of places) {
      if (!allPlaces.value.includes(p)) customPlaces.value.push(p)
    }
    resetFilters()
    publishOpen.value = false
    publishSuccess.value = offline
      ? `「${name}」已发布到本地演示数据（后端未启动，刷新后会消失），并同步到「我的订单」`
      : `「${name}」发布成功，已出现在导游列表首位，并同步到「我的订单」`
  }

  try {
    const res = await fetch('/api/guides', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
    if (res.ok) {
      finish(await res.json(), false)
      return
    }
    const text = (await res.text()) || ''
    let message = text
    try {
      const parsed = JSON.parse(text)
      if (parsed.message) message = parsed.message
      else if (parsed.error) message = parsed.error
    } catch { /* 纯文本错误，直接使用 */ }
    publishError.value = message || '发布失败，请稍后重试'
    return
  } catch {
    /* 后端不可用，降级为本地演示数据 */
  }

  const localGuide = {
    ...payload,
    id: 'local-' + Date.now(),
    verified: false,
    rating: '0.0',
    reviews: 0,
    orders: 0,
    creditScore: 100,
  }
  finish(localGuide, true)
}

/* 预约弹窗与订单 */
export const bookingGuide = ref(null)
export const orderSuccess = ref(null)
export const orderError = ref('')
export const myOrders = ref([])
export const today = new Date().toISOString().slice(0, 10)

/* ===== 订单流程：电话咨询 → 付费 → 线下见面(开始) → 订单结束 ===== */
export const ORDER_FLOW = [
  { key: 'CONTACTING', label: '电话咨询' },
  { key: 'PAID', label: '付费' },
  { key: 'STARTED', label: '见面开始' },
  { key: 'FINISHED', label: '订单结束' },
]
export const FLOW_STATUSES = ['CONTACTING', 'PAID', 'STARTED', 'FINISHED']
export const ORDER_STATUS_TEXT = {
  CONTACTING: '电话咨询中',
  PAID: '已付费·待见面',
  STARTED: '进行中·已见面',
  FINISHED: '已完成',
  CANCELLED_GUEST: '游客失约',
  CANCELLED_GUIDE: '导游失约',
  JOINED: '已加入·待出发',
  PUBLISHED: '已发布·待认证',
}
export const cancelOrderTarget = ref(null)

/* ===== 我的订单页：状态筛选 ===== */
/* 需要用户处理的状态：已完成、已关闭不再计入红点提醒 */
export const PENDING_STATUSES = ['CONTACTING', 'PAID', 'STARTED', 'JOINED', 'PUBLISHED']
export const CLOSED_STATUSES = ['CANCELLED_GUEST', 'CANCELLED_GUIDE']
export const pendingOrders = computed(() => myOrders.value.filter(o => PENDING_STATUSES.includes(o.status || 'CONTACTING')))
/* 伙伴/发布订单只是记录，不计入待处理红点 */
export const pendingOrderCount = computed(() =>
  pendingOrders.value.filter(o => o.kind !== 'partner' && o.kind !== 'guide-publish').length)

export const orderFilter = ref('all')
export const ORDER_TABS = computed(() => {
  const orders = myOrders.value
  const finished = orders.filter(o => o.status === 'FINISHED').length
  const closed = orders.filter(o => CLOSED_STATUSES.includes(o.status)).length
  return [
    { key: 'all', label: '全部订单', count: orders.length },
    { key: 'active', label: '进行中', count: pendingOrders.value.length },
    { key: 'finished', label: '已完成', count: finished },
    { key: 'closed', label: '已关闭', count: closed },
  ]
})
export const filteredOrders = computed(() => {
  const orders = myOrders.value
  if (orderFilter.value === 'active') return pendingOrders.value
  if (orderFilter.value === 'finished') return orders.filter(o => o.status === 'FINISHED')
  if (orderFilter.value === 'closed') return orders.filter(o => CLOSED_STATUSES.includes(o.status))
  return orders
})

export function goToOrders() {
  orderSuccess.value = null
  orderFilter.value = 'all'
  currentView.value = 'orders'
  fetchOrders()
}

/* ===== 订单结束评星 ===== */
export const ratingOrderTarget = ref(null)
export const ratingValue = ref(0)
export const ratingHover = ref(0)
export const ratingReview = ref('')
export const RATING_TEXTS = ['', '很不满意', '不太满意', '一般', '满意', '非常满意']

export const ratingText = computed(() => RATING_TEXTS[ratingHover.value || ratingValue.value] || '点击星星评分')

export function openRating(o) {
  ratingOrderTarget.value = o
  ratingValue.value = 0
  ratingHover.value = 0
  ratingReview.value = ''
}

export function closeRating() {
  ratingOrderTarget.value = null
}

export async function submitRating(skip) {
  const o = ratingOrderTarget.value
  if (!o) return
  const stars = skip ? 0 : ratingValue.value
  if (!skip && stars === 0) return
  const body = { rating: stars, review: stars > 0 ? ratingReview.value.trim() : '' }
  closeRating()
  // 已完成订单走补评接口，进行中订单走结束+评星接口
  const action = o.status === 'FINISHED' ? 'rate' : 'finish'
  await postOrderAction(o, action, body)
}

export function statusLabel(s) {
  return ORDER_STATUS_TEXT[s] || '电话咨询中'
}

export function statusClass(s) {
  return 'st-' + (s || 'CONTACTING').toLowerCase()
}

export function isFlowStatus(s) {
  return FLOW_STATUSES.includes(s || 'CONTACTING')
}

export function isStepDone(status, stepKey) {
  const cur = FLOW_STATUSES.indexOf(status || 'CONTACTING')
  return cur > FLOW_STATUSES.indexOf(stepKey)
}

export function orderActions(o) {
  switch (o.status || 'CONTACTING') {
    case 'CONTACTING':
      return [
        { key: 'pay', label: '完成咨询·付费', primary: true },
        { key: 'cancel', label: '取消预约', danger: true },
      ]
    case 'PAID':
      return [
        { key: 'start', label: '线下见面·订单开始', primary: true },
        { key: 'cancel', label: '取消预约', danger: true },
      ]
    case 'STARTED':
      return [{ key: 'finish', label: '订单结束·去评价', primary: true }]
    case 'FINISHED':
      return o.rating > 0 ? [] : [{ key: 'rate', label: '去评价', primary: true }]
    case 'JOINED':
      return [{ key: 'quit', label: '退出队伍', danger: true }]
    case 'PUBLISHED':
      return [{ key: 'unpublish', label: '下架服务', danger: true }]
    default:
      return []
  }
}

/** 退出队伍：移除订单并回退伙伴招募的报名人数 */
export function quitPartnerOrder(o) {
  const i = myOrders.value.findIndex(x => x.orderNo === o.orderNo)
  if (i > -1) myOrders.value.splice(i, 1)
  const post = partners.value.find(p => p.id === o.partnerId)
  if (post) {
    post.joined = Math.max(0, post.joined - 1)
    post.joinedByMe = false
  }
  partnerSuccess.value = `已退出「${o.guide}」，订单同步移除`
}

/** 下架导游服务：移除订单与导游条目 */
export function unpublishGuideOrder(o) {
  const i = myOrders.value.findIndex(x => x.orderNo === o.orderNo)
  if (i > -1) myOrders.value.splice(i, 1)
  const gi = guides.value.findIndex(g => String(g.id) === String(o.guideId))
  if (gi > -1) guides.value.splice(gi, 1)
  publishSuccess.value = `已下架「${o.guide}」，订单同步移除`
}

export async function handleOrderAction(o, act) {
  if (act.key === 'quit') {
    quitPartnerOrder(o)
    return
  }
  if (act.key === 'unpublish') {
    unpublishGuideOrder(o)
    return
  }
  if (act.key === 'cancel') {
    cancelOrderTarget.value = o
    return
  }
  if (act.key === 'finish' || act.key === 'rate') {
    openRating(o)
    return
  }
  await postOrderAction(o, act.key)
}

export async function confirmCancel(by) {
  const o = cancelOrderTarget.value
  cancelOrderTarget.value = null
  if (o) await postOrderAction(o, 'cancel', { by })
}

export async function postOrderAction(o, action, body) {
  // 本地降级订单（无数字 id）：纯前端模拟流转
  if (typeof o.id !== 'number') {
    applyLocalTransition(o, action, body || {})
    return
  }
  try {
    const res = await fetch(`/api/orders/${o.id}/${action}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body || {}),
    })
    if (res.ok) {
      const updated = await res.json()
      const i = myOrders.value.findIndex(x => x.id === o.id)
      if (i > -1) myOrders.value.splice(i, 1, updated)
    }
  } catch {
    /* 后端不可用，忽略 */
  }
}

/** 本地模拟订单的状态流转、违约结算与评星 */
export function applyLocalTransition(o, action, body) {
  if (action === 'pay') {
    o.status = 'PAID'
    o.paidAmount = o.total
  } else if (action === 'start') {
    o.status = 'STARTED'
  } else if (action === 'finish' || action === 'rate') {
    o.status = 'FINISHED'
    if (body.rating > 0) {
      o.rating = body.rating
      o.review = body.review || ''
    }
  } else if (action === 'cancel') {
    if (body.by === 'guide') {
      o.status = 'CANCELLED_GUIDE'
      o.refundAmount = o.paidAmount || 0
      o.compensation = Math.round(o.total * 0.2)
      o.creditChange = -10
    } else {
      o.status = 'CANCELLED_GUEST'
      o.refundAmount = Math.round((o.paidAmount || 0) * 0.7)
      o.compensation = 0
      o.creditChange = 0
    }
  }
}

export const orderForm = reactive({
  place: '',
  date: '',
  days: 1,
  people: 1,
  contact: '',
  phone: '',
  note: '',
})

export const orderTotal = computed(() => bookingGuide.value ? bookingGuide.value.price * orderForm.days : 0)
export const extraFee = computed(() => {
  if (!bookingGuide.value) return 0
  return Math.round(bookingGuide.value.price * 0.1) * (orderForm.people - 1) * orderForm.days
})
export const orderGrandTotal = computed(() => orderTotal.value + extraFee.value)

export function openBooking(guide) {
  bookingGuide.value = guide
  orderError.value = ''
  Object.assign(orderForm, {
    place: guide.places[0],
    date: '',
    days: 1,
    people: 1,
    contact: '',
    phone: '',
    note: '',
  })
}

export function closeBooking() {
  bookingGuide.value = null
  orderError.value = ''
}

export async function submitOrder() {
  if (!orderForm.date) { orderError.value = '请选择出发日期'; return }
  if (!orderForm.contact.trim()) { orderError.value = '请填写联系人姓名'; return }
  if (!/^1\d{10}$/.test(orderForm.phone)) { orderError.value = '请填写正确的11位手机号'; return }

  const payload = {
    guideId: bookingGuide.value.id,
    place: orderForm.place,
    date: orderForm.date,
    days: orderForm.days,
    people: orderForm.people,
    contact: orderForm.contact.trim(),
    phone: orderForm.phone,
    note: orderForm.note,
  }

  try {
    const res = await fetch('/api/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
    if (res.ok) {
      const saved = await res.json()
      myOrders.value.unshift(saved)
      orderSuccess.value = saved
      bookingGuide.value = null
      return
    }
    orderError.value = (await res.text()) || '提交失败，请稍后重试'
    return
  } catch {
    /* 后端不可用，降级为本地订单 */
  }

  const order = {
    guide: bookingGuide.value.name,
    color: bookingGuide.value.color,
    place: orderForm.place,
    date: orderForm.date,
    days: orderForm.days,
    people: orderForm.people,
    contact: orderForm.contact,
    phone: orderForm.phone,
    total: orderGrandTotal.value,
    no: 'OP' + Date.now().toString().slice(-8),
    status: 'CONTACTING',
    paidAmount: 0,
    refundAmount: 0,
    compensation: 0,
    creditChange: 0,
    rating: 0,
    review: '',
  }
  myOrders.value.unshift(order)
  orderSuccess.value = order
  bookingGuide.value = null
}

export function maskPhone(phone) {
  return phone.replace(/^(\d{3})\d{4}(\d{4})$/, '$1****$2')
}

/* ===== 后端 API 对接（后端不可用时自动降级为本地演示数据） ===== */
export async function fetchAttractions() {
  try {
    const res = await fetch('/api/attractions')
    if (!res.ok) return
    const data = await res.json()
    if (Array.isArray(data) && data.length > 0) {
      attractions.value = data
    }
  } catch {
    /* 后端未启动，继续使用本地兜底地点 */
  }
}

export async function fetchGuides() {
  try {
    const res = await fetch('/api/guides')
    if (!res.ok) return
    const data = await res.json()
    if (Array.isArray(data) && data.length > 0) {
      guides.value = data
    }
  } catch {
    /* 后端未启动，继续使用本地数据 */
  }
}

export async function fetchOrders() {
  try {
    const res = await fetch('/api/orders')
    if (!res.ok) return
    const data = await res.json()
    if (Array.isArray(data)) {
      // 保留本地伙伴订单（无数字 id），避免被后端数据整体覆盖
      const locals = myOrders.value.filter(o => typeof o.id !== 'number')
      myOrders.value = [...locals, ...data]
    }
  } catch {
    /* 后端未启动 */
  }
}

export const tools = ref([
  { id: 1, icon: '🧭', name: '智能导航', description: 'AI智能路线规划' },
  { id: 2, icon: '🗺️', name: '离线地图', description: '无网络也能导航' },
  { id: 3, icon: '📏', name: '距离测量', description: '精准测量距离' },
  { id: 4, icon: '⛰️', name: '海拔查询', description: '实时海拔数据' },
  { id: 5, icon: '🌤️', name: '天气查询', description: '户外天气预报' },
  { id: 6, icon: '⌚', name: '轨迹记录', description: '记录你的足迹' },
  { id: 7, icon: '💧', name: '水源标记', description: '共享补水点位' },
  { id: 8, icon: '🏕️', name: '营地推荐', description: '附近营地一键查' },
  { id: 9, icon: '🆘', name: '紧急求助', description: '一键SOS求助', disabled: true },
])

/* ===== 伙伴市场：组队招募（前端演示数据，暂不接后端） ===== */
export const PARTNER_TYPES = ['徒步', '登山', '露营', '骑行', '自驾', '摄影']
export const PARTNER_LEVELS = ['休闲', '进阶', '挑战']

export const partners = ref([
  {
    id: 1, title: '元旦贡嘎西南坡 5 日徒步，差 2 人', type: '登山', place: '贡嘎',
    date: '2027-01-01', days: 5, people: 6, joined: 4, level: '挑战',
    owner: '阿凯', color: '#4a6741',
    intro: '已有 4 人成行，计划轻装穿越，需要有过 4000m+ 徒步经验的伙伴，公共装备均摊。',
    tags: ['高海拔', '轻装穿越', '需经验'],
  },
  {
    id: 2, title: '周末武功山反穿 + 星空露营', type: '徒步', place: '武功山',
    date: '2026-12-12', days: 2, people: 8, joined: 3, level: '休闲',
    owner: '小鹿', color: '#4a5c6b',
    intro: '新手友好！周六早高铁集合，走反穿线路，晚上金顶扎营看星空，有多余帐篷可借。',
    tags: ['新手友好', '星空', '可借装备'],
  },
  {
    id: 3, title: '莫干山亲子自然观察 1 日营', type: '露营', place: '莫干山',
    date: '2026-12-19', days: 1, people: 10, joined: 6, level: '休闲',
    owner: '李梅', color: '#6b4a5c',
    intro: '带娃认识山野植物和昆虫，全程 3km 平缓步道，欢迎 5-12 岁小朋友家庭加入。',
    tags: ['亲子', '自然科普', '单日往返'],
  },
  {
    id: 4, title: '川西环线自驾摄影，寻拼车搭子', type: '自驾', place: '川西',
    date: '2026-12-26', days: 7, people: 4, joined: 2, level: '进阶',
    owner: '王铁军', color: '#5a7a4a',
    intro: '硬派越野车已就位，走丹巴-塔公-新都桥小环线，分摊油费过路费，摄影器材自备。',
    tags: ['拼车', '摄影', '费用AA'],
  },
  {
    id: 5, title: '黄山后山未开发步道探路', type: '徒步', place: '黄山',
    date: '2027-01-09', days: 3, people: 5, joined: 5, level: '挑战',
    owner: '陈晓峰', color: '#5c4a3a',
    intro: '线路已踩点，名额已满，可关注我下次发布的活动。',
    tags: ['探路', '已满员'],
  },
  {
    id: 6, title: '秦岭太白山冬训，寻同行走出雪线', type: '登山', place: '秦岭',
    date: '2027-01-16', days: 4, people: 6, joined: 1, level: '挑战',
    owner: '扎西', color: '#3a4a5c',
    intro: '冬季雪山训练，需自备冰爪、雪套，出发前统一检查装备，建议有雪山经验。',
    tags: ['雪山', '冬训', '装备自检'],
  },
])

export const partnerQuery = ref('')
export const partnerFilterType = ref('')
export const partnerFilterPlace = ref('')
export const partnerOnlyOpen = ref(false)
export const partnerSuccess = ref('')

export const filteredPartners = computed(() => {
  const q = partnerQuery.value.trim()
  // 搜「四川」等地区时，展开该省景点参与匹配
  const isRegion = q ? PROVINCES.some(p => p.includes(q) || q.includes(p)) : false
  const regionPlaces = isRegion ? placesForQuery(q) : []
  let list = partners.value.filter(p => {
    const placeHit = p.place.includes(q) || regionPlaces.includes(p.place)
    if (q && ![p.title, p.owner, ...p.tags].some(s => s.includes(q)) && !placeHit) return false
    if (partnerFilterType.value && p.type !== partnerFilterType.value) return false
    if (partnerFilterPlace.value && p.place !== partnerFilterPlace.value) return false
    if (partnerOnlyOpen.value && (p.joined >= p.people || p.joinedByMe)) return false
    return true
  })
  return list
})

export const openPartnerCount = computed(() => partners.value.filter(p => p.joined < p.people).length)
export const totalPartnerSlots = computed(() =>
  partners.value.reduce((sum, p) => sum + Math.max(0, p.people - p.joined), 0))

export function resetPartnerFilters() {
  partnerQuery.value = ''
  partnerFilterType.value = ''
  partnerFilterPlace.value = ''
  partnerOnlyOpen.value = false
}

export function dismissPartnerSuccess() {
  partnerSuccess.value = ''
}

/** 伙伴招募订单字段（兼容订单页渲染，走本地流转不调后端） */
function makePartnerOrder(post, contact) {
  return {
    id: 'partner-' + post.id,
    orderNo: 'PM' + String(post.id).slice(-8),
    kind: 'partner',
    partnerId: post.id,
    guide: post.title,
    color: post.color,
    place: post.place,
    date: post.date,
    days: post.days,
    people: post.people,
    contact,
    phone: '13800000000',
    total: 0,
    status: 'JOINED',
    paidAmount: 0,
    refundAmount: 0,
    compensation: 0,
    creditChange: 0,
    rating: 0,
    review: '',
  }
}

/** 把伙伴订单插到列表首位，已存在则不重复添加 */
function upsertPartnerOrder(order) {
  const i = myOrders.value.findIndex(o => o.orderNo === order.orderNo)
  if (i > -1) myOrders.value.splice(i, 1, order)
  else myOrders.value.unshift(order)
}

export function joinPartner(post) {
  if (post.joinedByMe || post.joined >= post.people) return
  post.joined += 1
  post.joinedByMe = true
  upsertPartnerOrder(makePartnerOrder(post, post.owner))
  partnerSuccess.value = `已加入「${post.title}」，订单已同步到「我的订单」`
}

/* 发布组队招募 */
export const partnerPublishOpen = ref(false)
export const partnerError = ref('')
export const partnerForm = reactive({
  title: '', type: '徒步', place: '', date: '', days: 2, people: 6,
  level: '休闲', intro: '', tags: '',
})

export function openPartnerPublish() {
  partnerError.value = ''
  Object.assign(partnerForm, {
    title: '', type: '徒步', place: '', date: '', days: 2, people: 6,
    level: '休闲', intro: '', tags: '',
  })
  partnerPublishOpen.value = true
}

export function closePartnerPublish() {
  partnerPublishOpen.value = false
  partnerError.value = ''
}

export function submitPartnerPublish() {
  partnerError.value = ''
  const title = partnerForm.title.trim()
  const place = partnerForm.place.trim()
  const intro = partnerForm.intro.trim()
  const days = Number(partnerForm.days)
  const people = Number(partnerForm.people)

  if (!title) { partnerError.value = '请填写活动标题'; return }
  if (!place) { partnerError.value = '请填写目的地'; return }
  if (!partnerForm.date) { partnerError.value = '请选择出发日期'; return }
  if (!Number.isInteger(days) || days < 1 || days > 30) { partnerError.value = '行程天数请填写 1-30 的整数'; return }
  if (!Number.isInteger(people) || people < 2 || people > 50) { partnerError.value = '计划人数请填写 2-50 的整数'; return }
  if (!intro) { partnerError.value = '请填写活动简介'; return }

  const post = {
    id: 'local-' + Date.now(),
    title, type: partnerForm.type, place, date: partnerForm.date,
    days, people, joined: 1, level: partnerForm.level,
    owner: '我', color: '#2577e3', intro,
    tags: partnerForm.tags.split(/[,，]/).map(s => s.trim()).filter(Boolean),
    mine: true, joinedByMe: true,
  }
  partners.value.unshift(post)
  upsertPartnerOrder(makePartnerOrder(post, '我'))
  if (!partnerPlaces.value.includes(place)) customPlaces.value.push(place)
  resetPartnerFilters()
  partnerPublishOpen.value = false
  partnerSuccess.value = `「${title}」发布成功，已出现在招募列表首位，并同步到「我的订单」`
}