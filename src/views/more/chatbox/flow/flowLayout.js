export function storyNodeSize(kind) {
  return { width: 244, height: kind === 'frame' ? 185 : 145 }
}

export function gridLayout(nodes) {
  const columns = Math.ceil(Math.sqrt(nodes.length))
  const columnWidth = nodes.reduce((max, node) => Math.max(max, node.width), 0) + 100
  const rowHeight = nodes.reduce((max, node) => Math.max(max, node.height), 0) + 55
  return new Map(nodes.map((node, index) => [node.id, {
    x: (index % columns) * columnWidth,
    y: Math.floor(index / columns) * rowHeight,
  }]))
}

export async function calculateFlowLayout(elk, children, edges, algorithm, direction) {
  if (algorithm === 'grid' || children.length < 2) return gridLayout(children)

  const nodeIds = new Set(children.map(node => node.id))
  const links = edges.filter(edge => nodeIds.has(edge.source) && nodeIds.has(edge.target)
    && (algorithm !== 'force' || edge.source !== edge.target))
  if (algorithm === 'force' && !links.length) return gridLayout(children)

  const layoutOptions = algorithm === 'force'
    ? { 'elk.algorithm': 'force', 'elk.spacing.nodeNode': '45', 'elk.force.iterations': '120', 'elk.randomSeed': '1' }
    : {
        'elk.algorithm': 'layered', 'elk.direction': direction,
        'elk.spacing.nodeNode': '55', 'elk.layered.spacing.nodeNodeBetweenLayers': '100',
        'elk.layered.nodePlacement.strategy': 'NETWORK_SIMPLEX',
      }
  const result = await elk.layout({ id: 'root', layoutOptions, children,
    edges: links.map(edge => ({ id: edge.id, sources: [edge.source], targets: [edge.target] })) })
  return new Map(result.children.map(node => [node.id, { x: node.x, y: node.y }]))
}

// 新节点沿用当前布局的建议位置，遇到已摆放的卡片时移到下方。
export function preserveFlowPositions(children, positions, saved) {
  const occupied = children.filter(node => saved[node.id]).map(node => ({ ...node, ...saved[node.id] }))
  if (!occupied.length) return positions

  const result = new Map(occupied.map(node => [node.id, saved[node.id]]))
  const gap = 24
  for (const node of children) {
    if (result.has(node.id)) continue
    const { x, y } = positions.get(node.id)
    const column = occupied.filter(other => x < other.x + other.width + gap && x + node.width + gap > other.x)
    const collides = column.some(other => y < other.y + other.height + gap && y + node.height + gap > other.y)
    const position = { x, y: collides ? Math.max(...column.map(other => other.y + other.height + gap)) : y }
    result.set(node.id, position)
    occupied.push({ ...node, ...position })
  }
  return result
}
