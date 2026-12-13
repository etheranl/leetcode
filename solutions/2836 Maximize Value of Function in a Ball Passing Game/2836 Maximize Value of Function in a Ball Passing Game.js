/**
 * @desc see:https://leetcode.com/problems/maximize-value-of-function-in-a-ball-passing-game/description/
 */

/**
 * @param {number[]} receiver
 * @param {number} k
 * @return {number}
 */
var getMaxFunctionValue = function(receiver, k) {
  const n = receiver.length;
  const pos = new Int32Array(n);
  const sum = new Float64Array(n);
  let jump = new Int32Array(n);
  let jumpSum = new Float64Array(n);
  let nextJump = new Int32Array(n);
  let nextSum = new Float64Array(n);

  for (let i = 0; i < n; i++) {
    pos[i] = i;
    sum[i] = i;
    jump[i] = receiver[i];
    jumpSum[i] = receiver[i];
  }

  let rem = k;
  while (rem > 0) {
    if (rem % 2 === 1) {
      for (let i = 0; i < n; i++) {
        const p = pos[i];
        sum[i] += jumpSum[p];
        pos[i] = jump[p];
      }
    }
    rem = Math.floor(rem / 2);
    if (rem > 0) {
      for (let i = 0; i < n; i++) {
        const mid = jump[i];
        nextJump[i] = jump[mid];
        nextSum[i] = jumpSum[i] + jumpSum[mid];
      }
      let tmpJ = jump;
      jump = nextJump;
      nextJump = tmpJ;
      let tmpS = jumpSum;
      jumpSum = nextSum;
      nextSum = tmpS;
    }
  }

  let ans = 0;
  for (let i = 0; i < n; i++) {
    if (sum[i] > ans) ans = sum[i];
  }
  return ans;
};
