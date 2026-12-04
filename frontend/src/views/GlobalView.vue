<script setup>
import MenuPlaceholder from '@/components/MenuPlaceholder.vue'
const page = {
  "icon": "🌍",
  "title": "全球户外",
  "desc": "境外热门户外目的地与行程灵感",
  "features": [
    "境外线路",
    "签证贴士",
    "装备建议",
    "最佳季节"
  ]
}
</script>

<template>
  <MenuPlaceholder v-bind="page" />
</template>
