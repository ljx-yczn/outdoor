<script setup>
import MenuPlaceholder from '@/components/MenuPlaceholder.vue'
const page = {
  "icon": "🤖",
  "title": "AI路线规划",
  "desc": "根据体能、天数与偏好，智能生成个性化户外路线",
  "features": [
    "智能排线",
    "难度评估",
    "补给点推荐",
    "天气适配"
  ]
}
</script>

<template>
  <MenuPlaceholder v-bind="page" />
</template>
