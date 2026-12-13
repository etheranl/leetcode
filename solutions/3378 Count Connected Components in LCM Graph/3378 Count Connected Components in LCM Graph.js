/**
 * @desc see:https://leetcode.com/problems/count-connected-components-in-lcm-graph/description/
 */

/**
 * @param {number[]} nums
 * @param {number} threshold
 * @return {number}
 */
var countComponents = function(nums, threshold) {
  const parent = new Int32Array(threshold + 1);
  const rank = new Uint8Array(threshold + 1);
  for (let i = 0; i <= threshold; i++) parent[i] = i;

  function find(x) {
    while (parent[x] !== x) {
      parent[x] = parent[parent[x]];
      x = parent[x];
    }
    return x;
  }

  function union(a, b) {
    a = find(a);
    b = find(b);
    if (a === b) return;
    if (rank[a] < rank[b]) {
      parent[a] = b;
    } else if (rank[a] > rank[b]) {
      parent[b] = a;
    } else {
      parent[b] = a;
      rank[a]++;
    }
  }

  let isolated = 0;
  for (let i = 0; i < nums.length; i++) {
    const num = nums[i];
    if (num > threshold) {
      isolated++;
      continue;
    }
    for (let j = num * 2; j <= threshold; j += num) {
      union(num, j);
    }
  }

  const seen = new Uint8Array(threshold + 1);
  let comps = isolated;
  for (let i = 0; i < nums.length; i++) {
    const num = nums[i];
    if (num <= threshold) {
      const r = find(num);
      if (!seen[r]) {
        seen[r] = 1;
        comps++;
      }
    }
  }
  return comps;
};
