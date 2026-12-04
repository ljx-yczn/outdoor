<script setup>
import MenuPlaceholder from '@/components/MenuPlaceholder.vue'
const page = {
  "icon": "📍",
  "title": "活动地图",
  "desc": "查看附近户外活动、营地与补给点分布",
  "features": [
    "附近活动",
    "营地标注",
    "水源点位",
    "轨迹叠加"
  ]
}
</script>

<template>
  <MenuPlaceholder v-bind="page" />
</template>
