/**
 * @desc see:https://leetcode.com/problems/minimum-deletions-for-at-most-k-distinct-characters/description/
 */

/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
function minDeletion(s, k) {
    const cnt = Array(26).fill(0);
    for (const c of s){
        ++cnt[c.charCodeAt(0) - 97];
    }
    cnt.sort((a, b)=>a - b);
    return cnt.slice(0, 26 - k).reduce((a, b)=>a + b, 0);
}
