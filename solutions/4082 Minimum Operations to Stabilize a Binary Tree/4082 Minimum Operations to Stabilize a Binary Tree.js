/**
 * @desc see:https://leetcode.com/problems/minimum-operations-to-stabilize-a-binary-tree/description/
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
var stabilizeBinaryTree = function(root) {
  if (!root) return 0;

  function addLeft(state, x) {
    if (state.right.peek() + state.rightOffset < x) {
      const y = state.right.pop() + state.rightOffset;
      state.cost += x - y;
      state.right.push(x - state.rightOffset);
      x = y;
    }
    state.left.push(x - state.leftOffset);
  }

  function addRight(state, x) {
    if (state.left.peek() + state.leftOffset > x) {
      const y = state.left.pop() + state.leftOffset;
      state.cost += y - x;
      state.left.push(x - state.leftOffset);
      x = y;
    }
    state.right.push(x - state.rightOffset);
  }

  function merge(u, v) {
    if (u.left.size < v.left.size) {
      const tmp = u;
      u = v;
      v = tmp;
    }
    u.cost += v.cost;
    const vLeft = v.left.items;
    const vRight = v.right.items;
    for (let i = 0; i < vLeft.length; i++) {
      addLeft(u, vLeft[i] + v.leftOffset);
    }
    for (let i = 0; i < vRight.length; i++) {
      addRight(u, vRight[i] + v.rightOffset);
    }
    return u;
  }

  const stk = [[root, false]];
  const dp = [];
  while (stk.length > 0) {
    const [node, visited] = stk.pop();
    if (!visited) {
      stk.push([node, true]);
      if (node.right) stk.push([node.right, false]);
      if (node.left) stk.push([node.left, false]);
      continue;
    }
    const left = new Heap((a, b) => b - a);
    const right = new Heap((a, b) => a - b);
    left.push(node.val);
    right.push(node.val);
    let state = { left, right, leftOffset: 0, rightOffset: 0, cost: 0 };
    const childCount = (node.left ? 1 : 0) + (node.right ? 1 : 0);
    for (let i = 0; i < childCount; i++) {
      const child = dp.pop();
      child.leftOffset--;
      child.rightOffset++;
      state = merge(state, child);
    }
    dp.push(state);
  }
  return dp[0].cost;
};
