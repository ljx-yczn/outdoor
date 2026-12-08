<template>
  <!-- 寻找导游界面 -->
  <div v-if="currentView === 'find-guide'" class="find-guide-page">
    <!-- 目的地搜索 -->
    <div class="fg-hero">
      <h2>找到你的专属户外导游</h2>
      <p>搜索目的地，匹配当地持证专业导游</p>
      <div class="fg-search-box">
        <span class="fg-search-icon">🔍</span>
        <input
          type="text"
          v-model="placeQuery"
          placeholder="搜索地点，如：北京、四川、贡嘎、黄山..."
          @input="searchGuides(); guidePage = 1"
        />
        <button class="fg-search-btn" @click="searchGuides">搜索导游</button>
      </div>
      <div class="fg-hot-places">
        <span>热门目的地：</span>
        <button
          v-for="p in hotPlaces"
          :key="p"
          class="fg-place-tag"
          :class="{ active: placeQuery === p }"
          @click="selectPlace(p)"
        >{{ p }}</button>
      </div>
    </div>

    <!-- 筛选栏 -->
    <div class="fg-filter-bar">
      <div class="fg-filter-item">
        <label>服务地点</label>
        <select v-model="filterPlace" @change="guidePage = 1">
          <option value="">全部</option>
          <optgroup v-for="g in placeGroups" :key="g.label" :label="g.label">
            <option v-for="p in g.places" :key="p" :value="p">{{ p }}</option>
          </optgroup>
        </select>
      </div>
      <div class="fg-filter-item">
        <label>导游类型</label>
        <select v-model="filterType" @change="guidePage = 1">
          <option value="">全部</option>
          <option v-for="t in guideTypes" :key="t" :value="t">{{ t }}</option>
        </select>
      </div>
      <div class="fg-filter-item">
        <label>语言</label>
        <select v-model="filterLang" @change="guidePage = 1">
          <option value="">全部</option>
          <option>普通话</option>
          <option>英语</option>
          <option>粤语</option>
          <option>藏语</option>
        </select>
      </div>
      <div class="fg-filter-item">
        <label>排序方式</label>
        <select v-model="sortBy" @change="guidePage = 1">
          <option v-for="o in SORT_OPTIONS" :key="o.value" :value="o.value">{{ o.label }}</option>
        </select>
      </div>
      <button class="fg-reset-btn" @click="resetFilters">重置</button>
    </div>

    <!-- 导游列表 -->
    <div class="fg-section-header">
      <h3>为你找到 <span class="highlight">{{ filteredGuides.length }}</span> 位导游<span class="fg-page-hint"> · 第 {{ guidePage }}/{{ guideTotalPages }} 页</span></h3>
      <button class="fg-publish-btn" @click="openPublish">＋ 发布我的导游服务</button>
    </div>
    <div class="fg-publish-success" v-if="publishSuccess">
      <span>✅ {{ publishSuccess }}</span>
      <button class="fg-publish-success-close" @click="dismissPublishSuccess">✕</button>
    </div>
    <div class="fg-guide-list">
      <div class="fg-guide-card" v-for="g in pagedGuides" :key="g.id">
        <div class="fg-avatar" :style="{ background: g.color }">{{ g.name.charAt(0) }}</div>
        <div class="fg-guide-main">
          <div class="fg-guide-name-row">
            <h4>{{ g.name }}</h4>
            <span class="fg-verified" v-if="g.verified" title="持证导游">🛡️ 持证</span>
            <span class="fg-exp">{{ g.years }}年经验</span>
          </div>
          <p class="fg-intro">{{ g.intro }}</p>
          <div class="fg-tag-row">
            <span class="fg-tag" v-for="t in g.tags" :key="t">{{ t }}</span>
          </div>
          <div class="fg-place-row">
            <span>📍 服务地点：</span>
            <span class="fg-place-chip" v-for="p in g.places" :key="p">{{ p }}</span>
          </div>
          <div class="fg-lang-row">🗣️ {{ g.languages.join(' / ') }}</div>
        </div>
        <div class="fg-guide-side">
          <div class="fg-rating">
            <span class="fg-rating-score">{{ g.rating }}</span>
            <span class="fg-rating-reviews">{{ g.reviews }}条评价</span>
          </div>
          <div class="fg-orders">已服务 {{ g.orders }} 单</div>
          <div class="fg-price-row">
            <span class="fg-price">¥{{ g.price }}</span>
            <span class="fg-price-unit">/天</span>
          </div>
          <button class="fg-book-btn" @click="openBooking(g)">立即预约</button>
        </div>
      </div>
      <div class="fg-empty" v-if="filteredGuides.length === 0">
        <p>🌤️ 没有找到匹配的导游</p>
        <button class="fg-reset-btn" @click="resetFilters">清除筛选条件</button>
      </div>
    </div>

    <!-- 分页 -->
    <div class="fg-pagination" v-if="guideTotalPages > 1">
      <button class="fg-page-btn" :disabled="guidePage === 1" @click="goGuidePage(guidePage - 1)">‹ 上一页</button>
      <button
        v-for="p in guideTotalPages"
        :key="p"
        class="fg-page-btn"
        :class="{ active: guidePage === p }"
        @click="goGuidePage(p)"
      >{{ p }}</button>
      <button class="fg-page-btn" :disabled="guidePage === guideTotalPages" @click="goGuidePage(guidePage + 1)">下一页 ›</button>
      <div class="fg-page-jump">
        <span>跳至</span>
        <input type="number" v-model.number="jumpPage" :min="1" :max="guideTotalPages" @keyup.enter="jumpToPage" />
        <span>页</span>
        <button class="fg-page-jump-btn" @click="jumpToPage">确定</button>
      </div>
    </div>

  </div>
</template>

<script setup>
import { placeGroups, currentView, filterLang, filterPlace, filterType, filteredGuides, pagedGuides, guidePage, guideTotalPages, goGuidePage, sortBy, SORT_OPTIONS, guideTypes, hotPlaces, openBooking, openPublish, placeQuery, publishSuccess, dismissPublishSuccess, resetFilters, searchGuides, selectPlace, jumpPage, jumpToPage } from '@/stores/appState'
</script>