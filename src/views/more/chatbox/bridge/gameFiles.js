import { gameModelContent } from '../text/stringLists.js'

// 可编辑游戏资源通过服务端资源 ID 标识。
export function gameFileTree(files = [], serverSession = '') {
  const roots = []
  const folders = new Map()
  for (const file of files) {
    if (!['dialogue', 'theme'].includes(file.kind) || !file.resourceId?.includes(':')) continue
    const [namespace, name] = file.resourceId.split(':')
    const path = `${namespace}/chatbox/${file.kind === 'dialogue' ? 'dialogues' : 'theme'}/${name}.json`
    const parts = path.split('/')
    let children = roots
    let parent = ''
    for (const segment of parts.slice(0, -1)) {
      const key = parent ? `${parent}/${segment}` : segment
      let node = folders.get(key)
      if (!node) {
        node = { name: segment, path: key, isFolder: true, game: true, children: [] }
        folders.set(key, node); children.push(node)
      }
      children = node.children; parent = key
    }
    children.push({ ...file, name: parts.at(-1), path, type: file.kind, isFolder: false, game: true, serverSession })
  }
  return roots
}

export function gameFileRequest(file, serverSession) {
  if (!serverSession || file.serverSession !== serverSession) throw new Error('游戏连接已变化，请重新读取文件')
  return { kind: file.kind, resourceId: file.resourceId, serverSession }
}

function isLegacyStringListError(message) {
  const match = /Expected (?:STRING|a string) but was BEGIN_ARRAY at (?:line \d+ column \d+ )?path (\$[^\r\n]*)/.exec(message)
  if (!match) return false
  const path = match[1].trimEnd()
  return /^\$\.dialogues\..*\[\d+\]\.(?:command|options\[\d+\]\.(?:unlockCommand|click\.value))$/.test(path)
    || /\.renderEvents\[\d+\]\.(?:condition|value)$/.test(path)
}

export async function writeGameFile(request, payload) {
  const write = content => request('files.write', { ...payload, content }, 120000)
  try {
    return await write(payload.content)
  } catch (error) {
    // 旧版在写盘前用 Gson 直接校验 String 字段。仅在收到这类明确拒绝时，使用同一 revision 重试。
    if (!isLegacyStringListError(error.message)) throw error
    const content = gameModelContent(payload.content, payload.kind)
    if (content === payload.content) throw error
    return write(content)
  }
}

export function isLegacyDialogueTextError(message) {
  return /Expected STRING but was BEGIN_(?:OBJECT|ARRAY) at path \$\.dialogues\.[^\r\n]*\[\d+\]\.(?:dialogBox\.(?:name|text)|options\[\d+\]\.text)\s*$/.test(message)
}
