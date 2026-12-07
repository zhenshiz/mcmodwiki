<script setup>
import { computed, nextTick, ref, useId, watch } from 'vue'
import BaseArrayInspector from './BaseArrayInspector.vue'
import Button from '@/components/Button.vue'
import Input from '@/components/form/Input.vue'
import Autocomplete from '@/components/form/Autocomplete.vue'
import { t } from '@/languages/index.js'

const props = defineProps({
  modelValue: Array,
  label: String,
  fieldLabel: String,
  multiline: Boolean,
  dataSource: String,
  options: Array,
})
const emit = defineEmits(['update:modelValue'])
const dialog = ref(null)
const draft = ref(null)
const titleId = useId()
const hintId = useId()
const items = computed(() => Array.isArray(props.modelValue) ? props.modelValue : [])
const listText = computed(() =>
  items.value.map(item => String(item ?? '').replace(/\r\n?/g, '\n')).join('\n')
)
const hasMultilineItem = computed(() => items.value.some(item => /[\r\n]/.test(item)))

async function openEditor() {
  draft.value = listText.value
  await nextTick()
  dialog.value?.showModal()
}

function apply() {
  const text = draft.value.replace(/\r\n?/g, '\n')
  if (text !== listText.value) {
    emit('update:modelValue', text === '' ? [] : text.split('\n'))
  }
  dialog.value.close()
}

watch(items, () => dialog.value?.close(), { deep: 1 })
</script>

<template>
  <BaseArrayInspector
    :model-value="modelValue"
    :label="label"
    default-value=""
    @update:modelValue="emit('update:modelValue', $event)"
  >
    <template #actions>
      <button type="button" aria-haspopup="dialog" class="text-xs text-ui-link hover:underline" @click="openEditor">
        {{ t('按行编辑') }}
      </button>
      <dialog v-if="draft !== null" ref="dialog" :aria-labelledby="titleId" :aria-describedby="hintId"
        class="mc-panel fixed inset-0 m-auto w-[720px] max-w-[92vw] max-h-[90vh] overflow-auto text-ui-text backdrop:bg-black/45"
        @close="draft = null" @keydown.stop @keydown.ctrl.s.prevent="apply" @keydown.meta.s.prevent="apply">
        <div class="border-b border-ui-line px-5 py-3">
          <h2 :id="titleId" class="text-base font-bold">{{ fieldLabel || label || t('按行编辑') }}</h2>
        </div>
        <div class="p-5">
          <label :id="hintId" class="block text-sm">
            {{ t('每行一项，空行保留为空字符串。') }}
            <textarea v-model="draft" autofocus rows="12" spellcheck="false"
              class="mt-2 block w-full resize-y border border-ui-line bg-ui-inset p-3 font-mono text-sm leading-6 text-ui-text focus:outline-ui-link"></textarea>
          </label>
          <p v-if="hasMultilineItem" class="mt-2 text-xs text-ui-muted">{{ t('列表中已有包含换行的项，修改后确认会将这些行拆为独立项。') }}</p>
        </div>
        <div class="flex justify-end gap-3 px-5 pb-4">
          <Button @click="dialog.close()">{{ t('取消') }}</Button>
          <Button variant="primary" @click="apply">{{ t('确定') }}</Button>
        </div>
      </dialog>
    </template>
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
