<template>
  <!-- 导航工具界面 -->
  <div v-if="isGearView && gearCategory === 'navigation'" class="navigation-page">
    <!-- 导航搜索模块 -->
    <div class="navigation-search">
      <div class="search-header">
        <h2>智能导航</h2>
        <div class="search-tags">
          <span class="tag-safe" :class="{ active: navMode === 'safe' }" @click="navMode = 'safe'">🛡️ 安全路线</span>
          <span class="tag-fast" :class="{ active: navMode === 'fast' }" @click="navMode = 'fast'">⚡ 最快速度</span>
        </div>
      </div>
      <div class="search-form">
        <div class="form-row">
          <div class="form-group">
            <label>起点位置</label>
            <div class="point-input">
              <span class="point-dot start"></span>
              <input type="text" v-model="navForm.start" placeholder="输入起点" />
              <button class="swap-btn" title="交换起终点" @click="swapPoints">⇅</button>
            </div>
          </div>
          <div class="form-group">
            <label>目的地</label>
            <div class="point-input">
              <span class="point-dot end"></span>
              <input type="text" v-model="navForm.destination" placeholder="输入目的地名称" @keyup.enter="startNavigation" />
            </div>
          </div>
          <div class="form-group">
            <label>路线类型</label>
            <select v-model="navForm.routeType">
              <option>徒步路线</option>
              <option>骑行路线</option>
              <option>自驾路线</option>
              <option>越野跑路线</option>
            </select>
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label>难度等级</label>
            <select v-model="navForm.difficulty">
              <option>不限</option>
              <option>初级</option>
              <option>中级</option>
              <option>高级</option>
            </select>
          </div>
          <div class="form-group">
            <label>预计时长</label>
            <select v-model="navForm.duration">
              <option>不限</option>
              <option>1-2小时</option>
              <option>3-4小时</option>
              <option>半天</option>
              <option>全天</option>
              <option>多日穿越</option>
            </select>
          </div>
          <button class="search-route-btn" @click="startNavigation">开始导航</button>
        </div>
      </div>
      <!-- 路线规划结果 -->
      <transition name="fade">
        <div class="route-result" v-if="plannedRoute">
          <div class="result-summary">
            <div class="result-item">
              <span class="result-value">{{ plannedRoute.distance }}</span>
              <span class="result-label">总里程</span>
            </div>
            <div class="result-item">
              <span class="result-value">{{ plannedRoute.duration }}</span>
              <span class="result-label">预计耗时</span>
            </div>
            <div class="result-item">
              <span class="result-value">{{ plannedRoute.climb }}</span>
              <span class="result-label">累计爬升</span>
            </div>
            <div class="result-item">
              <span class="result-value">{{ plannedRoute.calories }}</span>
              <span class="result-label">消耗(千卡)</span>
            </div>
            <div class="result-item">
              <span class="result-value level-text">{{ plannedRoute.level }}</span>
              <span class="result-label">难度评估</span>
            </div>
          </div>
          <div class="result-waypoints">
            <span class="wp-label">途经点：</span>
            <span class="wp-item" v-for="(wp, i) in plannedRoute.waypoints" :key="i">
              {{ wp }}<em v-if="i < plannedRoute.waypoints.length - 1"> → </em>
            </span>
          </div>
        </div>
      </transition>
    </div>

    <!-- 地图显示区 -->
    <div class="map-container">
      <div class="map-toolbar">
        <div class="layer-tabs">
          <button
            v-for="layer in mapLayers"
            :key="layer.key"
            class="layer-tab"
            :class="{ active: mapLayer === layer.key }"
            @click="mapLayer = layer.key"
          >{{ layer.label }}</button>
        </div>
        <span class="map-coord">📍 {{ mockCoord }} | 海拔 {{ mockAltitude }}m</span>
      </div>
      <div class="map-canvas" :class="'layer-' + mapLayer">
        <div class="map-grid"></div>
        <!-- 模拟路线 -->
        <svg class="map-route" viewBox="0 0 600 300" preserveAspectRatio="none">
          <path d="M 80 240 C 160 200, 180 120, 280 130 S 430 80, 520 60" fill="none" stroke="#2577e3" stroke-width="4" stroke-dasharray="10 6" stroke-linecap="round" />
        </svg>
        <span class="map-marker marker-start" style="left: 10%; top: 76%;">起</span>
        <span class="map-marker marker-end" style="left: 84%; top: 14%;">终</span>
        <div class="zoom-controls">
          <button @click="mapZoom = Math.min(mapZoom + 1, 18)" title="放大">＋</button>
          <span class="zoom-level">{{ mapZoom }}</span>
          <button @click="mapZoom = Math.max(mapZoom - 3, 3)" title="缩小">－</button>
        </div>
        <button class="locate-btn" title="定位到当前位置">◎</button>
        <div class="map-scale">︙ {{ scaleText }}</div>
      </div>
      <div class="map-controls">
        <button
          v-for="ctrl in mapControls"
          :key="ctrl.key"
          class="control-btn"
          :class="{ active: activeMapTool === ctrl.key }"
          @click="toggleMapTool(ctrl.key)"
        >{{ ctrl.icon }} {{ ctrl.label }}</button>
      </div>
    </div>

    <!-- 热门路线推荐 -->
    <div class="popular-routes">
      <div class="section-header">
        <h3>热门<span class="highlight">路线</span></h3>
        <div class="route-tabs">
          <button
            v-for="tab in routeTabs"
            :key="tab.key"
            class="route-tab"
            :class="{ active: activeRouteTab === tab.key }"
            @click="activeRouteTab = tab.key"
          >{{ tab.label }}</button>
        </div>
      </div>
      <div class="route-cards">
        <div class="route-card" v-for="route in filteredRoutes" :key="route.id">
          <div class="route-img" :style="{ backgroundColor: route.color }">
            <span class="route-img-text">{{ route.name }}</span>
            <span class="difficulty-badge" :class="'level-' + route.difficulty">
              {{ route.difficultyText }}
            </span>
            <button class="fav-btn" :class="{ faved: route.favorite }" @click.stop="route.favorite = !route.favorite" title="收藏">
              {{ route.favorite ? '★' : '☆' }}
            </button>
          </div>
          <div class="route-info">
            <h4>{{ route.name }}</h4>
            <div class="route-tags">
              <span class="route-tag" v-for="t in route.tags" :key="t">{{ t }}</span>
            </div>
            <div class="route-stats">
              <span class="stat-item">📏 {{ route.distance }}</span>
              <span class="stat-item">⏱️ {{ route.duration }}</span>
              <span class="stat-item">⛰️ {{ route.elevation }}</span>
            </div>
            <div class="route-bottom">
              <div class="route-rating">
                <span class="rating-score">{{ route.score }}</span>
                <span class="rating-count">{{ route.reviews }}条评价</span>
              </div>
              <button class="route-nav-btn" @click="goRoute(route)">去导航</button>
            </div>
          </div>
        </div>
        <div class="route-empty" v-if="filteredRoutes.length === 0">
          <p>暂无收藏路线，点击卡片右上角 ☆ 收藏喜欢的路线吧</p>
        </div>
      </div>
    </div>

    <!-- 导航工具集 -->
    <div class="tools-section">
      <div class="section-header">
        <h3>导航<span class="highlight">工具集</span></h3>
        <span class="tools-count">共 {{ tools.length }} 个工具</span>
      </div>
      <div class="tool-grid">
        <div class="tool-card" v-for="tool in tools" :key="tool.id" :class="{ disabled: tool.disabled }">
          <div class="tool-card-icon">{{ tool.icon }}</div>
          <h4>{{ tool.name }}</h4>
          <p>{{ tool.description }}</p>
          <button class="tool-use-btn" :disabled="tool.disabled" @click="tool.disabled || useTool(tool)">
            {{ tool.disabled ? '即将上线' : '立即使用' }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { activeMapTool, activeRouteTab, filteredRoutes, gearCategory, goRoute, isGearView, mapControls, mapLayer, mapLayers, mapZoom, mockAltitude, mockCoord, navForm, navMode, plannedRoute, routeTabs, routes, scaleText, startNavigation, swapPoints, toggleMapTool, tools, useTool } from '@/stores/appState'
</script>
