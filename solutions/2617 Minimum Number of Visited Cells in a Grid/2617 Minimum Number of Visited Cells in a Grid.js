/**
 * @desc see:https://leetcode.com/problems/minimum-number-of-visited-cells-in-a-grid/description/
 */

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
/**
 * @param {number[][]} grid
 * @return {number}
 */
var minimumVisitedCells = function(grid) {
  const m = grid.length;
  const n = grid[0].length;
  const cmp = (a, b) => a[0] - b[0];
  const colHeaps = Array.from({ length: n }, () => new Heap(cmp));

  for (let i = 0; i < m; i++) {
    const rowHeap = new Heap(cmp);
    const row = grid[i];
    for (let j = 0; j < n; j++) {
      let d = i === 0 && j === 0 ? 1 : Infinity;
      while (rowHeap.size && rowHeap.peek()[1] < j) rowHeap.pop();
      if (rowHeap.size && rowHeap.peek()[0] + 1 < d) {
        d = rowHeap.peek()[0] + 1;
      }
      const colHeap = colHeaps[j];
      while (colHeap.size && colHeap.peek()[1] < i) colHeap.pop();
      if (colHeap.size && colHeap.peek()[0] + 1 < d) {
        d = colHeap.peek()[0] + 1;
      }
      if (i === m - 1 && j === n - 1) {
        return d === Infinity ? -1 : d;
      }
      if (d < Infinity && row[j] > 0) {
        rowHeap.push([d, row[j] + j]);
        colHeap.push([d, row[j] + i]);
      }
    }
  }
  return -1;
};
