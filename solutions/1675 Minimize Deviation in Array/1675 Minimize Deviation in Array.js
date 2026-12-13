/**
 * @desc see:https://leetcode.com/problems/minimize-deviation-in-array/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var minimumDeviation = function(nums) {
  const heap = [];
  let minElement = Infinity;

  for (const num of nums) {
    const value = num % 2 ? num * 2 : num;
    heap.push(value);
    minElement = Math.min(minElement, value);
  }

  for (let i = Math.floor(heap.length / 2) - 1; i >= 0; i--) {
    siftDown(i);
  }

  let minDeviation = heap[0] - minElement;

  while (heap[0] % 2 === 0) {
    const maxElement = heap[0];
    heap[0] = maxElement / 2;
    minElement = Math.min(minElement, heap[0]);
    siftDown(0);
    minDeviation = Math.min(minDeviation, heap[0] - minElement);
  }

  return minDeviation;

  function siftDown(index) {
    while (2 * index + 1 < heap.length) {
      let maxChild = 2 * index + 1;
      if (maxChild + 1 < heap.length && heap[maxChild + 1] > heap[maxChild]) {
        maxChild++;
      }
      if (heap[index] < heap[maxChild]) {
        [heap[index], heap[maxChild]] = [heap[maxChild], heap[index]];
        index = maxChild;
      } else {
        break;
      }
    }
  }
};
