<script setup>
import MenuPlaceholder from '@/components/MenuPlaceholder.vue'
const page = {
  "icon": "👥",
  "title": "团队活动",
  "desc": "企业团建与组队出行的定制服务",
  "features": [
    "团建方案",
    "多人报名",
    "领队配置",
    "定制行程"
  ]
}
</script>

<template>
  <MenuPlaceholder v-bind="page" />
</template>
