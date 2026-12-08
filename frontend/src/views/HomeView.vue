<template>
  <div class="app-layout">
    <!-- 顶部导航栏 -->
    <header class="top-nav">
      <div class="nav-left">
        <div class="logo">
          <span class="logo-icon">🏔️</span>
          <span class="logo-text">Outdoor Partner</span>
        </div>
        <div class="search-bar">
          <input type="text" placeholder="搜索户外装备、路线、活动" />
          <button class="search-btn">🔍</button>
        </div>
      </div>
      <div class="nav-right">
        <a href="#" class="nav-link">登录</a>
        <a href="#" class="nav-link">注册</a>
        <a href="#" class="nav-link" :class="{ active: currentView === 'orders' }" @click.prevent="currentView = 'orders'">我的订单<span class="nav-order-count" v-if="pendingOrderCount" title="待处理订单">{{ pendingOrderCount }}</span></a>
        <a href="#" class="nav-link">联系客服</a>
        <span class="nav-icons">📱 💬 </span>
      </div>
    </header>

    <div class="main-body">
      <!-- 左侧菜单 -->
      <aside class="sidebar">
        <nav class="sidebar-nav">
          <a href="#" class="nav-item" :class="{ active: isGearView }" @click.prevent="openGear">
            <span class="nav-icon">🎒</span> 户外装备
            <span class="nav-caret">›</span>
          </a>
          <a href="#" class="nav-item new-item" :class="{ active: currentView === 'ai-route' }" @click.prevent="currentView = 'ai-route'">
            <span class="nav-icon">🤖</span> AI路线规划
            <span class="badge-new">NEW</span>
          </a>
          <a href="#" class="nav-item" :class="{ active: currentView === 'route' }" @click.prevent="currentView = 'route'">
            <span class="nav-icon">🗺️</span> 户外路线
          </a>
          <a href="#" class="nav-item" :class="{ active: currentView === 'map' }" @click.prevent="currentView = 'map'">
            <span class="nav-icon">📍</span> 活动地图
          </a>
          <div class="sidebar-divider"></div>
          <a href="#" class="nav-item" :class="{ active: currentView === 'global' }" @click.prevent="currentView = 'global'">
            <span class="nav-icon"></span> 全球户外
          </a>
          <a href="#" class="nav-item" :class="{ active: currentView === 'member' }" @click.prevent="currentView = 'member'">
            <span class="nav-icon"></span> 会员权益
          </a>
          <a href="#" class="nav-item" :class="{ active: currentView === 'insurance' }" @click.prevent="currentView = 'insurance'">
            <span class="nav-icon">💰</span> 户外保险
          </a>
          <div class="sidebar-divider"></div>
          <a href="#" class="nav-item" :class="{ active: currentView === 'team' }" @click.prevent="currentView = 'team'">
            <span class="nav-icon">👥</span> 团队活动
          </a>
          <a href="#" class="nav-item new-item" :class="{ active: currentView === 'find-guide' }" @click.prevent="currentView = 'find-guide'">
            <span class="nav-icon">🙋</span> 寻找导游
            <span class="badge-new">NEW</span>
          </a>
          <a href="#" class="nav-item new-item" :class="{ active: currentView === 'partner-market' }" @click.prevent="currentView = 'partner-market'">
            <span class="nav-icon">🤝</span> 伙伴市场
            <span class="badge-new">NEW</span>
          </a>
          <a href="#" class="nav-item" :class="{ active: currentView === 'orders' }" @click.prevent="currentView = 'orders'">
            <span class="nav-icon">📋</span> 我的订单
            <span class="badge-count" v-if="pendingOrderCount" title="待处理订单">{{ pendingOrderCount }}</span>
          </a>
          <a href="#" class="nav-item" :class="{ active: currentView === 'expert' }" @click.prevent="currentView = 'expert'">
            <span class="nav-icon">🏆</span> 户外达人
          </a>
          <a href="#" class="nav-item" :class="{ active: currentView === 'about' }" @click.prevent="currentView = 'about'">
            <span class="nav-icon">️</span> 关于我们
          </a>
        </nav>
      </aside>

      <!-- 主内容区 -->
      <main class="content">
        <GearView v-if="isGearView" />
        <AiRouteView v-else-if="currentView === 'ai-route'" />
        <RouteView v-else-if="currentView === 'route'" />
        <MapView v-else-if="currentView === 'map'" />
        <GlobalView v-else-if="currentView === 'global'" />
        <MemberView v-else-if="currentView === 'member'" />
        <InsuranceView v-else-if="currentView === 'insurance'" />
        <TeamView v-else-if="currentView === 'team'" />
        <FindGuideView v-else-if="currentView === 'find-guide'" />
        <PartnerMarketView v-else-if="currentView === 'partner-market'" />
        <OrdersView v-else-if="currentView === 'orders'" />
        <ExpertView v-else-if="currentView === 'expert'" />
        <AboutView v-else-if="currentView === 'about'" />
        <OrderDialogs />
        <PublishGuideDialog />
      </main>

      <!-- 右侧栏 -->
      <aside class="right-sidebar">
        <div class="city-guide">
          <h4>川西必带装备攻略</h4>
          <div class="guide-carousel">
            <div class="carousel-dots">
              <span class="dot active"></span>
              <span class="dot"></span>
              <span class="dot"></span>
              <span class="dot"></span>
            </div>
          </div>
          <div class="guide-hotels">
            <div class="guide-hotel-item" v-for="gh in guideHotels" :key="gh.id">
              <div class="guide-hotel-img" :style="{ backgroundColor: gh.color }"></div>
              <div class="guide-hotel-info">
                <span>{{ gh.name }}</span>
                <span class="guide-hotel-price">¥{{ gh.price }}起</span>
              </div>
            </div>
          </div>
        </div>

        <div class="ranking-banner">
          <div class="ranking-content">
            <h4>户外榜单</h4>
            <p>解决装备选择题 ➤</p>
          </div>
        </div>

        <div class="business-banner">
          <div class="business-content">
            <h4>团队定制</h4>
            <p>Outdoor Partner 旗下一站式企业团建服务平台</p>
          </div>
        </div>
      </aside>
    </div>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import {
  currentView, isGearView, pendingOrderCount, openGear, guideHotels,
  fetchAttractions, fetchGuides, fetchOrders,
} from '@/stores/appState'
import GearView from './GearView.vue'
import AiRouteView from './AiRouteView.vue'
import RouteView from './RouteView.vue'
import MapView from './MapView.vue'
import GlobalView from './GlobalView.vue'
import MemberView from './MemberView.vue'
import InsuranceView from './InsuranceView.vue'
import TeamView from './TeamView.vue'
import FindGuideView from './FindGuideView.vue'
import PartnerMarketView from './PartnerMarketView.vue'
import OrdersView from './OrdersView.vue'
import ExpertView from './ExpertView.vue'
import AboutView from './AboutView.vue'
import OrderDialogs from '@/components/OrderDialogs.vue'
import PublishGuideDialog from '@/components/PublishGuideDialog.vue'

onMounted(() => {
  fetchAttractions()
  fetchGuides()
  fetchOrders()
})
</script>
