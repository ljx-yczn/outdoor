<template>
  <!-- 户外装备：合并后的分类切换 -->
  <div v-if="isGearView" class="gear-page-header">
    <div class="gear-title">
      <h2>户外<span class="highlight">装备</span></h2>
      <p>选择装备分类，查看精选推荐与工具</p>
    </div>
    <div class="gear-tabs">
      <button
        v-for="cat in GEAR_CATEGORIES"
        :key="cat.key"
        class="gear-tab"
        :class="{ active: gearCategory === cat.key }"
        @click="selectGear(cat.key)"
      >
        <span class="gear-tab-icon">{{ cat.icon }}</span>{{ cat.label }}
      </button>
    </div>
    <div class="gear-cat-banner" v-if="currentGear">
      <strong>{{ currentGear.label }}</strong>
      <span>{{ currentGear.desc }}</span>
    </div>
  </div>
  <!-- 首页内容 -->
  <div v-if="isGearView && gearCategory !== 'navigation'">
    <!-- 装备预订表单 -->
    <div class="hotel-booking">
      <div class="booking-header">
        <h2>预订{{ currentGear ? currentGear.label : '装备' }}</h2>
        <div class="booking-tags">
          <span class="tag安心订">品质保证</span>
          <span class="tag放心住">专业推荐</span>
        </div>
      </div>
      <div class="booking-form">
        <div class="form-row">
          <div class="form-group">
            <label>目的地/装备名称</label>
            <input type="text" value="川西高原" />
          </div>
          <div class="form-group date-group">
            <label>出发日期</label>
            <div class="date-input">
              <span>10月26日 (今天)</span>
              <span class="nights">3天</span>
              <span>10月28日 (后天)</span>
            </div>
          </div>
          <div class="form-group">
            <label>返回日期</label>
            <input type="text" value="10月28日 (后天)" />
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label>人数</label>
            <select>
              <option>1人</option>
            </select>
          </div>
          <div class="form-group">
            <label>装备类型</label>
            <select>
              <option>不限</option>
            </select>
          </div>
          <div class="form-group keyword-group">
            <label>关键词(选填)</label>
            <input type="text" placeholder="帐篷/睡袋/登山杖..." />
          </div>
          <button class="search-hotel-btn"> 搜索</button>
        </div>
      </div>
    </div>

    <!-- 广告横幅 -->
    <div class="promo-banner">
      <div class="promo-content">
        <span class="promo-tag">户外装备节</span>
        <div class="promo-text">
          <h3>专业登山装备套装</h3>
          <p>秋冬户外季 全套装备899元起 ➤</p>
        </div>
      </div>
    </div>

    <!-- AI路线规划 & 活动地图 -->
    <div class="quick-links">
      <div class="quick-link-item">
        <span class="ql-icon">🤖</span>
        <div class="ql-text">
          <strong>AI路线规划</strong>
          <span>智能定制您的户外之旅 ➤</span>
        </div>
      </div>
      <div class="quick-link-item">
        <span class="ql-icon">🗺️</span>
        <div class="ql-text">
          <strong>活动地图</strong>
          <span>发现·好去处 ➤</span>
        </div>
      </div>
    </div>

    <!-- 装备推荐 -->
    <div class="hotel-recommend">
      <div class="section-header">
        <h3>{{ currentGear ? currentGear.label : '装备' }}<span class="highlight">推荐</span></h3>
      </div>
      <div class="hotel-cards">
        <div class="hotel-card" v-for="hotel in gearProducts" :key="hotel.id">
          <div class="hotel-img" :style="{ backgroundColor: hotel.color }">
            <span class="hotel-img-text">{{ hotel.imgText }}</span>
            <span class="ad-tag" v-if="hotel.isAd">推荐</span>
          </div>
          <div class="hotel-info">
            <h4>{{ hotel.name }}</h4>
            <div class="hotel-rating">
              <span class="rating-score">{{ hotel.score }}</span>
              <span class="rating-label">优秀</span>
              <span class="rating-review">{{ hotel.reviews }}条评价</span>
            </div>
            <div class="hotel-price">
              <span class="original-price" v-if="hotel.originalPrice">¥{{ hotel.originalPrice }}</span>
              <span class="current-price">¥{{ hotel.price }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 当季热推 -->
    <div class="seasonal-recommend">
      <div class="section-header">
        <h3>当季<span class="highlight">热推</span></h3>
        <div class="departure-select">
          <span>出发地</span>
          <select>
            <option>成都</option>
          </select>
        </div>
      </div>
      <div class="seasonal-grid">
        <!-- 热门路线 -->
        <div class="seasonal-block tour-block">
          <div class="block-header">
            <span class="block-icon">🥾</span>
            <h4>当季热卖·热门路线 ➤</h4>
          </div>
          <div class="tour-list">
            <div class="tour-item" v-for="tour in tours" :key="tour.id">
              <span class="tour-rank" :class="'rank-' + tour.rank">{{ tour.rank }}</span>
              <div class="tour-img" :style="{ backgroundColor: tour.color }"></div>
              <div class="tour-info">
                <div class="tour-name">{{ tour.name }}</div>
                <div class="tour-meta">
                  <span class="tour-score">{{ tour.score }}分</span>
                  <span class="tour-count">{{ tour.count }}人参与</span>
                </div>
              </div>
              <div class="tour-price">¥{{ tour.price }}起</div>
            </div>
          </div>
        </div>
        <!-- 特价装备 -->
        <div class="seasonal-block flight-block">
          <div class="block-header">
            <span class="block-icon"></span>
            <h4>周末特惠·精选装备 ➤</h4>
          </div>
          <div class="flight-list">
            <div class="flight-item" v-for="flight in flights" :key="flight.id">
              <span class="flight-rank" :class="'rank-' + flight.rank">{{ flight.rank }}</span>
              <div class="flight-img" :style="{ backgroundColor: flight.color }"></div>
              <div class="flight-info">
                <div class="flight-route">{{ flight.from }} - {{ flight.to }}</div>
                <div class="flight-tag">{{ flight.tag }}</div>
                <div class="flight-date">{{ flight.date }}</div>
              </div>
              <div class="flight-price-area">
                <div class="flight-price">¥{{ flight.price }}起</div>
                <div class="flight-discount">{{ flight.discount }}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  <NavigationView v-if="isGearView && gearCategory === 'navigation'" />
</template>

<script setup>
import { GEAR_CATEGORIES, currentGear, flights, gearCategory, gearProducts, isGearView, selectGear, tours } from '@/stores/appState'
import NavigationView from './NavigationView.vue'
</script>
