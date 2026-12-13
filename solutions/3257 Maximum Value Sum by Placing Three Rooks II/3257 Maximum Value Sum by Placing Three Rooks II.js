/**
 * @desc see:https://leetcode.com/problems/maximum-value-sum-by-placing-three-rooks-ii/description/
 */

/**
 * @param {number[][]} board
 * @return {number}
 */
var maximumValueSum = function(board) {
  const m = board.length;
  const n = board[0].length;
  const colTop = Array.from({ length: n }, () => []);

  for (let i = 0; i < m; i++) {
    const row = board[i];
    let v1 = -Infinity, c1 = -1;
    let v2 = -Infinity, c2 = -1;
    let v3 = -Infinity, c3 = -1;
    for (let j = 0; j < n; j++) {
      const v = row[j];
      if (v >= v1) {
        v3 = v2; c3 = c2;
        v2 = v1; c2 = c1;
        v1 = v; c1 = j;
      } else if (v >= v2) {
        v3 = v2; c3 = c2;
        v2 = v; c2 = j;
      } else if (v > v3) {
        v3 = v; c3 = j;
      }
    }
    const top3 = [[v1, i, c1], [v2, i, c2], [v3, i, c3]];
    for (let t = 0; t < 3; t++) {
      const entry = top3[t];
      const arr = colTop[entry[2]];
      arr.push(entry);
      for (let p = arr.length - 1; p > 0 && arr[p][0] > arr[p - 1][0]; p--) {
        const tmp = arr[p];
        arr[p] = arr[p - 1];
        arr[p - 1] = tmp;
      }
      if (arr.length > 3) arr.pop();
    }
  }

  const all = [];
  for (let j = 0; j < n; j++) {
    const arr = colTop[j];
    for (let t = 0; t < arr.length; t++) all.push(arr[t]);
  }
  all.sort((a, b) => b[0] - a[0]);
  const lim = Math.min(all.length, 11);

  let ans = -Infinity;
  for (let a = 0; a < lim; a++) {
    const [va, ra, ca] = all[a];
    for (let b = a + 1; b < lim; b++) {
      const [vb, rb, cb] = all[b];
      if (ra === rb || ca === cb) continue;
      for (let c = b + 1; c < lim; c++) {
        const [vc, rc, cc] = all[c];
        if (rc === ra || rc === rb || cc === ca || cc === cb) continue;
        const s = va + vb + vc;
        if (s > ans) ans = s;
      }
    }
  }
  return ans;
};
