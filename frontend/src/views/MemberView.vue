<script setup>
import MenuPlaceholder from '@/components/MenuPlaceholder.vue'
const page = {
  "icon": "👑",
  "title": "会员权益",
  "desc": "会员专属折扣、优先预约与出行保障",
  "features": [
    "装备折扣",
    "优先预约",
    "专属客服",
    "积分兑换"
  ]
}
</script>

<template>
  <MenuPlaceholder v-bind="page" />
</template>
