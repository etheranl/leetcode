/**
 * @desc see:https://leetcode.com/problems/maximum-number-of-points-from-grid-queries/description/
 */

/**
 * @param {number[][]} grid
 * @param {number[]} queries
 * @return {number[]}
 */
var maxPoints = function(grid, queries) {
  const rows = grid.length;
  const cols = grid[0].length;
  const result = new Array(queries.length);
  const sortedQueries = queries
    .map((value, index) => ({ value, index }))
    .sort((a, b) => a.value - b.value);
  const directions = [[1, 0], [0, 1], [-1, 0], [0, -1]];
  const queue = _minPQ(([row, col]) => grid[row][col]);
  const visited = new Set();

  queue.enqueue([0, 0]);
  visited.add('0,0');

  let queryIndex = 0;
  let points = 0;
  while (queue.size()) {
    const [row, col] = queue.dequeue();
    const currentValue = grid[row][col];
    while (queryIndex < sortedQueries.length && currentValue >= sortedQueries[queryIndex].value) {
      result[sortedQueries[queryIndex].index] = points;
      queryIndex++;
    }
    if (queryIndex === sortedQueries.length) break;
    points++;
    for (const [rowOffset, colOffset] of directions) {
      const nextRow = row + rowOffset;
      const nextCol = col + colOffset;
      const positionKey = `${nextRow},${nextCol}`;
      if (nextRow >= 0 && nextRow < rows && nextCol >= 0 && nextCol < cols
          && !visited.has(positionKey)) {
        visited.add(positionKey);
        queue.enqueue([nextRow, nextCol]);
      }
    }
  }
  while (queryIndex < sortedQueries.length) {
    result[sortedQueries[queryIndex].index] = points;
    queryIndex++;
  }

  return result;
};

class _PQ {
  constructor(cmp) {
    this._h = [];
    this._c = typeof cmp === 'function' ? cmp : (cmp && cmp.compare) ? cmp.compare : (a, b) => a - b;
  }
  size() { return this._h.length; }
  isEmpty() { return this._h.length === 0; }
  front() { return this._h[0]; }
  back() { return this._h[this._h.length - 1]; }
  clear() { this._h.length = 0; }
  toArray() { return this._h.slice(); }
  push(v) { return this.enqueue(v); }
  pop() { return this.dequeue(); }
  enqueue(v) {
    const h = this._h, c = this._c;
    let i = h.push(v) - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (c(h[i], h[p]) >= 0) break;
      [h[i], h[p]] = [h[p], h[i]];
      i = p;
    }
    return this;
  }
  dequeue() {
    const h = this._h, c = this._c;
    if (!h.length) return undefined;
    const top = h[0], last = h.pop();
    if (h.length) {
      h[0] = last;
      let i = 0;
      while (true) {
        const l = i * 2 + 1, r = l + 1;
        let b = i;
        if (l < h.length && c(h[l], h[b]) < 0) b = l;
        if (r < h.length && c(h[r], h[b]) < 0) b = r;
        if (b === i) break;
        [h[i], h[b]] = [h[b], h[i]];
        i = b;
      }
    }
    return top;
  }
}
function _minPQ(fn) { return new _PQ((a, b) => fn(a) - fn(b)); }
