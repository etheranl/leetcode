/**
 * @desc see:https://leetcode.com/problems/block-placement-queries/description/
 */

/**
 * @param {number[][]} queries
 * @return {boolean[]}
 */
var getResults = function(queries) {
  let m = 0;
  for (let i = 0; i < queries.length; i++) {
    if (queries[i][1] > m) m = queries[i][1];
  }

  const size = m + 1;
  const isObs = new Uint8Array(size + 1);
  isObs[0] = 1;
  isObs[size] = 1;
  for (let i = 0; i < queries.length; i++) {
    if (queries[i][0] === 1) isObs[queries[i][1]] = 1;
  }

  const prevObs = new Int32Array(size + 1);
  const nextObs = new Int32Array(size + 1);
  const parent = new Int32Array(size + 1);
  const bit = new Int32Array(size + 1);

  function bitUpdate(x, v) {
    while (x <= size) {
      if (v > bit[x]) bit[x] = v;
      x += x & -x;
    }
  }

  function bitQuery(x) {
    let mx = 0;
    while (x > 0) {
      if (bit[x] > mx) mx = bit[x];
      x -= x & -x;
    }
    return mx;
  }

  function find(x) {
    while (parent[x] !== x) {
      parent[x] = parent[parent[x]];
      x = parent[x];
    }
    return x;
  }

  let last = 0;
  parent[0] = 0;
  for (let i = 1; i <= size; i++) {
    if (isObs[i]) {
      prevObs[i] = last;
      nextObs[last] = i;
      bitUpdate(i, i - last);
      parent[i] = i;
      last = i;
    } else {
      parent[i] = last;
    }
  }

  const ans = [];
  for (let i = queries.length - 1; i >= 0; i--) {
    const q = queries[i];
    const x = q[1];
    if (q[0] === 1) {
      const p = prevObs[x];
      const nx = nextObs[x];
      bitUpdate(nx, nx - p);
      nextObs[p] = nx;
      prevObs[nx] = p;
      parent[x] = p;
    } else {
      const p = find(x);
      ans.push(bitQuery(p) >= q[2] || x - p >= q[2]);
    }
  }
  ans.reverse();
  return ans;
};
