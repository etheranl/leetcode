/**
 * @desc see:https://leetcode.com/problems/sort-array-by-moving-items-to-empty-space/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var sortArray = function(nums) {
  const n = nums.length;
  const positions = new Array(n);

  for (let i = 0; i < n; i++) {
    positions[nums[i]] = i;
  }

  return Math.min(
    permute([...positions], 0),
    permute([...positions], 1)
  );

  function permute(pos, shift) {
    let count = 0;
    let next = 1;

    while (next < n) {
      if (pos[0] === shift * (n - 1)) {
        while (pos[next] === next - shift) {
          next++;
          if (next === n) return count;
        }
        var targetIndex = next;
      } else {
        var targetIndex = pos[0] + shift;
      }

      [pos[0], pos[targetIndex]] = [pos[targetIndex], pos[0]];
      count++;
    }

    return count;
  }
};
