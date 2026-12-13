/**
 * @desc see:https://leetcode.com/problems/minimum-amount-of-damage-dealt-to-bob/description/
 */

/**
 * @param {number} power
 * @param {number[]} damage
 * @param {number[]} health
 * @return {number}
 */
var minDamage = function(power, damage, health) {
  const n = health.length;
  const hits = new Int32Array(n);
  const idxs = new Array(n);
  for (let i = 0; i < n; i++) {
    hits[i] = Math.floor((health[i] + power - 1) / power);
    idxs[i] = i;
  }
  idxs.sort((a, b) => hits[a] * damage[b] - hits[b] * damage[a]);

  let res = 0n;
  let t = 0n;
  for (let i = 0; i < n; i++) {
    const idx = idxs[i];
    t += BigInt(hits[idx]);
    res += t * BigInt(damage[idx]);
  }
  return Number(res);
};
