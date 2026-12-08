<template>
  <!-- 伙伴市场：组队招募 -->
  <div v-if="currentView === 'partner-market'" class="partner-market-page">
    <div class="pm-hero">
      <h2>找到志同道合的户外伙伴</h2>
      <p>发布组队招募，或加入别人的行程，一起出发</p>
      <div class="pm-search-box">
        <span class="pm-search-icon">🔍</span>
        <input
          type="text"
          v-model="partnerQuery"
          placeholder="搜索活动、目的地或发起人，如：四川、贡嘎"
        />
        <button class="pm-publish-btn" @click="openPartnerPublish">＋ 发布招募</button>
      </div>
      <div class="pm-stats">
        当前 <strong>{{ openPartnerCount }}</strong> 个招募中 · 共 <strong>{{ totalPartnerSlots }}</strong> 个空位
      </div>
    </div>

    <!-- 筛选栏 -->
    <div class="pm-filter-bar">
      <div class="pm-filter-item">
        <label>活动类型</label>
        <select v-model="partnerFilterType">
          <option value="">全部</option>
          <option v-for="t in PARTNER_TYPES" :key="t" :value="t">{{ t }}</option>
        </select>
      </div>
      <div class="pm-filter-item">
        <label>目的地</label>
        <select v-model="partnerFilterPlace">
          <option value="">全部</option>
          <optgroup v-for="g in placeGroups" :key="g.label" :label="g.label">
            <option v-for="p in g.places" :key="p" :value="p">{{ p }}</option>
          </optgroup>
        </select>
      </div>
      <label class="pm-check">
        <input type="checkbox" v-model="partnerOnlyOpen" /> 只看可加入
      </label>
      <button class="pm-reset-btn" @click="resetPartnerFilters">重置</button>
    </div>

    <div class="pm-success" v-if="partnerSuccess">
      <span>✅ {{ partnerSuccess }}</span>
      <button @click="dismissPartnerSuccess">✕</button>
    </div>

    <!-- 招募列表 -->
    <div class="pm-section-header">
      <h3>为你找到 <span class="pm-highlight">{{ filteredPartners.length }}</span> 个组队招募</h3>
    </div>
    <div class="pm-list">
      <div class="pm-card" v-for="p in filteredPartners" :key="p.id">
        <div class="pm-avatar" :style="{ background: p.color }">{{ p.owner.charAt(0) }}</div>
        <div class="pm-card-main">
          <div class="pm-title-row">
            <h4>{{ p.title }}</h4>
            <span class="pm-type-tag">{{ p.type }}</span>
            <span class="pm-mine-tag" v-if="p.mine">我发布的</span>
          </div>
          <div class="pm-meta">
            📍 {{ p.place }} · 📅 {{ p.date }} · ⏱ {{ p.days }}天 · 👤 {{ p.owner }} 发起
          </div>
          <p class="pm-intro">{{ p.intro }}</p>
          <div class="pm-tag-row">
            <span class="pm-tag" v-for="t in p.tags" :key="t">{{ t }}</span>
          </div>
        </div>
        <div class="pm-card-side">
          <div class="pm-level">难度 {{ p.level }}</div>
          <div class="pm-slots"><strong>{{ p.joined }}</strong> / {{ p.people }} 人</div>
          <div class="pm-remaining" v-if="p.people - p.joined > 0">还差 {{ p.people - p.joined }} 人</div>
          <div class="pm-remaining full" v-else>已满员</div>
          <button
            class="pm-join-btn"
            :disabled="p.joinedByMe || p.joined >= p.people"
            @click="joinPartner(p)"
          >{{ p.joinedByMe ? '✓ 已加入' : (p.joined >= p.people ? '已满员' : '申请加入') }}</button>
        </div>
      </div>
      <div class="pm-empty" v-if="filteredPartners.length === 0">
        <p v-if="partnerQuery">🏕️ 「{{ partnerQuery }}」暂时没有组队招募，试试上方联想的其它景点</p>
        <p v-else>🏕️ 没有找到匹配的招募</p>
        <button class="pm-reset-btn" @click="resetPartnerFilters">清除筛选条件</button>
        <button class="pm-publish-btn" style="margin-left: 8px" @click="openPartnerPublish">＋ 发布招募</button>
      </div>
    </div>

    <!-- 发布招募弹窗 -->
    <div class="fg-modal-mask" v-if="partnerPublishOpen" @click.self="closePartnerPublish">
      <div class="fg-modal">
        <div class="fg-modal-header">
          <h3>发布组队招募</h3>
          <button class="fg-modal-close" @click="closePartnerPublish">✕</button>
        </div>
        <p class="pm-note">发布后将出现在招募列表首位，默认你已占 1 个名额。</p>
        <div class="fg-form-grid">
          <div class="fg-form-field full">
            <label>活动标题 *</label>
            <input type="text" v-model="partnerForm.title" maxlength="60" placeholder="如：周末武功山反穿，差 3 人" />
          </div>
          <div class="fg-form-field">
            <label>活动类型 *</label>
            <select v-model="partnerForm.type">
              <option v-for="t in PARTNER_TYPES" :key="t" :value="t">{{ t }}</option>
            </select>
          </div>
          <div class="fg-form-field">
            <label>目的地 *</label>
            <input type="text" v-model="partnerForm.place" maxlength="20" placeholder="如：武功山" />
          </div>
          <div class="fg-form-field">
            <label>出发日期 *</label>
            <input type="date" v-model="partnerForm.date" :min="today" />
          </div>
          <div class="fg-form-field">
            <label>行程天数 *</label>
            <input type="number" v-model.number="partnerForm.days" min="1" max="30" />
          </div>
          <div class="fg-form-field">
            <label>计划人数 *</label>
            <input type="number" v-model.number="partnerForm.people" min="2" max="50" />
          </div>
          <div class="fg-form-field">
            <label>难度</label>
            <select v-model="partnerForm.level">
              <option v-for="l in PARTNER_LEVELS" :key="l" :value="l">{{ l }}</option>
            </select>
          </div>
          <div class="fg-form-field full">
            <label>标签（选填，多个用逗号分隔）</label>
            <input type="text" v-model="partnerForm.tags" maxlength="100" placeholder="如：新手友好,费用AA,可借装备" />
          </div>
          <div class="fg-form-field full">
            <label>活动简介 *</label>
            <textarea v-model="partnerForm.intro" rows="3" maxlength="300" placeholder="介绍线路安排、集合方式与对伙伴的要求"></textarea>
          </div>
        </div>
        <p class="fg-form-error" v-if="partnerError">{{ partnerError }}</p>
        <div class="fg-modal-footer">
          <button class="fg-cancel-btn" @click="closePartnerPublish">取消</button>
          <button class="fg-submit-btn" @click="submitPartnerPublish">确认发布</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import {
  PARTNER_TYPES, PARTNER_LEVELS, currentView, today,
  partnerQuery, partnerFilterType, partnerFilterPlace, partnerOnlyOpen,
  placeGroups, filteredPartners, openPartnerCount, totalPartnerSlots,
  partnerSuccess, dismissPartnerSuccess, resetPartnerFilters, joinPartner,
  partnerPublishOpen, partnerForm, partnerError,
  openPartnerPublish, closePartnerPublish, submitPartnerPublish,
} from '@/stores/appState'
</script>
