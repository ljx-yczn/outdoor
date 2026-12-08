<template>
  <!-- 我的订单页面 -->
  <div v-if="currentView === 'orders'" class="orders-page">
    <div class="orders-header">
      <h2>我的<span class="highlight">订单</span></h2>
      <p>查看预约进度、完成评星与违约结算</p>
    </div>
    <div class="orders-tabs">
      <button
        v-for="tab in ORDER_TABS"
        :key="tab.key"
        class="orders-tab"
        :class="{ active: orderFilter === tab.key }"
        @click="orderFilter = tab.key"
      >{{ tab.label }}<span v-if="tab.count" class="tab-count">{{ tab.count }}</span></button>
    </div>
    <div class="orders-empty" v-if="filteredOrders.length === 0">
      <span class="orders-empty-icon">📋</span>
      <p>{{ orderFilter === 'all' ? '暂无预约订单' : '该状态下暂无订单' }}</p>
      <button class="fg-submit-btn" @click="currentView = 'find-guide'">去找导游</button>
    </div>
    <div class="fg-orders-section" v-else>
      <div class="fg-section-header">
        <h3>我的<span class="highlight">预约订单</span></h3>
        <span class="orders-total">共 {{ filteredOrders.length }} 单</span>
      </div>
      <div class="fg-order-item" v-for="(o, i) in filteredOrders" :key="o.id || i">
        <div class="fg-order-main">
          <div class="fg-order-guide" :style="{ background: o.color }">{{ o.kind === 'partner' ? '🤝' : (o.kind === 'guide-publish' ? ' 🙋' : o.guide.charAt(0)) }}</div>
          <div class="fg-order-info">
            <strong>{{ o.guide }}</strong>
            <span v-if="o.kind === 'guide-publish'">📍 {{ o.place }} · 我的导游服务</span>
            <span v-else>{{ o.place }} · {{ o.date }} · {{ o.days }}天{{ o.people }}人</span>
          </div>
          <div class="fg-order-contact" v-if="o.kind === 'partner'">发起人 {{ o.contact }}</div>
          <div class="fg-order-contact" v-else-if="o.kind === 'guide-publish'">我发布的服务 · 待平台认证</div>
          <div class="fg-order-contact" v-else>{{ o.contact }} {{ maskPhone(o.phone) }}</div>
          <span class="fg-order-status" :class="statusClass(o.status)">{{ statusLabel(o.status) }}</span>
          <div class="fg-order-price" v-if="o.kind === 'partner'">伙伴招募</div>
          <div class="fg-order-price" v-else-if="o.kind === 'guide-publish'">¥{{ o.total }}/天</div>
          <div class="fg-order-price" v-else>¥{{ o.total }}</div>
        </div>
        <!-- 伙伴招募 Joining 提示 -->
        <div class="fg-order-flow" v-if="o.kind === 'partner'">
          <span class="flow-step done"><i>✓</i>已加入队伍</span>
          <span class="flow-step"><i>2</i>等待出发</span>
          <span class="flow-step"><i>3</i>行程结束</span>
        </div>
        <!-- 导游发布进度 -->
        <div class="fg-order-flow" v-else-if="o.kind === 'guide-publish'">
          <span class="flow-step done"><i>✓</i>已发布</span>
          <span class="flow-step"><i>2</i>平台认证</span>
          <span class="flow-step"><i>3</i>接受预约</span>
        </div>
        <!-- 流程进度：电话咨询 → 付费 → 见面开始 → 订单结束 -->
        <div class="fg-order-flow" v-else-if="isFlowStatus(o.status)">
          <span
            v-for="step in ORDER_FLOW"
            :key="step.key"
            class="flow-step"
            :class="{ done: isStepDone(o.status, step.key), active: (o.status || 'CONTACTING') === step.key }"
          >
            <i>{{ ORDER_FLOW.indexOf(step) + 1 }}</i>{{ step.label }}
          </span>
        </div>
        <!-- 已提交的评星 -->
        <div class="fg-order-rating" v-if="o.rating > 0">
          <span class="stars">{{ '★'.repeat(o.rating) }}<span class="stars-empty">{{ '★'.repeat(5 - o.rating) }}</span></span>
          <span class="rating-score">{{ o.rating }}.0 分</span>
          <span class="rating-review" v-if="o.review">「{{ o.review }}」</span>
        </div>
        <!-- 可执行操作 -->
        <div class="fg-order-actions" v-if="orderActions(o).length">
          <button
            v-for="act in orderActions(o)"
            :key="act.key"
            class="fg-order-btn"
            :class="{ primary: act.primary, danger: act.danger }"
            @click="handleOrderAction(o, act)"
          >{{ act.label }}</button>
        </div>
        <!-- 失约结算信息 -->
        <div class="fg-order-settle" v-else-if="!isFlowStatus(o.status)">
          <span v-if="o.refundAmount > 0" class="settle-ok">已退款 ¥{{ o.refundAmount }}</span>
          <span v-if="o.status === 'CANCELLED_GUEST' && o.paidAmount > o.refundAmount" class="settle-bad">
            违约扣除 ¥{{ o.paidAmount - o.refundAmount }}
          </span>
          <span v-if="o.compensation > 0" class="settle-ok">获平台赔付 ¥{{ o.compensation }}</span>
          <span v-if="o.creditChange" class="settle-bad">导游信誉分 {{ o.creditChange }}</span>
          <span class="settle-note">订单已关闭</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ORDER_FLOW, ORDER_TABS, currentView, filteredOrders, handleOrderAction, isFlowStatus, isStepDone, maskPhone, orderActions, orderFilter, statusClass, statusLabel } from '@/stores/appState'
</script>
