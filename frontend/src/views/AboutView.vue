<script setup>
import MenuPlaceholder from '@/components/MenuPlaceholder.vue'
const page = {
  "icon": "ℹ️",
  "title": "关于我们",
  "desc": "了解 Outdoor Partner 平台与联系方式",
  "features": [
    "平台介绍",
    "安全理念",
    "合作联系",
    "服务条款"
  ]
}
</script>

<template>
  <MenuPlaceholder v-bind="page" />
</template>
