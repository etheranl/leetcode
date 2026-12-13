/**
 * @desc see:https://leetcode.com/problems/alternating-groups-iii/description/
 */

/**
 * @param {number[]} colors
 * @param {number[][]} queries
 * @return {number[]}
 */
var numberOfAlternatingGroups = function(colors, queries) {
  const n = colors.length;
  const col = colors.slice();

  const bit1 = new Int32Array(n + 1);
  const bit2 = new Int32Array(n + 1);
  const setTree = new Int32Array(n + 1);
  let maxBit = 1;
  while ((maxBit << 1) <= n) maxBit <<= 1;

  function bitAdd(tree, i, val) {
    while (i <= n) {
      tree[i] += val;
      i += i & -i;
    }
  }

  function bitSum(tree, i) {
    let s = 0;
    while (i > 0) {
      s += tree[i];
      i -= i & -i;
    }
    return s;
  }

  function kth(k) {
    let idx = 0;
    for (let b = maxBit; b > 0; b >>= 1) {
      const next = idx + b;
      if (next <= n && setTree[next] < k) {
        idx = next;
        k -= setTree[next];
      }
    }
    return idx + 1;
  }

  let totalBreaks = 0;

  function update(i, d) {
    if (d === 1) {
      bitAdd(setTree, i + 1, 1);
      totalBreaks++;
      if (totalBreaks === 1) {
        bitAdd(bit1, n, 1);
        bitAdd(bit2, n, n);
        return;
      }
    }
    if (totalBreaks !== 1) {
      const rank = bitSum(setTree, i + 1);
      const prv = (rank === 1 ? kth(totalBreaks) : kth(rank - 1)) - 1;
      const nxt = (rank === totalBreaks ? kth(1) : kth(rank + 1)) - 1;
      const lOld = (nxt - prv + n - 1) % n + 1;
      const l1 = (i - prv + n) % n;
      const l2 = (nxt - i + n) % n;
      bitAdd(bit1, lOld, -d);
      bitAdd(bit2, lOld, -d * lOld);
      bitAdd(bit1, l1, d);
      bitAdd(bit2, l1, d * l1);
      bitAdd(bit1, l2, d);
      bitAdd(bit2, l2, d * l2);
    }
    if (d === -1) {
      if (totalBreaks === 1) {
        bitAdd(bit1, n, -1);
        bitAdd(bit2, n, -n);
      }
      bitAdd(setTree, i + 1, -1);
      totalBreaks--;
    }
  }

  for (let i = 0; i < n; i++) {
    if (col[i] === col[(i + 1) % n]) {
      update(i, 1);
    }
  }

  const res = [];
  for (let qIdx = 0; qIdx < queries.length; qIdx++) {
    const q = queries[qIdx];
    if (q[0] === 1) {
      const l = q[1];
      if (totalBreaks === 0) {
        res.push(n);
      } else {
        const cnt = bitSum(bit1, n) - bitSum(bit1, l - 1);
        const sum = bitSum(bit2, n) - bitSum(bit2, l - 1);
        res.push(sum - (l - 1) * cnt);
      }
    } else {
      const i = q[1];
      const c = q[2];
      if (col[i] === c) continue;
      col[i] = c;
      const prev = (i - 1 + n) % n;
      const next = (i + 1) % n;
      update(prev, col[i] === col[prev] ? 1 : -1);
      update(i, col[i] === col[next] ? 1 : -1);
    }
  }
  return res;
};
