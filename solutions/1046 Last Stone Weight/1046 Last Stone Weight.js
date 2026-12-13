/**
 * @desc see:https://leetcode.com/problems/last-stone-weight/description/
 */

/**
 * @param {number[]} stones
 * @return {number}
 */
var lastStoneWeight = function(stones) {
  const heap = stones.sort((a, b) => b - a);

  while (heap.length > 1) {
    const heaviest = heap.shift();
    const secondHeaviest = heap.shift();
    if (heaviest !== secondHeaviest) {
      heap.push(heaviest - secondHeaviest);
      heap.sort((a, b) => b - a);
    }
  }

  return heap.length ? heap[0] : 0;
};
