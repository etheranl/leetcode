/**
 * @desc see:https://leetcode.com/problems/minimum-increments-to-equalize-leaf-paths/description/
 */

/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {number[]} cost
 * @return {number}
 */
var minIncrease = function(n, edges, cost) {
  const adj = Array.from({ length: n }, () => []);
  for (let i = 0; i < edges.length; i++) {
    const u = edges[i][0];
    const v = edges[i][1];
    adj[u].push(v);
    adj[v].push(u);
  }

  const parent = new Int32Array(n).fill(-1);
  const order = new Int32Array(n);
  let head = 0;
  let tail = 0;
  order[tail++] = 0;

  while (head < tail) {
    const u = order[head++];
    const list = adj[u];
    for (let i = 0; i < list.length; i++) {
      const v = list[i];
      if (v === parent[u]) continue;
      parent[v] = u;
      order[tail++] = v;
    }
  }

  const mx = new Float64Array(n);
  let ans = n - 1;
  for (let idx = n - 1; idx >= 0; idx--) {
    const u = order[idx];
    const p = parent[u];
    let best = -1;
    let cnt = 0;
    const list = adj[u];
    for (let i = 0; i < list.length; i++) {
      const v = list[i];
      if (v === p) continue;
      if (mx[v] > best) {
        best = mx[v];
        cnt = 1;
      } else if (mx[v] === best) {
        cnt++;
      }
    }
    if (best !== -1) {
      ans -= cnt;
      mx[u] = best + cost[u];
    } else {
      mx[u] = cost[u];
    }
  }
  return ans;
};
