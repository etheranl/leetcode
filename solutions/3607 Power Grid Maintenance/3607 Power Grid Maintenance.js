/**
 * @desc see:https://leetcode.com/problems/power-grid-maintenance/description/
 */

/**
 * @param {number} c
 * @param {number[][]} connections
 * @param {number[][]} queries
 * @return {number[]}
 */
var processQueries = function(c, connections, queries) {
  const parent = new Int32Array(c + 1);
  const size = new Int32Array(c + 1);
  for (let i = 1; i <= c; i++) {
    parent[i] = i;
    size[i] = 1;
  }

  const find = (x) => {
    while (parent[x] !== x) {
      parent[x] = parent[parent[x]];
      x = parent[x];
    }
    return x;
  };

  for (const [u, v] of connections) {
    let pu = find(u);
    let pv = find(v);
    if (pu === pv) continue;
    if (size[pu] < size[pv]) {
      const tmp = pu;
      pu = pv;
      pv = tmp;
    }
    parent[pv] = pu;
    size[pu] += size[pv];
  }

  const comp = new Array(c + 1);
  for (let i = 1; i <= c; i++) {
    const root = find(i);
    if (!comp[root]) comp[root] = [];
    comp[root].push(i);
  }

  const ptr = new Int32Array(c + 1);
  const offline = new Uint8Array(c + 1);
  const ans = [];

  for (const [type, x] of queries) {
    if (type === 2) {
      offline[x] = 1;
    } else {
      if (!offline[x]) {
        ans.push(x);
      } else {
        const root = find(x);
        const list = comp[root];
        let p = ptr[root];
        while (p < list.length && offline[list[p]]) p++;
        ptr[root] = p;
        ans.push(p < list.length ? list[p] : -1);
      }
    }
  }
  return ans;
};
