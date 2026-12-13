/**
 * @desc see:https://leetcode.com/problems/minimum-threshold-path-with-limited-heavy-edges/description/
 */

/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {number} source
 * @param {number} target
 * @param {number} k
 * @return {number}
 */
var minimumThreshold = function(n, edges, source, target, k) {
  const adj = Array.from({ length: n }, () => []);
  const weightSet = new Set([0]);
  for (let i = 0; i < edges.length; i++) {
    const u = edges[i][0], v = edges[i][1], w = edges[i][2];
    adj[u].push([v, w]);
    adj[v].push([u, w]);
    weightSet.add(w);
  }
  const weights = Array.from(weightSet).sort((a, b) => a - b);
  const dqCap = 4 * edges.length + 8;
  const dq = new Int32Array(dqCap);
  const dist = new Int32Array(n);
  const visited = new Uint8Array(n);

  const check = (t) => {
    dist.fill(k + 1);
    visited.fill(0);
    let head = 2 * edges.length + 4;
    let tail = head;
    dist[source] = 0;
    dq[tail++] = source;
    while (head < tail) {
      const u = dq[head++];
      if (visited[u]) continue;
      visited[u] = 1;
      if (u === target) return true;
      const d = dist[u];
      const neighbors = adj[u];
      for (let i = 0; i < neighbors.length; i++) {
        const v = neighbors[i][0], w = neighbors[i][1];
        const nd = d + (w > t ? 1 : 0);
        if (nd <= k && nd < dist[v]) {
          dist[v] = nd;
          if (w <= t) dq[--head] = v;
          else dq[tail++] = v;
        }
      }
    }
    return false;
  };

  let left = 0, right = weights.length - 1;
  while (left <= right) {
    const mid = (left + right) >> 1;
    if (check(weights[mid])) right = mid - 1;
    else left = mid + 1;
  }
  return left < weights.length ? weights[left] : -1;
};
