/**
 * @desc see:https://leetcode.com/problems/permutations-iv/description/
 */

/**
 * @param {number} n
 * @param {number} k
 * @return {number[]}
 */
var permute = function(n, k) {
    let K = BigInt(k);
    const cnt = new Array(n);
    cnt[0] = 1n;
    for (let i = 0; i < n - 1; i++) {
        const v = cnt[i] * BigInt((i + 2) >> 1);
        cnt[i + 1] = v < K ? v : K;
    }
    const used = new Uint8Array(n);
    const result = [];
    for (let i = 0; i < n; i++) {
        const ways = cnt[n - 1 - i];
        const needParity = i === 0 ? 1 : ((result[i - 1] & 1) ^ 1);
        let picked = -1;
        for (let j = 0; j < n; j++) {
            if (used[j]) continue;
            if (!((i === 0 && n % 2 === 0) || (((j + 1) & 1) === needParity))) {
                continue;
            }
            if (K <= ways) {
                picked = j;
                break;
            }
            K -= ways;
        }
        if (picked === -1) return [];
        used[picked] = 1;
        result.push(picked + 1);
    }
    return result;
};
