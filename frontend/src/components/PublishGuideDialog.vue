<template>
  <!-- 导游服务发布弹窗 -->
  <div class="fg-modal-mask" v-if="publishOpen" @click.self="closePublish">
    <div class="fg-modal fg-publish-modal">
      <div class="fg-modal-header">
        <h3>发布我的导游服务</h3>
        <button class="fg-modal-close" @click="closePublish">✕</button>
      </div>
      <p class="fg-publish-note">发布后即刻展示在导游列表中。新发布的服务默认为「未认证」，评分与单量从 0 开始。</p>
      <div class="fg-form-grid">
        <div class="fg-form-field">
          <label>导游姓名 *</label>
          <input type="text" v-model="publishForm.name" maxlength="50" placeholder="如：扎西顿珠" />
        </div>
        <div class="fg-form-field">
          <label>导游类型 *</label>
          <select v-model="publishForm.type">
            <option v-for="t in guideTypes" :key="t" :value="t">{{ t }}</option>
          </select>
        </div>
        <div class="fg-form-field">
          <label>从业年限 *</label>
          <input type="number" v-model.number="publishForm.years" min="0" max="50" />
        </div>
        <div class="fg-form-field">
          <label>服务价格（元/天）*</label>
          <input type="number" v-model.number="publishForm.price" min="1" max="99999" />
        </div>
        <div class="fg-form-field full">
          <label>服务地点 *（可多选，按省份展开）</label>
          <div class="fg-place-groups">
            <details
              v-for="g in placeGroups"
              :key="g.label"
              class="fg-place-group"
              :open="publishForm.places.some(p => g.places.includes(p))"
            >
              <summary>{{ g.label }} <span class="fg-group-count">{{ g.places.length }}</span></summary>
              <div class="fg-choice-chips">
                <button
                  type="button"
                  v-for="p in g.places"
                  :key="p"
                  class="fg-choice-chip"
                  :class="{ active: publishForm.places.includes(p) }"
                  @click="togglePublishPlace(p)"
                >{{ p }}</button>
              </div>
            </details>
          </div>
          <input
            type="text"
            class="fg-custom-place"
            v-model="publishForm.customPlace"
            maxlength="20"
            placeholder="其他地点（选填，如：武功山）"
          />
        </div>
        <div class="fg-form-field full">
          <label>服务语言 *</label>
          <div class="fg-choice-chips">
            <button
              type="button"
              v-for="l in PUBLISH_LANGS"
              :key="l"
              class="fg-choice-chip"
              :class="{ active: publishForm.langs.includes(l) }"
              @click="togglePublishLang(l)"
            >{{ l }}</button>
          </div>
        </div>
        <div class="fg-form-field full">
          <label>擅长标签（选填，多个用逗号分隔）</label>
          <input type="text" v-model="publishForm.tags" maxlength="200" placeholder="如：高海拔专家,急救认证,露营达人" />
        </div>
        <div class="fg-form-field full">
          <label>服务简介 *</label>
          <textarea v-model="publishForm.intro" rows="3" maxlength="500" placeholder="介绍你的户外经验、擅长线路与服务特色"></textarea>
        </div>
        <div class="fg-form-field full">
          <label>头像底色</label>
          <div class="fg-color-options">
            <button
              type="button"
              v-for="c in PUBLISH_COLORS"
              :key="c"
              class="fg-color-dot"
              :class="{ active: publishForm.color === c }"
              :style="{ background: c }"
              :title="c"
              @click="publishForm.color = c"
            ></button>
          </div>
        </div>
      </div>
      <p class="fg-form-error" v-if="publishError">{{ publishError }}</p>
      <div class="fg-modal-footer">
        <button class="fg-cancel-btn" @click="closePublish">取消</button>
        <button class="fg-submit-btn" @click="submitPublish">确认发布</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import {
  publishOpen, publishForm, publishError, guideTypes, placeGroups,
  PUBLISH_COLORS, PUBLISH_LANGS,
  closePublish, togglePublishPlace, togglePublishLang, submitPublish,
} from '@/stores/appState'
</script>
