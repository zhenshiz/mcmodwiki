import { AutoClean } from '@/assets/generator/class'
import { EditorTypes } from '@/assets/generator/editorType'
import { BaseRenderEvent, Component, Portrait, PortraitRenderEvent } from './chatboxTheme.js'
import {
  autoCompleteDataSources,
  eventType,
  renderEventTrigger
} from '@/assets/more/chatbox/enumTypes.js'
import { useChatBoxEditorStore } from '@/stores/index.js'
import { t } from '@/languages/index.js'

//对话框
export class DialogueDialogBox extends AutoClean {
  constructor() {
    super()
    this.name = ''
    this.text = ''
  }

  static {
    DialogueDialogBox.defineField('name', {
      label: t('名称'),
      type: EditorTypes.MINECRAFT_TEXT,
      props: { dataSource: autoCompleteDataSources.TRANSLATABLE_KEYS }
    })
    DialogueDialogBox.defineField('text', {
      label: t('对话内容'),
      type: EditorTypes.MINECRAFT_TEXT,
      props: { dataSource: autoCompleteDataSources.TRANSLATABLE_KEYS, defaultTypewriter: true }
    })
  }
}

//点击事件
export class Click extends AutoClean {
  constructor() {
    super()
    this.type = ''
    this.value = []
  }

  static {
    Click.defineField('type', {
      label: t('点击事件类型'),
      type: EditorTypes.SELECT,
      props: { options: eventType.values() }
    })
    Click.defineField('value', {
      label: t('事件参数'), type: EditorTypes.STRING_ARR, props: { multiline: true },
      showIf: model => !['PLAY_SOUND', 'PLAY_VOICE', 'STOP_SOUND'].includes(String(model.type).toUpperCase())
    })
    Click.defineField('sound_value', {
      modelKey: 'value', label: t('事件参数'), type: EditorTypes.STRING_ARR,
      props: { dataSource: autoCompleteDataSources.SOUND },
      showIf: model => ['PLAY_SOUND', 'PLAY_VOICE', 'STOP_SOUND'].includes(String(model.type).toUpperCase())
    })
  }
}

//选项
export class DialogueOption extends AutoClean {
  constructor() {
    super()
    this.text = ''
    this.isLock = false
    this.unlockCommand = []
    this.next = ''
    this.tooltip = ''

    this.click = new Click()
  }

  static {
    DialogueOption.defineField('text', {
      label: t('选项内容'),
      type: EditorTypes.MINECRAFT_TEXT,
      props: { dataSource: autoCompleteDataSources.TRANSLATABLE_KEYS }
    })
    DialogueOption.defineField('isLock', { label: t('是否锁定'), type: EditorTypes.SWITCH })
    DialogueOption.defineField('unlockCommand', {
      label: t('解锁指令'),
      type: EditorTypes.STRING_ARR,
      props: { multiline: true },
      tips: t('例如: execute if score @s ...')
    })
    DialogueOption.defineField('next', {
      label: t('跳转对话'),
      type: EditorTypes.INPUT,
      tips: t('填数字为当前分组对应序号的对话，字符串是跳转到对应的分组，不填默认下一句话，this留在当前对话')
    })
    DialogueOption.defineField('tooltip', { label: t('悬浮提示'), type: EditorTypes.INPUT })
    DialogueOption.defineField('click', {
      label: t('点击事件'),
      type: EditorTypes.OBJECT,
      props: { clazz: Click }
    })
  }
}

export class DialogueOptionList extends AutoClean{
  constructor(){
    super()

    this.options = []
  }

  static {
    DialogueOptionList.defineField('options', {
      label: t('选项配置'),
      type: EditorTypes.OBJECT_ARR,
      props: {
        itemLabel: t('选项'),
        itemConstructor: DialogueOption,
        displayTemplate: (item)=> useChatBoxEditorStore().getTranslatableLabel(item.text)
      }
    })
  }

  toJSON() {
    return this.options
  }
}

//视频
export class DialogueVideo extends Component {
  constructor() {
    super()
    this.x = 0
    this.y = 0
    this.width = 100
    this.height = 100
    this.renderOrder = -1

    this.path = ''
    this.canControl = true
    this.canSkip = true
    this.loop = false
    this.removeOnEnd = true
    this.removeOnNext = true
  }

