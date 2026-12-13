/**
 * @desc see:https://leetcode.com/problems/maximum-substrings-with-distinct-start/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
function maxDistinct(s) {
    let ans = 0;
    const cnt = Array(26).fill(0);
    for (const ch of s){
        const idx = ch.charCodeAt(0) - 97;
        if (++cnt[idx] === 1) {
            ++ans;
        }
    }
    return ans;
}
