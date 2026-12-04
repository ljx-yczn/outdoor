<script setup>
import MenuPlaceholder from '@/components/MenuPlaceholder.vue'
const page = {
  "icon": "🏆",
  "title": "户外达人",
  "desc": "达人榜单、实战攻略与经验分享",
  "features": [
    "达人榜单",
    "装备测评",
    "路线攻略",
    "社区问答"
  ]
}
</script>

<template>
  <MenuPlaceholder v-bind="page" />
</template>
