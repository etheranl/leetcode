/**
 * @desc see:https://leetcode.com/problems/range-xor-queries-with-subarray-reversals/description/
 */

var getResults = function(nums, queries) {
  const n = nums.length;
  const val = new Int32Array(n + 1);
  const xorSum = new Int32Array(n + 1);
  const prior = new Int32Array(n + 1);
  const sz = new Int32Array(n + 1);
  const left = new Int32Array(n + 1);
  const right = new Int32Array(n + 1);
  const rev = new Uint8Array(n + 1);

  let seed = 2463534242;
  const nextRand = () => {
    seed ^= seed << 13;
    seed ^= seed >>> 17;
    seed ^= seed << 5;
    return seed;
  };

  const pull = (t) => {
    if (t) {
      sz[t] = 1 + sz[left[t]] + sz[right[t]];
      xorSum[t] = val[t] ^ xorSum[left[t]] ^ xorSum[right[t]];
    }
  };

  const push = (t) => {
    if (t && rev[t]) {
      rev[t] = 0;
      const tmp = left[t];
      left[t] = right[t];
      right[t] = tmp;
      if (left[t]) rev[left[t]] ^= 1;
      if (right[t]) rev[right[t]] ^= 1;
    }
  };

  const heapify = (t) => {
    while (t) {
      let mx = t;
      const l = left[t];
      const r = right[t];
      if (l && prior[l] > prior[mx]) mx = l;
      if (r && prior[r] > prior[mx]) mx = r;
      if (mx === t) break;
      const tmp = prior[t];
      prior[t] = prior[mx];
      prior[mx] = tmp;
      t = mx;
    }
  };

  const build = (lo, hi) => {
    if (lo > hi) return 0;
    const mid = (lo + hi) >> 1;
    const id = mid + 1;
    val[id] = nums[mid];
    xorSum[id] = nums[mid];
    prior[id] = nextRand();
    sz[id] = 1;
    left[id] = build(lo, mid - 1);
    right[id] = build(mid + 1, hi);
    heapify(id);
    pull(id);
    return id;
  };

  const merge = (a, b) => {
    if (!a || !b) return a || b;
    if (prior[a] > prior[b]) {
      push(a);
      right[a] = merge(right[a], b);
      pull(a);
      return a;
    }
    push(b);
    left[b] = merge(a, left[b]);
    pull(b);
    return b;
  };

  const split = (t, k) => {
    if (!t) return [0, 0];
    push(t);
    const ls = sz[left[t]];
    if (k <= ls) {
      const [a, b] = split(left[t], k);
      left[t] = b;
      pull(t);
      return [a, t];
    }
    const [a, b] = split(right[t], k - ls - 1);
    right[t] = a;
    pull(t);
    return [t, b];
  };

  let root = build(0, n - 1);
  const res = [];
  for (let i = 0; i < queries.length; i++) {
    const q = queries[i];
    if (q[0] === 1) {
      const [t1, t23] = split(root, q[1]);
      const [t2, t3] = split(t23, 1);
      val[t2] = q[2];
      pull(t2);
      root = merge(merge(t1, t2), t3);
    } else if (q[0] === 2) {
      const [t1, t23] = split(root, q[1]);
      const [t2, t3] = split(t23, q[2] - q[1] + 1);
      res.push(xorSum[t2]);
      root = merge(merge(t1, t2), t3);
    } else {
      const [t1, t23] = split(root, q[1]);
      const [t2, t3] = split(t23, q[2] - q[1] + 1);
      if (t2) rev[t2] ^= 1;
      root = merge(merge(t1, t2), t3);
    }
  }
  return res;
};
