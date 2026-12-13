/**
 * @desc see:https://leetcode.com/problems/freedom-trail/description/
 */

/**
 * @param {string} ring
 * @param {string} key
 * @return {number}
 */
var findRotateSteps = function (ring, key) {
  const n = ring.length, positions = new Map();
  for (let i = 0; i < n; i++) {
    if (!positions.has(ring[i])) positions.set(ring[i], []);
    positions.get(ring[i]).push(i);
  }
  let states = new Map([[0, 0]]);
  for (const ch of key) {
    const next = new Map();
    for (const pos of positions.get(ch)) {
      let best = Infinity;
      for (const [from, cost] of states) {
        const diff = Math.abs(pos - from);
        best = Math.min(best, cost + Math.min(diff, n - diff) + 1);
      }
      next.set(pos, best);
    }
    states = next;
  }
  return Math.min(...states.values());
};
