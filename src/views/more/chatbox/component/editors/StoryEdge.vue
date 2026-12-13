<script setup>
import { computed } from 'vue'
import { BaseEdge } from '@vue-flow/core'
import { storyWirePath } from '../../flow/wirePaths.js'

const props = defineProps({
  id: { type: String, required: true }, sourceX: Number, sourceY: Number,
  targetX: Number, targetY: Number, sourcePosition: String, targetPosition: String,
  source: String, target: String, wireStyle: String,
  markerEnd: String, label: [String, Number], style: Object, data: Object
})
const route = computed(() => storyWirePath(props, props.wireStyle, props.source === props.target))
</script>

<template>
  <BaseEdge :id="id" :class="{ 'runtime-edge': data?.runtimeNext }" :path="route[0]" :label-x="route[1]" :label-y="route[2]" :label="label" :marker-end="markerEnd" :style="data?.runtimeNext ? { ...style, strokeWidth: 4 } : style" :interaction-width="24" />
</template>