  static {
    DialogueVideo.defineField('path', {
      label: t('视频路径'),
      type: EditorTypes.INPUT,
      tips: t('相对于 .minecraft 文件夹或绝对路径')
    })
    DialogueVideo.defineField('canControl', { label: t('允许控制'), type: EditorTypes.SWITCH })
    DialogueVideo.defineField('canSkip', { label: t('允许跳过'), type: EditorTypes.SWITCH })
    DialogueVideo.defineField('loop', { label: t('循环播放'), type: EditorTypes.SWITCH })
    DialogueVideo.defineField('removeOnEnd', { label: t('播放结束时移除视频'), type: EditorTypes.SWITCH })
    DialogueVideo.defineField('removeOnNext', { label: t('进入下一句时移除视频'), type: EditorTypes.SWITCH })
  }
}

// 覆盖立绘
export class DialogueReplacePortrait extends Portrait {
  constructor() {
    super()
    this.type = null
    this.texture = null
    this.hoverTexture = null
    this.itemCount = null
    this.customItemData = null
    this.animation = null
    this.loop = false
    this.customAnimation = null
    this.attachment = null
    this.x = null
    this.y = null
    this.width = null
    this.height = null
    this.scale = null
    this.alignX = null
    this.alignY = null
    this.renderOrder = null
    this.brightness = null
    this.opacity = null
    this.angle = null
    this.hidden = false
    this.renderEvents = null

    this.id = ''
    this.replace = false
  }

  static {
    DialogueReplacePortrait.defineOverride('renderEvents', {
      props: { itemConstructor: PortraitRenderEvent }
    })
    DialogueReplacePortrait.defineField('id', {
      label: t('立绘 ID'),
      type: EditorTypes.AUTOCOMPLETE,
      props: { dataSource: autoCompleteDataSources.PORTRAIT }
    })

    DialogueReplacePortrait.defineField('replace', {
      label: t('覆盖模式'),
      type: EditorTypes.SWITCH,
      tips: t('开启后，将替换掉场上同 ID 的旧立绘，而不是添加新立绘')
    })
  }
}

export class DialoguePortrait extends AutoClean {
  constructor() {
    super()
    this.portrait = []
    this.renderEvents = []
  }

  static {
    DialoguePortrait.defineField('portrait', {
      label: t('立绘列表'),
      type: EditorTypes.ANY_ARR,
      props: {
        types: [{
          value: 'string',
          editorType: EditorTypes.AUTOCOMPLETE,
          props: { dataSource: autoCompleteDataSources.PORTRAIT }
        }, 'object'],
        objectConstructor: DialogueReplacePortrait,
        displayTemplate: '{id}'
      }
    })
    DialoguePortrait.defineField('renderEvents', {
      label: t('渲染事件'),
      type: EditorTypes.OBJECT_ARR,
      props: {
        itemConstructor: PortraitRenderEvent,
        itemLabel: t('渲染事件'),
        displayTemplate: (item) => {
          const triggerEnum = renderEventTrigger('portrait')
          const tLabel = triggerEnum.getLabel(item.trigger) || item.trigger || t('未选择时机')
          const eLabel = eventType.getLabel(item.type) || item.type || t('未选择类型')
          return `${tLabel.value} -> ${eLabel.value}`
        }
      }
    })
  }

  toJSON() {
    return this.portrait
  }
}

// 单帧对话 (Dialogues)
export class DialogueFrame extends AutoClean {
  constructor() {
    super()
    this._editorId = globalThis.crypto?.randomUUID?.()
      || `dialogue-frame-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`
    this.dialogBox = new DialogueDialogBox()
    this.portrait = new DialoguePortrait()
    this.options = new DialogueOptionList()
    this.video = new DialogueVideo()

    this.sound = ''
    this.bgm = ''
    this.stayTick = 0
    this.command = []
    this.backgroundImage = null

    this.clearOldPortrait = true
    this.removePortrait = []
    this.renderEvents = []
  }

