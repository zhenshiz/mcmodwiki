<script setup>
import BaseArrayInspector from './BaseArrayInspector.vue'
import Input from '@/components/form/Input.vue'
import Autocomplete from '@/components/form/Autocomplete.vue'
import { t } from '@/languages/index.js'

defineProps({
  modelValue: Array,
  label: String,
  multiline: Boolean,
  dataSource: String,
  options: Array,
})
const emit = defineEmits(['update:modelValue'])
</script>

<template>
  <BaseArrayInspector
    :model-value="modelValue"
    :label="label"
    default-value=""
    @update:modelValue="emit('update:modelValue', $event)"
  >
    <template #item="{ item, update }">
      <Autocomplete v-if="dataSource"
        :model-value="item" :data-source="dataSource" :options="options"
        @update:modelValue="update" />
      <textarea v-else-if="multiline" rows="1" :value="item" :placeholder="t('请输入文本...')"
        class="block w-full resize-y border border-ui-line bg-ui-surface p-2 font-mono text-xs text-ui-text"
        @input="update($event.target.value)"></textarea>
      <Input v-else
        :model-value="item"
        @update:modelValue="update"
        :placeholder="t('请输入文本...')"
        class="w-full text-xs"
      />
    </template>
  </BaseArrayInspector>
</template>
