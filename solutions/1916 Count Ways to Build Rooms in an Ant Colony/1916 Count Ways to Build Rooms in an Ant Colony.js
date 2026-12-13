/**
 * @desc see:https://leetcode.com/problems/count-ways-to-build-rooms-in-an-ant-colony/description/
 */

/**
 * @param {number[]} prevRoom
 * @return {number}
 */
var waysToBuildRooms = function(prevRoom) {
  const n = prevRoom.length;
  const mod = 1e9 + 7;
  const graph = Array(n).fill().map(() => []);
  const factorial = Array(n + 1).fill(1n);
  const invFactorial = Array(n + 1).fill(1n);

  for (let i = 1; i <= n; i++) {
    factorial[i] = (factorial[i - 1] * BigInt(i)) % BigInt(mod);
  }

  for (let i = 1; i <= n; i++) {
    invFactorial[i] = modInverse(factorial[i], BigInt(mod));
  }

  for (let i = 1; i < n; i++) {
    graph[prevRoom[i]].push(i);
  }

  return Number(countSubtreeSizes(0)[1]);

  function countSubtreeSizes(node) {
    let size = 1;
    let result = 1n;

    for (const child of graph[node]) {
      const [childSize, childResult] = countSubtreeSizes(child);
      size += childSize;
      result = (result * childResult * invFactorial[childSize]) % BigInt(mod);
    }

    return [size, (result * factorial[size - 1]) % BigInt(mod)];
  }

  function modInverse(a, m) {
    const m0 = m;
    let q;
    let x0 = 0n;
    let x1 = 1n;

    while (a > 1n) {
      q = a / m;
      [a, m] = [m, a % m];
      [x0, x1] = [x1 - q * x0, x0];
    }
    return x1 < 0n ? x1 + m0 : x1;
  }
};