  static {
    DialogueFrame.defineField('sound', {
      label: t('播放音效'),
      type: EditorTypes.AUTOCOMPLETE,
      props: { dataSource: autoCompleteDataSources.SOUND }
    })
    DialogueFrame.defineField('bgm', {
      label: t('背景音乐'),
      type: EditorTypes.AUTOCOMPLETE,
      props: { dataSource: autoCompleteDataSources.SOUND }
    })
    DialogueFrame.defineField('stayTick', {
      label: t('强制玩家在该对话停留时长'),
      type: EditorTypes.NUMBER_INPUT,
      props: { min: -2147483648, max: 2147483647, precision: 0 },
      tips: t('单位为游戏刻。0 表示无需等待，正数为最短等待时间。填负数（如 -1）可阻止点击空白处进入下一句，仍可通过选项或立绘的点击事件跳转。')
    })
    DialogueFrame.defineField('command', {
      label: t('执行指令'),
      type: EditorTypes.STRING_ARR,
      props: { multiline: true },
      tips: t('每项填写一条指令，按列表顺序执行。')
    })
    DialogueFrame.defineField('backgroundImage', {
      label: t('背景图片'),
      type: EditorTypes.AUTOCOMPLETE,
      props: { dataSource: autoCompleteDataSources.TEXTURE, placeholder: 'chatbox:textures/gui/dialogue.png' }
    })

    // === 立绘控制 ===
    DialogueFrame.defineField('clearOldPortrait', { label: t('清除旧立绘'), type: EditorTypes.SWITCH })
    DialogueFrame.defineField('removePortrait', {
      label: t('移除指定立绘'),
      type: EditorTypes.STRING_ARR,
      tips: t('输入要移除的立绘 ID')
    })

    DialogueFrame.defineField('renderEvents', {
      label: t('渲染事件'),
      type: EditorTypes.OBJECT_ARR,
      props: {
        itemConstructor: BaseRenderEvent,
        itemLabel: t('渲染事件'),
        displayTemplate: (item) => {
          const triggerEnum = renderEventTrigger('portrait')
          const tLabel = triggerEnum.getLabel(item.trigger) || item.trigger || t('未选择时机')
          const eLabel = eventType.getLabel(item.type) || item.type || t('未选择类型')
          return `${tLabel.value} -> ${eLabel.value}`
        }
      }
    })
  }
}

//对话文件
export class ChatBoxDialogues extends AutoClean {
  constructor() {
    super()
    //全局设置
    this.$introduce = null
    this.isEsc = true
    this.isPause = true
    this.isHistoricalSkip = true
    this.hideGui = false
    this.isScreen = null
    this.theme = null
    this.animationFPS = 60
    this.autoPlayTick = 20
    this.maxTriggerCount = -1
    this.criteria = null

    this.dialogues = {}
  }

  static {
    ChatBoxDialogues.defineField('$introduce', {
      label: t('标识'),
      type: EditorTypes.INPUT,
      tips: t('纯装饰作用，仅提供建议填写')
    })
    ChatBoxDialogues.defineField('isEsc', { label: t('允许 ESC 跳过'), type: EditorTypes.SWITCH })
    ChatBoxDialogues.defineField('isPause', { label: t('对话时暂停游戏'), type: EditorTypes.SWITCH })
    ChatBoxDialogues.defineField('isHistoricalSkip', {
      label: t('允许历史回溯'),
      type: EditorTypes.SWITCH
    })
    ChatBoxDialogues.defineField('hideGui', {
      label: t('对话时隐藏 HUD'),
      type: EditorTypes.SWITCH,
      tips: t('打开对话时隐藏游戏 HUD，关闭对话后恢复之前的显示状态。')
    })
    ChatBoxDialogues.defineField('isScreen', { label: t('是否为屏幕主题'), type: EditorTypes.SWITCH })
    ChatBoxDialogues.defineField('theme', {
      label: t('绑定的主题文件'),
      type: EditorTypes.AUTOCOMPLETE,
      props: { dataSource: autoCompleteDataSources.THEME },
      tips: t('进入对话时会自动设置为这个主题')
    })
    ChatBoxDialogues.defineField('animationFPS', {
      label: t('动画 FPS'),
      type: EditorTypes.NUMBER_INPUT
    })
    ChatBoxDialogues.defineField('autoPlayTick', {
      label: t('自动播放间隔 (Tick)'),
      type: EditorTypes.NUMBER_INPUT
    })
    ChatBoxDialogues.defineField('maxTriggerCount', {
      label: t('最大触发次数'),
      type: EditorTypes.NUMBER_INPUT,
      tips: t('-1 为无限')
    })
    ChatBoxDialogues.defineField('criteria', {
      label: t('进度触发条件'),
      type: EditorTypes.INPUT,
      tips: t('JSON 格式的进度触发器')
    })
  }
}
