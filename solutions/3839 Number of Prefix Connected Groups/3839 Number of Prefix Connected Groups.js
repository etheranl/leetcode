/**
 * @desc see:https://leetcode.com/problems/number-of-prefix-connected-groups/description/
 */

/**
 * @param {string[]} words
 * @param {number} k
 * @return {number}
 */
function prefixConnected(words, k) {
    const cnt = new Map();
    for (const w of words){
        if (w.length >= k) {
            const key = w.substring(0, k);
            cnt.set(key, (cnt.get(key) ?? 0) + 1);
        }
    }
    let ans = 0;
    for (const v of cnt.values()){
        if (v > 1) {
            ans++;
        }
    }
    return ans;
}
