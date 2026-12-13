/**
 * @desc see:https://leetcode.com/problems/maximum-number-of-moves-to-kill-all-pawns/description/
 */

/**
 * @param {number} kx
 * @param {number} ky
 * @param {number[][]} positions
 * @return {number}
 */
var maxMoves = function(kx, ky, positions) {
  const n = positions.length;
  const M = 50;
  const dx = [1, 1, 2, 2, -1, -1, -2, -2];
  const dy = [2, -2, 1, -1, 2, -2, 1, -1];

  const dist = Array.from({ length: n + 1 }, () => new Int32Array(n));
  const board = new Int16Array(M * M);
  const queue = new Int32Array(M * M);

  for (let i = 0; i <= n; i++) {
    const sx = i < n ? positions[i][0] : kx;
    const sy = i < n ? positions[i][1] : ky;
    board.fill(-1);
    const start = sx * M + sy;
    board[start] = 0;
    queue[0] = start;
    let head = 0;
    let tail = 1;
    while (head < tail) {
      const cur = queue[head++];
      const cx = (cur / M) | 0;
      const cy = cur % M;
      const nd = board[cur] + 1;
      for (let d = 0; d < 8; d++) {
        const nx = cx + dx[d];
        const ny = cy + dy[d];
        if (nx >= 0 && nx < M && ny >= 0 && ny < M) {
          const nid = nx * M + ny;
          if (board[nid] === -1) {
            board[nid] = nd;
            queue[tail++] = nid;
          }
        }
      }
    }
    for (let j = 0; j < n; j++) {
      dist[i][j] = board[positions[j][0] * M + positions[j][1]];
    }
  }

  const totalStates = 1 << n;
  const memo = new Int32Array((n + 1) * totalStates).fill(-1);

  function dfs(last, state, isAlice) {
    if (state === 0) return 0;
    const key = (last << n) | state;
    if (memo[key] !== -1) return memo[key];

    let best = isAlice ? 0 : 1e9;
    let mask = state;
    while (mask > 0) {
      const bit = mask & -mask;
      const i = 31 - Math.clz32(bit);
      mask ^= bit;
      const cand = dist[last][i] + dfs(i, state ^ bit, isAlice ^ 1);
      if (isAlice) {
        if (cand > best) best = cand;
      } else {
        if (cand < best) best = cand;
      }
    }
    memo[key] = best;
    return best;
  }

  return dfs(n, totalStates - 1, 1);
};
