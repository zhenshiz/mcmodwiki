<script setup>
import { computed, ref } from 'vue'
import { useChatBoxEditorStore, usePageStore } from '@/stores'
import Dropdown from '@/components/Dropdown.vue'
import { Icon } from '@iconify/vue'

import Modal from '@/components/Modal.vue'
import Button from '@/components/Button.vue'
import ShowJsonCopy from './ShowJsonCopy.vue'
import { usePrompt } from '@/components/register/usePrompt.js'
import Autocomplete from '@/components/form/Autocomplete.vue'
import Input from '@/components/form/Input.vue'
import { useMessage } from '@/components/register/useMessage.js'
import MarkDownReadOnly from '@/components/markdown/MarkDownReadOnly.vue'
import { t } from '@/languages/index.js'
import { shortcutUtil } from '@/utils/shortcutUtil.js'
import GameConnection from './GameConnection.vue'
import { CHATBOX_VERSION } from '@/assets/info/mod.js'

const store = useChatBoxEditorStore()
const pageStore = usePageStore()
const prompt = usePrompt()
const message = useMessage()

const primaryKey = shortcutUtil.getPrimaryModifierKeyLabel()
const saveShortcutLabel = `${shortcutUtil.getPrimaryModifierKeyLabel()}+S`

// === 状态定义 ===
const translatableVisible = ref(false)
const translatableSearch = ref('')
const languageJson = ref()
const isDragOver = ref(false)
const jsonViewVisible = ref(false)

// === 计算属性 ===
const langOptions = computed(() => {
  return store.translatableKeyColumns.map(i => {
    return { label: i, value: i }
  })
})

const currentJsonString = computed(() => {
  if (!store.currentModel) return ''
  return `<pre language="json" isclosed="false"><code class="language-json">${JSON.stringify(store.currentModel, null, 2)}</code></pre>
<p></p>`
})

// === 方法 ===

// 打开翻译管理
const openTranslatableModal = () => {
  translatableVisible.value = true
}

// 打开JSON预览
const handleViewJson = () => {
  jsonViewVisible.value = true
}

// 添加语言列
const addLang = () => {
  prompt.openInput({
    title: t('添加语言列'),
    message: t('请输入语言代码 (如 ja_jp)'),
    onPositiveClick: (value) => {
      store.addColumn(value)
    }
  })
}

// 读取 JSON 文件辅助函数
async function readJsonFile(file, resultObj) {
  try {
    const text = await file.text()
    const data = JSON.parse(text)
    const langCode = file.name.replace(/\.json$/i, '')
    resultObj[langCode] = data
  } catch {
    message.error(t('读取文件 {} 失败', file.name))
  }
}

// 文件导入逻辑 (点击导入)
const loadFiles = async () => {
  try {
    const handles = await window.showOpenFilePicker({
      multiple: true,
      types: [{ description: 'JSON Files', accept: { 'application/json': ['.json'] } }]
    })
    const results = {}
    for (const handle of handles) {
      const file = await handle.getFile()
      await readJsonFile(file, results)
    }
    store.loadFromJson(results)
    message.success(t('导入成功'))
  } catch (err) {
    if (err.name !== 'AbortError') console.error(err)
  }
}

// 拖拽导入逻辑
const onDragOver = (e) => {
  e.preventDefault()
  isDragOver.value = true
}
const onDragLeave = () => (isDragOver.value = false)
const onDrop = async (e) => {
  e.preventDefault()
  isDragOver.value = false
  const files = [...e.dataTransfer.files].filter((f) => f.name.endsWith('.json'))
  if (!files.length) return
  const results = {}
  for (const file of files) {
    await readJsonFile(file, results)
  }
  store.loadFromJson(results)
  message.success(t('成功导入 {} 个语言文件', files.length))
}

// 保存项目
const handleSave = async () => {
  await store.saveProject()
}
</script>

