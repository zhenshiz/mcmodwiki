import { getBezierPath, getStraightPath, Position } from '@vue-flow/core'

function distance(a, b) {
  return Math.hypot(b[0] - a[0], b[1] - a[1])
}

function along(a, b, fraction) {
  return [a[0] + (b[0] - a[0]) * fraction, a[1] + (b[1] - a[1]) * fraction]
}

function polylineRoute(points, toCanvas, style) {
  const corners = points.filter((point, index) => index === 0 || distance(points[index - 1], point) > 0)
  const lengths = corners.slice(1).map((point, index) => distance(corners[index], point))
  let half = lengths.reduce((total, length) => total + length, 0) / 2
  let center = corners[0]
  for (const [index, length] of lengths.entries()) {
    if (half <= length) {
      center = along(corners[index], corners[index + 1], half / length)
      break
    }
    half -= length
  }

  const join = style === 'octilinear' ? 'L' : 'Q'
  const maxCut = style === 'octilinear' ? 40 : style === 'orthogonal' ? 8 : 0
  let path = `M ${toCanvas(corners[0])}`
  for (let index = 1; index < corners.length - 1; index++) {
    const point = corners[index]
    const cut = Math.min(maxCut, lengths[index - 1] / 2, lengths[index] / 2)
    if (!cut) {
      path += ` L ${toCanvas(point)}`
      continue
    }
    const before = along(point, corners[index - 1], cut / lengths[index - 1])
    const after = along(point, corners[index + 1], cut / lengths[index])
    path += ` L ${toCanvas(before)} ${join}`
    if (join === 'Q') path += ` ${toCanvas(point)}`
    path += ` ${toCanvas(after)}`
  }
  if (corners.length > 1) path += ` L ${toCanvas(corners.at(-1))}`
  return [path, ...toCanvas(center)]
}

export function storyWirePath(edge, style = 'default', loop = false) {
  if (style === 'straight' && !loop) return getStraightPath(edge)

  // 把出线方向映射到 x 轴。横向与纵向端口沿用同一套路由规则。
  const vertical = edge.sourcePosition === Position.Bottom || edge.sourcePosition === Position.Top
  const sign = edge.sourcePosition === Position.Top || edge.sourcePosition === Position.Left ? -1 : 1
  const fromCanvas = (x, y) => vertical ? [sign * y, x] : [sign * x, y]
  const toCanvas = ([x, y]) => vertical ? [y, sign * x] : [sign * x, y]
  const [x, y] = fromCanvas(edge.sourceX, edge.sourceY)
  const [tx, ty] = fromCanvas(edge.targetX, edge.targetY)
  const backwards = tx <= x
  const clearance = vertical ? 155 : 105
  const around = loop || (backwards && Math.abs(y - ty) < clearance)
  const lane = around ? Math.min(y, ty) - clearance : (y + ty) / 2

  if (style === 'default' || style === 'curved') {
    if (around) {
      const jog = style === 'curved' ? 80 : 65
      const path = `M ${toCanvas([x, y])} C ${toCanvas([x + jog, y])} ${toCanvas([x + jog, lane])} ${toCanvas([x, lane])}`
        + ` L ${toCanvas([tx, lane])} C ${toCanvas([tx - jog, lane])} ${toCanvas([tx - jog, ty])} ${toCanvas([tx, ty])}`
      return [path, ...toCanvas([(x + tx) / 2, lane])]
    }
    if (style === 'default') return getBezierPath(edge)
    const tangent = Math.min(180, Math.max(36, Math.hypot(tx - x, ty - y) * 0.65))
    const path = `M ${toCanvas([x, y])} C ${toCanvas([x + tangent, y])} ${toCanvas([tx - tangent, ty])} ${toCanvas([tx, ty])}`
    return [path, ...toCanvas([(x + tx) / 2, (y + ty) / 2])]
  }

  const middle = (x + tx) / 2
  const bends = backwards || loop
    ? [[x + 38, y], [x + 38, lane], [tx - 38, lane], [tx - 38, ty]]
    : [[middle, y], [middle, ty]]
  return polylineRoute([[x, y], ...bends, [tx, ty]], toCanvas, style)
}
