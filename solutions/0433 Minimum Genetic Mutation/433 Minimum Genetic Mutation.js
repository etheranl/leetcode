/**
 * @desc see:https://leetcode.com/problems/minimum-genetic-mutation/description/
 */

/**
 * @param {string} startGene
 * @param {string} endGene
 * @param {string[]} bank
 * @return {number}
 */
var minMutation = function (startGene, endGene, bank) {
  const pool = new Set(bank);
  if (!pool.has(endGene)) return -1;
  let level = [startGene], steps = 0;
  while (level.length) {
    const next = [];
    for (const gene of level) {
      if (gene === endGene) return steps;
      for (let i = 0; i < gene.length; i++) {
        for (const ch of 'ACGT') {
          const candidate = gene.slice(0, i) + ch + gene.slice(i + 1);
          if (pool.delete(candidate)) next.push(candidate);
        }
      }
    }
    level = next;
    steps++;
  }
  return -1;
};
