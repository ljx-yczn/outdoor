<template>
  <div class="menu-placeholder">
    <div class="ph-icon">{{ icon }}</div>
    <h2>{{ title }}</h2>
    <p class="ph-desc">{{ desc }}</p>
    <div class="ph-features">
      <span v-for="f in features" :key="f" class="ph-feature">{{ f }}</span>
    </div>
    <div class="ph-status">功能建设中，敬请期待</div>
  </div>
</template>

<script setup>
defineProps({
  icon: { type: String, default: '🧭' },
  title: { type: String, required: true },
  desc: { type: String, default: '' },
  features: { type: Array, default: () => [] },
})
</script>

<style scoped>
.menu-placeholder {
  background: #fff;
  border-radius: 12px;
  padding: 56px 32px;
  text-align: center;
  min-height: 420px;
}
.ph-icon { font-size: 56px; line-height: 1; margin-bottom: 18px; }
.menu-placeholder h2 { font-size: 24px; color: #333; margin-bottom: 10px; }
.ph-desc { font-size: 14px; color: #888; margin-bottom: 24px; }
.ph-features { display: flex; flex-wrap: wrap; justify-content: center; gap: 10px; margin-bottom: 28px; }
.ph-feature {
  padding: 7px 16px;
  border-radius: 18px;
  background: #f0f6ff;
  color: #2577e3;
  font-size: 13px;
}
.ph-status { font-size: 13px; color: #bbb; }
</style>
