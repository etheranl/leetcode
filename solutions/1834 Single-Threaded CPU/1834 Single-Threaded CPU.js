/**
 * @desc see:https://leetcode.com/problems/single-threaded-cpu/description/
 */

/**
 * @param {number[][]} tasks
 * @return {number[]}
 */
var getOrder = function(tasks) {
  const indexedTasks = tasks.map(([enqueue, process], index) => ({ enqueue, process, index }))
    .sort((a, b) => a.enqueue - b.enqueue);

  const result = [];
  const availableTasks = new _PQ((a, b) => a.process - b.process || a.index - b.index);
  let currentTime = indexedTasks[0].enqueue;
  let taskIndex = 0;

  while (result.length < tasks.length) {
    while (taskIndex < tasks.length && indexedTasks[taskIndex].enqueue <= currentTime) {
      availableTasks.push(indexedTasks[taskIndex]);
      taskIndex++;
    }

    if (availableTasks.size() > 0) {
      const task = availableTasks.pop();
      result.push(task.index);
      currentTime += task.process;
    } else {
      currentTime = indexedTasks[taskIndex].enqueue;
    }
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
