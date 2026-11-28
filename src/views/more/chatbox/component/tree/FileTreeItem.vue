<script setup>
import { computed } from 'vue'
import { Icon } from '@iconify/vue'

const props = defineProps({
  node: { type: Object, required: true },
  collapsedFolders: { type: Set, required: true },
  level: { type: Number, default: 0 },
  selectedPath: { type: String, default: '' }
})

const emit = defineEmits(['toggle', 'select', 'select-any'])
const isOpen = computed(() => props.node.isFolder && !props.collapsedFolders.has(props.node.path))

// 缩进计算
const indentStyle = computed(() => ({
  paddingLeft: `${props.level * 12 + 12}px`
}))

// 图标逻辑
const iconName = computed(() => {
  if (props.node.isFolder) {
    return isOpen.value ? 'lucide:folder-open' : 'lucide:folder'
  }
  // 根据我们的解析类型返回图标
  if (props.node.type === 'theme') return 'lucide:palette' // 主题文件
  if (props.node.type === 'dialogue') return 'lucide:message-square-more' // 对话文件
  return 'lucide:file'
})

const iconColor = computed(() => {
  if (props.node.isFolder) return 'text-yellow-500'
  if (props.node.type === 'theme') return 'text-purple-400'
  if (props.node.type === 'dialogue') return 'text-blue-400'
  return 'text-gray-400'
})

const handleClick = () => {
  emit('select-any', props.node)
  if (props.node.isFolder) {
    emit('toggle', props.node)
  } else {
    emit('select', props.node)
  }
}
</script>

<template>
  <div>
    <button
      type="button"
      class="flex w-full items-center py-1 text-left cursor-pointer select-none hover:bg-ui-inset transition-colors text-sm border-l-2 border-transparent"
      :class="{ 'bg-ui-inset border-ui-link': selectedPath === node.path }"
      :style="indentStyle"
      :aria-expanded="node.isFolder ? isOpen : undefined"
      @click="handleClick"
    >
      <Icon
        v-if="node.isFolder"
        icon="lucide:chevron-right"
        class="w-3 h-3 mr-1 text-ui-muted transition-transform duration-200 shrink-0"
        :class="{ 'rotate-90': isOpen }"
      />
      <span v-else class="w-4 h-4 shrink-0" />

      <Icon :icon="iconName" class="w-4 h-4 mr-2 shrink-0" :class="iconColor" />

      <span class="truncate text-ui-text" :title="node.path"
            :class="{ 'text-ui-text font-medium': selectedPath === node.path }">
        {{ node.name }}
      </span>
    </button>

    <div v-if="isOpen">
      <FileTreeItem
        v-for="child in node.children"
        :key="child.path"
        :node="child"
        :collapsed-folders="collapsedFolders"
        :level="level + 1"
        :selected-path="selectedPath"
        @toggle="emit('toggle', $event)"
        @select="emit('select', $event)"
        @select-any="emit('select-any', $event)"
      />
    </div>
  </div>
</template>
