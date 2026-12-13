/**
 * @desc see:https://leetcode.com/problems/maximum-area-rectangle-with-point-constraints-ii/description/
 */

/**
 * @param {number[]} xCoord
 * @param {number[]} yCoord
 * @return {number}
 */
var maxRectangleArea = function(xCoord, yCoord) {
  const n = xCoord.length;
  const order = new Array(n);
  for (let i = 0; i < n; i++) order[i] = i;
  order.sort((a, b) => (xCoord[a] !== xCoord[b] ? xCoord[a] - xCoord[b] : yCoord[a] - yCoord[b]));

  const sortedY = yCoord.slice().sort((a, b) => a - b);
  const yToIdx = new Map();
  let m = 0;
  for (let i = 0; i < n; i++) {
    if (i === 0 || sortedY[i] !== sortedY[i - 1]) {
      yToIdx.set(sortedY[i], ++m);
    }
  }

  const bit = new Int32Array(m + 1);
  function bitAdd(i, val) {
    while (i <= m) {
      bit[i] += val;
      i += i & -i;
    }
  }
  function bitQuery(i) {
    let s = 0;
    while (i > 0) {
      s += bit[i];
      i -= i & -i;
    }
    return s;
  }

  const stride = m + 1;
  const lastCnt = new Map();
  const lastX = new Map();

  let res = -1;
  let prevX = -1;
  let prevY = -1;
  let prevYIdx = 0;

  for (let k = 0; k < n; k++) {
    const idx = order[k];
    const x = xCoord[idx];
    const y = yCoord[idx];
    const yIdx = yToIdx.get(y);
    bitAdd(yIdx, 1);

    if (k > 0 && x === prevX) {
      const curr = bitQuery(yIdx) - bitQuery(prevYIdx - 1);
      const key = prevYIdx * stride + yIdx;
      const pc = lastCnt.get(key);
      if (pc !== undefined && pc === curr - 2) {
        const area = (x - lastX.get(key)) * (y - prevY);
        if (area > res) res = area;
      }
      lastCnt.set(key, curr);
      lastX.set(key, x);
    }
    prevX = x;
    prevY = y;
    prevYIdx = yIdx;
  }
  return res;
};
