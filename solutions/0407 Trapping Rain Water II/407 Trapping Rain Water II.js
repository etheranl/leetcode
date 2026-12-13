/**
 * @desc see:https://leetcode.com/problems/trapping-rain-water-ii/description/
 */

/**
 * @param {number[][]} heightMap
 * @return {number}
 */
var trapRainWater = function (heightMap) {
  const m = heightMap.length, n = heightMap[0].length;
  if (m < 3 || n < 3) return 0;
  const seen = Array.from({ length: m }, () => new Array(n).fill(false));
  const heap = new Heap((a, b) => a[0] - b[0]);
  for (let r = 0; r < m; r++) {
    for (let c = 0; c < n; c++) {
      if (r === 0 || c === 0 || r === m - 1 || c === n - 1) {
        heap.push([heightMap[r][c], r, c]);
        seen[r][c] = true;
      }
    }
  }
  let water = 0;
  while (heap.size) {
    const [h, r, c] = heap.pop();
    for (const [dr, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const nr = r + dr, nc = c + dc;
      if (nr < 0 || nc < 0 || nr >= m || nc >= n || seen[nr][nc]) continue;
      seen[nr][nc] = true;
      water += Math.max(0, h - heightMap[nr][nc]);
      heap.push([Math.max(h, heightMap[nr][nc]), nr, nc]);
    }
  }
  return water;
};

class Heap {
  constructor(compare) {
    this.items = [];
    this.compare = compare;
  }

  get size() {
    return this.items.length;
  }

  peek() {
    return this.items[0];
  }

  push(value) {
    const items = this.items;
    let i = items.push(value) - 1;
    while (i > 0) {
      const parent = (i - 1) >> 1;
      if (this.compare(items[i], items[parent]) >= 0) break;
      [items[i], items[parent]] = [items[parent], items[i]];
      i = parent;
    }
  }

  pop() {
    const items = this.items, top = items[0], last = items.pop();
    if (items.length) {
      items[0] = last;
      let i = 0;
      while (true) {
        const l = 2 * i + 1, r = l + 1;
        let best = i;
        if (l < items.length && this.compare(items[l], items[best]) < 0) best = l;
        if (r < items.length && this.compare(items[r], items[best]) < 0) best = r;
        if (best === i) break;
        [items[i], items[best]] = [items[best], items[i]];
        i = best;
      }
    }
    return top;
  }
}
