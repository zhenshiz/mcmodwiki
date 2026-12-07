// 保留引号、复合标签和列表中的分号，只拆开顶层的旧式分隔符。
export function splitCommands(value) {
  const commands = []
  let start = 0, depth = 0, quote = '', escaped = false
  for (let i = 0; i < value.length; i++) {
    const c = value[i]
    if (quote) {
      if (escaped) escaped = false
      else if (c === '\\') escaped = true
      else if (c === quote) quote = ''
    } else if (c === '"' || c === "'") quote = c
    else if ('{['.includes(c)) depth++
    else if ('}]'.includes(c)) depth = Math.max(0, depth - 1)
    else if (c === ';' && depth === 0) { commands.push(value.slice(start, i)); start = i + 1 }
  }
  commands.push(value.slice(start))
  return commands
}

const usesSemicolons = (key, eventType) =>
  key === 'command' || (key === 'value' && String(eventType).toUpperCase() !== 'MVEL')

export function toStringList(value, key, eventType) {
  if (value == null || value === '') return []
  if (typeof value !== 'string') return value
  const parts = splitCommands(value)
  if (usesSemicolons(key, eventType)) return parts
  // 游戏直接拼接条件和 MVEL 片段，分隔符属于原表达式。
  return parts.map((part, index) => index < parts.length - 1 ? part + ';' : part).filter(Boolean)
}

// 与模组的 JsonArrayMerge 一致，条件和 MVEL 代码片段自行携带空格与分号。
export function stringListParts(value, key, eventType) {
  const separate = usesSemicolons(key, eventType)
  return value.map((item, index) =>
    separate && index < value.length - 1 && !item.endsWith(';') ? item + ';' : item
  )
}

export function joinStringList(value, key, eventType) {
  if (!Array.isArray(value) || !value.every(item => typeof item === 'string')) return value
  return stringListParts(value, key, eventType).join('')
}

// 文件和调试协议传 JSON 文本，预览协议传对象。只在副本上合并游戏模型中的字符串字段。
export function gameModelContent(content, kind) {
  const asText = typeof content === 'string'
  const model = JSON.parse(asText ? content : JSON.stringify(content))
  const list = value => Array.isArray(value) ? value : []
  let changed = false

  function merge(owner, key) {
    const value = owner?.[key]
    if (!Array.isArray(value)) return
    const joined = joinStringList(value, key, owner.type)
    if (typeof joined === 'string') {
      owner[key] = joined
      changed = true
    }
  }

  function mergeEvents(component) {
    for (const event of list(component?.renderEvents)) {
      merge(event, 'condition')
      merge(event, 'value')
    }
  }

  if (kind === 'dialogue') {
    for (const frames of Object.values(model?.dialogues ?? {})) {
      for (const frame of list(frames)) {
        merge(frame, 'command')
        mergeEvents(frame)
        mergeEvents(frame?.video)
        for (const portrait of list(frame?.portrait)) mergeEvents(portrait)
        for (const option of list(frame?.options)) {
          merge(option, 'unlockCommand')
          merge(option?.click, 'value')
        }
      }
    }
  } else if (kind === 'theme') {
    for (const key of ['dialogBox', 'option', 'keyPrompt']) mergeEvents(model?.[key])
    for (const portrait of Object.values(model?.portrait ?? {})) mergeEvents(portrait)
    for (const button of list(model?.functionalButton)) mergeEvents(button)
  }

  if (!changed) return content
  return asText ? JSON.stringify(model, null, 2) : model
}
