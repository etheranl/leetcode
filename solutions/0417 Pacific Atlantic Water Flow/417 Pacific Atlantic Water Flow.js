/**
 * @desc see:https://leetcode.com/problems/pacific-atlantic-water-flow/description/
 */

/**
 * @param {number[][]} heights
 * @return {number[][]}
 */
var pacificAtlantic = function (heights) {
  const m = heights.length, n = heights[0].length;
  const flood = (starts) => {
    const seen = Array.from({ length: m }, () => new Array(n).fill(false));
    const stack = [];
    for (const [r, c] of starts) {
      if (seen[r][c]) continue;
      seen[r][c] = true;
      stack.push([r, c]);
    }
    while (stack.length) {
      const [r, c] = stack.pop();
      for (const [dr, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const nr = r + dr, nc = c + dc;
        if (nr < 0 || nc < 0 || nr >= m || nc >= n || seen[nr][nc] || heights[nr][nc] < heights[r][c]) continue;
        seen[nr][nc] = true;
        stack.push([nr, nc]);
      }
    }
    return seen;
  };
  const pacificStarts = [], atlanticStarts = [];
  for (let r = 0; r < m; r++) {
    pacificStarts.push([r, 0]);
    atlanticStarts.push([r, n - 1]);
  }
  for (let c = 0; c < n; c++) {
    pacificStarts.push([0, c]);
    atlanticStarts.push([m - 1, c]);
  }
  const pacific = flood(pacificStarts), atlantic = flood(atlanticStarts), result = [];
  for (let r = 0; r < m; r++) for (let c = 0; c < n; c++) if (pacific[r][c] && atlantic[r][c]) result.push([r, c]);
  return result;
};
