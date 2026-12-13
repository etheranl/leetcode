/**
 * @desc see:https://leetcode.com/problems/number-of-provinces/description/
 */

/**
 * @param {number[][]} isConnected
 * @return {number}
 */
var findCircleNum = function (isConnected) {
  const n = isConnected.length, seen = new Array(n).fill(false);
  let provinces = 0;
  for (let i = 0; i < n; i++) {
    if (seen[i]) continue;
    provinces++;
    seen[i] = true;
    const stack = [i];
    while (stack.length) {
      const city = stack.pop();
      for (let j = 0; j < n; j++) {
        if (!isConnected[city][j] || seen[j]) continue;
        seen[j] = true;
        stack.push(j);
      }
    }
  }
  return provinces;
};