<template>
  <div class="flex items-center px-2 select-none text-xs font-medium text-ui-text">
    <div class="mr-4 flex items-center gap-2 text-ui-link font-bold">
      <Icon icon="lucide:box" width="16" />
      <span>ChatBox</span>
    </div>

    <div class="flex items-center">

      <Dropdown placement="bottom-start" :offset="4">
        <template #trigger>
          <div class="menu-item">{{ t('文件') }}</div>
        </template>
        <div class="flex flex-col py-1 min-w-[180px]">

          <button class="menu-action" @click="handleViewJson" :disabled="!store.currentModel">
            <div class="flex items-center gap-2">
              <Icon icon="lucide:file-code" width="14" />
              <span>{{ t('查看JSON') }}</span>
            </div>
          </button>

          <div class="border-t border-ui-line/50 my-1"></div>

          <button class="menu-action" @click="handleSave" :disabled="!store.currentFile">
            <div class="flex items-center gap-2">
              <Icon icon="lucide:save" width="14" />
              <span>{{ t('保存') }}</span>
            </div>
            <span class="shortcut">{{ saveShortcutLabel }}</span>
          </button>
        </div>
      </Dropdown>

      <Dropdown placement="bottom-start" :offset="4">
        <template #trigger>
          <div class="menu-item">{{ t('编辑') }}</div>
        </template>
        <div class="flex flex-col py-1 min-w-[180px]">
          <button class="menu-action" :disabled="!store.canUndo" @click="store.undo">
            <span class="flex items-center gap-2"><Icon icon="lucide:undo-2" width="14" />{{ t('撤销') }}</span><span class="shortcut">{{ primaryKey }}+Z</span>
          </button>
          <button class="menu-action" :disabled="!store.canRedo" @click="store.redo">
            <span class="flex items-center gap-2"><Icon icon="lucide:redo-2" width="14" />{{ t('重做') }}</span><span class="shortcut">{{ primaryKey }}+Y</span>
          </button>
          <div class="border-t border-ui-line/50 my-1"></div>
          <button class="menu-action" :disabled="!store.canCopyPortrait" @click="store.copyPortrait()">
            <span class="flex items-center gap-2"><Icon icon="lucide:copy" width="14" />{{ t('复制立绘') }}</span><span class="shortcut">{{ primaryKey }}+C</span>
          </button>
          <button class="menu-action" :disabled="!store.canPastePortrait" @click="store.pastePortrait">
            <span class="flex items-center gap-2"><Icon icon="lucide:clipboard-paste" width="14" />{{ t('粘贴立绘') }}</span><span class="shortcut">{{ primaryKey }}+V</span>
          </button>
          <div class="border-t border-ui-line/50 my-1"></div>
          <button class="menu-action" @click="openTranslatableModal">
            <div class="flex items-center gap-2">
              <Icon icon="material-symbols:translate" width="14" />
              <span>{{ t('管理翻译键...') }}</span>
            </div>
          </button>
        </div>
      </Dropdown>

      <Dropdown trigger="hover" placement="bottom-start" :offset="4">
        <template #trigger>
          <div class="menu-item">{{ t('帮助') }}</div>
        </template>
        <div class="p-2 w-[200px]">
          <div class="text-xs text-ui-muted mb-2">{{ t('关于 ChatBox Editor') }}</div>
          <div class="text-[10px] text-ui-muted">
            {{ t('这是一个用于 Minecraft ChatBox Mod 的可视化配置编辑器。') }}
            <br>{{ t('编辑器对应模组版本v{}', CHATBOX_VERSION) }}
          </div>
        </div>
      </Dropdown>

    </div>

    <div class="flex-1"></div>
    <GameConnection />
    <a href="/" class="menu-item flex items-center gap-1.5"><Icon icon="lucide:arrow-left" width="13" />{{ t('返回首页') }}</a>
    <button type="button" class="menu-item" :aria-label="pageStore.isDark ? t('切换到亮色主题') : t('切换到暗色主题')" @click="pageStore.isDark = !pageStore.isDark"><Icon :icon="pageStore.isDark ? 'lucide:moon' : 'lucide:sun'" width="15" /></button>

    <Modal v-model:show="translatableVisible" :title="t('翻译键')" width="60%">
      <div class="flex flex-col gap-3 p-3 w-full text-ui-text dark:text-ui-text">

        <div class="flex flex-row gap-4 items-center">
          <Input v-model="translatableSearch"
                 default-model="search"
                 :placeholder="t('搜索 Key...')"
                 class="flex-1" />
          <Button @click="store.addRow()" is-toggle-color>
            <Icon icon="lucide:plus" width="14" class="mr-1" />
            {{ t('添加 Key') }}
          </Button>
          <Button @click="addLang" is-toggle-color>
            <Icon icon="lucide:globe" width="14" class="mr-1" />
            {{ t('添加语言') }}
          </Button>

          <ShowJsonCopy :value="store.getTranslatableJSON(languageJson)">
            <template #footer>
              <Autocomplete class="max-w-[100px]" v-model="languageJson"
                            :options="langOptions" :placeholder="t('选择语言导出')" clearable />
            </template>
          </ShowJsonCopy>

          <div
            class="flex items-center justify-center border-2 border-dashed border-ui-line dark:border-ui-line rounded-none cursor-pointer px-4 py-2 gap-2 hover:text-ui-link hover:border-ui-link transition-all text-ui-muted"
            :class="{ 'upload-drag': isDragOver }"
            @click="loadFiles"
            @dragover="onDragOver"
            @dragleave="onDragLeave"
            @drop="onDrop"
          >
            <div class="flex flex-row items-center gap-2">
              <Icon width="18" icon="material-symbols:upload" />
              <span class="whitespace-nowrap text-xs">{{ t('导入') }}</span>
            </div>
          </div>
        </div>

        <div
          class="flex flex-col gap-3 border-t border-ui-line dark:border-ui-line pt-3"
          style="max-height: calc(80vh - 200px); overflow-y: auto;"
          @wheel.stop
        >
          <div
            v-for="(row, rowIndex) in store.translatableKeyRows.filter(r =>
              !translatableSearch || r.key.includes(translatableSearch)
            )"
            :key="rowIndex"
            class="border border-ui-line dark:border-ui-line rounded-none p-3 bg-ui-surface dark:bg-ui-inset"
          >
            <div class="flex flex-row justify-between items-center mb-3 pb-2 border-b border-ui-line dark:border-ui-line">
              <div class="font-bold text-sm flex flex-row w-full items-center gap-2">
                <span class="text-ui-link whitespace-nowrap text-xs uppercase font-mono bg-ui-secondary/10 px-1.5 py-0.5 rounded-none">Key</span>
                <Input v-model="row.key" class="flex-1 font-mono text-sm"
                       :placeholder="t('输入翻译键名 (例如: item.sword.name)')" />
              </div>
              <button
                class="ml-2 text-ui-muted hover:text-red-500 hover:bg-red-500/10 p-1.5 rounded-none transition-colors"
                @click="store.removeRow(rowIndex)">
                <Icon icon="lucide:trash-2" width="16" />
              </button>
            </div>

            <div class="flex flex-col gap-2 pl-2">
              <div
                v-for="(langCode, colIndex) in store.translatableKeyColumns"
                :key="colIndex"
                class="flex flex-row items-center gap-2"
              >
                <div class="min-w-[60px] text-right font-mono text-xs text-ui-muted">{{ langCode }}：</div>
                <Input
                  v-model="row.value[colIndex]"
                  class="flex-1 text-xs"
                  :placeholder="t('输入 {} 对应的内容',langCode)"
                />
                <button
                  class="text-ui-muted hover:text-red-500 hover:bg-red-500/10 p-1.5 rounded-none transition-colors"
                  @click="store.removeColumn(colIndex)"
                >
                  <Icon icon="lucide:x" width="14" />
                </button>
              </div>
            </div>
          </div>

          <div v-if="store.translatableKeyRows.length === 0" class="text-center text-ui-muted py-8 text-xs">
            {{ t('暂无翻译数据，请添加 Key 或导入文件') }}
          </div>
        </div>
      </div>
    </Modal>

    <Modal v-model:show="jsonViewVisible" :title="t('JSON预览')" width="60%">
      <MarkDownReadOnly :content="currentJsonString"></MarkDownReadOnly>
    </Modal>

  </div>
</template>

<style scoped>
.menu-item {
  @apply px-3 py-1.5 hover:bg-ui-inset rounded-none cursor-pointer transition-colors;
}

.menu-action {
  @apply flex items-center justify-between px-4 py-1.5 text-left hover:bg-ui-surface dark:hover:bg-ui-inset transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-ui-text dark:text-ui-text w-full;
}

.menu-action .shortcut {
  @apply text-[10px] text-ui-muted ml-4;
}
</style>
