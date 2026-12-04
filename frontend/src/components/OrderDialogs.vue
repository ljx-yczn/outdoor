<template>
  <!-- 预约弹窗 -->
  <div class="fg-modal-mask" v-if="bookingGuide" @click.self="closeBooking">
    <div class="fg-modal">
      <div class="fg-modal-header">
        <h3>预约导游</h3>
        <button class="fg-modal-close" @click="closeBooking">✕</button>
      </div>
      <div class="fg-modal-guide">
        <div class="fg-avatar small" :style="{ background: bookingGuide.color }">{{ bookingGuide.name.charAt(0) }}</div>
        <div>
          <strong>{{ bookingGuide.name }}</strong>
          <p>{{ bookingGuide.places.join('、') }} · ¥{{ bookingGuide.price }}/天 · 评分 {{ bookingGuide.rating }}</p>
        </div>
      </div>
      <div class="fg-form-grid">
        <div class="fg-form-field">
          <label>目的地 *</label>
          <select v-model="orderForm.place">
            <option v-for="p in bookingGuide.places" :key="p" :value="p">{{ p }}</option>
          </select>
        </div>
        <div class="fg-form-field">
          <label>出发日期 *</label>
          <input type="date" v-model="orderForm.date" :min="today" />
        </div>
        <div class="fg-form-field">
          <label>行程天数 *</label>
          <select v-model.number="orderForm.days">
            <option :value="1">1天</option>
            <option :value="2">2天</option>
            <option :value="3">3天</option>
            <option :value="4">4天</option>
            <option :value="5">5天及以上</option>
          </select>
        </div>
        <div class="fg-form-field">
          <label>出行人数 *</label>
          <select v-model.number="orderForm.people">
            <option v-for="n in 10" :key="n" :value="n">{{ n }}人</option>
          </select>
        </div>
        <div class="fg-form-field">
          <label>联系人 *</label>
          <input type="text" v-model="orderForm.contact" placeholder="您的姓名" />
        </div>
        <div class="fg-form-field">
          <label>手机号 *</label>
          <input type="tel" v-model="orderForm.phone" maxlength="11" placeholder="用于导游联系您" />
        </div>
        <div class="fg-form-field full">
          <label>备注（选填）</label>
          <textarea v-model="orderForm.note" rows="2" placeholder="如装备租赁、特殊饮食、摄影需求等"></textarea>
        </div>
      </div>
      <div class="fg-bill">
        <div class="fg-bill-row">
          <span>¥{{ bookingGuide.price }} × {{ orderForm.days }}天</span>
          <span>¥{{ orderTotal }}</span>
        </div>
        <div class="fg-bill-row" v-if="orderForm.people > 1">
          <span>超出 {{ orderForm.people - 1 }} 人服务费 ¥{{ Math.round(bookingGuide.price * 0.1) }}/人/天</span>
          <span>¥{{ extraFee }}</span>
        </div>
        <div class="fg-bill-row total">
          <span>预计合计</span>
          <span class="fg-bill-total">¥{{ orderGrandTotal }}</span>
        </div>
      </div>
      <p class="fg-form-error" v-if="orderError">{{ orderError }}</p>
      <div class="fg-modal-footer">
        <button class="fg-cancel-btn" @click="closeBooking">取消</button>
        <button class="fg-submit-btn" @click="submitOrder">提交预约订单</button>
      </div>
    </div>
  </div>

  <!-- 预约成功弹窗 -->
  <div class="fg-modal-mask" v-if="orderSuccess">
    <div class="fg-modal success">
      <div class="fg-success-icon">✅</div>
      <h3>预约提交成功！</h3>
      <p>{{ orderSuccess.guide }} 将在 24 小时内联系您确认行程</p>
      <p class="fg-success-order">订单编号：{{ orderSuccess.no }}</p>
      <div class="fg-success-actions">
        <button class="fg-cancel-btn" @click="orderSuccess = null">完成</button>
        <button class="fg-submit-btn" @click="goToOrders">查看我的订单</button>
      </div>
    </div>
  </div>

  <!-- 取消订单 / 失约确认弹窗 -->
  <div class="fg-modal-mask" v-if="cancelOrderTarget" @click.self="cancelOrderTarget = null">
    <div class="fg-modal fg-cancel-modal">
      <div class="fg-modal-header">
        <h3>取消订单 {{ cancelOrderTarget.no }}</h3>
        <button class="fg-modal-close" @click="cancelOrderTarget = null">✕</button>
      </div>
      <p class="fg-cancel-tip">请选择失约方，违约处理规则不同：</p>
      <div class="fg-cancel-options">
        <button class="fg-cancel-option" @click="confirmCancel('guest')">
          <strong>我方失约</strong>
          <span>扣除已付金额的 30%，其余返还</span>
        </button>
        <button class="fg-cancel-option guide-no-show" @click="confirmCancel('guide')">
          <strong>导游失约</strong>
          <span>全额退款，另获订单金额 20% 赔付，导游信誉分将被扣除</span>
        </button>
      </div>
      <button class="fg-cancel-btn fg-cancel-back" @click="cancelOrderTarget = null">再想想</button>
    </div>
  </div>

  <!-- 订单结束评星弹窗 -->
  <div class="fg-modal-mask" v-if="ratingOrderTarget" @click.self="closeRating">
    <div class="fg-modal fg-rating-modal">
      <div class="fg-modal-header">
        <h3>评价本次服务</h3>
        <button class="fg-modal-close" @click="closeRating">✕</button>
      </div>
      <div class="fg-rating-guide">
        <div class="fg-avatar small" :style="{ background: ratingOrderTarget.color }">{{ ratingOrderTarget.guide.charAt(0) }}</div>
        <div>
          <strong>{{ ratingOrderTarget.guide }}</strong>
          <span>{{ ratingOrderTarget.place }} · {{ ratingOrderTarget.date }}</span>
        </div>
      </div>
      <p class="fg-rating-tip">行程已结束，为导游打个分吧</p>
      <div class="fg-rating-stars" @mouseleave="ratingHover = 0">
        <span
          v-for="n in 5"
          :key="n"
          class="fg-star"
          :class="{ active: n <= (ratingHover || ratingValue) }"
          @mouseenter="ratingHover = n"
          @click="ratingValue = n"
        >★</span>
        <span class="fg-rating-text">{{ ratingText }}</span>
      </div>
      <textarea
        class="fg-rating-review"
        v-model="ratingReview"
        maxlength="200"
        placeholder="说说这次行程的体验（选填）"
      ></textarea>
      <div class="fg-rating-footer">
        <button class="fg-cancel-btn" @click="submitRating(true)">暂不评价</button>
        <button class="fg-submit-btn" :disabled="ratingValue === 0" @click="submitRating(false)">
          {{ ratingOrderTarget.status === 'FINISHED' ? '提交评价' : '提交并结束订单' }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { bookingGuide, cancelOrderTarget, closeBooking, closeRating, confirmCancel, extraFee, goToOrders, orderError, orderForm, orderGrandTotal, orderSuccess, orderTotal, ratingHover, ratingOrderTarget, ratingReview, ratingText, ratingValue, submitOrder, submitRating, today } from '@/stores/appState'
</script>
