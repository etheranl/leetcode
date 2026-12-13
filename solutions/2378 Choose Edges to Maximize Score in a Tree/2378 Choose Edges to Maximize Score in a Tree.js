/**
 * @desc see:https://leetcode.com/problems/choose-edges-to-maximize-score-in-a-tree/description/
 */

/**
 * @param {number[][]} edges
 * @return {number}
 */
var maxScore = function(edges) {
  const n = edges.length;
  const children = new Array(n).fill().map(() => []);
  let root = 0;

  for (let i = 0; i < n; i++) {
    if (edges[i][0] >= 0) {
      children[edges[i][0]].push([i, edges[i][1]]);
    } else {
      root = i;
    }
  }

  const [skipRoot, takeRoot] = dfs(root);
  return Math.max(skipRoot, takeRoot);

  function dfs(node) {
    let skip = 0;
    let take = 0;

    for (const [child, weight] of children[node]) {
      const [childSkip, childTake] = dfs(child);
      skip += childTake;
      take = Math.max(take, childSkip - childTake + weight);
    }

    return [skip, take + skip];
  }
};
