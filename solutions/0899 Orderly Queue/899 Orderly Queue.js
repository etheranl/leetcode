/**
 * @desc see:https://leetcode.com/problems/orderly-queue/description/
 */

/**
 * @param {string} s
 * @param {number} k
 * @return {string}
 */
function orderlyQueue(s, k) {
    if (k > 1) {
        return [
            ...s
        ].sort().join('');
    }
    const n = s.length;
    let min = s;
    for(let i = 1; i < n; i++){
        const t = s.slice(i) + s.slice(0, i);
        if (t < min) {
            min = t;
        }
    }
    return min;
}
