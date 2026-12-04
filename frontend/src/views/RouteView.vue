<script setup>
import MenuPlaceholder from '@/components/MenuPlaceholder.vue'
const page = {
  "icon": "🗺️",
  "title": "户外路线",
  "desc": "精选徒步、登山与露营线路库",
  "features": [
    "线路榜单",
    "轨迹下载",
    "难度分级",
    "实况点评"
  ]
}
</script>

<template>
  <MenuPlaceholder v-bind="page" />
</template>
