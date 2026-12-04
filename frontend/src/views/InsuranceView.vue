<script setup>
import MenuPlaceholder from '@/components/MenuPlaceholder.vue'
const page = {
  "icon": "💰",
  "title": "户外保险",
  "desc": "为高风险户外运动提供专属保障方案",
  "features": [
    "意外保障",
    "紧急救援",
    "行程取消",
    "在线理赔"
  ]
}
</script>

<template>
  <MenuPlaceholder v-bind="page" />
</template>
