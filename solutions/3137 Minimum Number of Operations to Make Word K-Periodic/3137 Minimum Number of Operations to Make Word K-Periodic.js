/**
 * @desc see:https://leetcode.com/problems/minimum-number-of-operations-to-make-word-k-periodic/description/
 */

/**
 * @param {string} word
 * @param {number} k
 * @return {number}
 */
function minimumOperationsToMakeKPeriodic(word, k) {
    const cnt = new Map();
    const n = word.length;
    let mx = 0;
    for(let i = 0; i < n; i += k){
        const s = word.slice(i, i + k);
        cnt.set(s, (cnt.get(s) || 0) + 1);
        mx = Math.max(mx, cnt.get(s));
    }
    return Math.floor(n / k) - mx;
}
