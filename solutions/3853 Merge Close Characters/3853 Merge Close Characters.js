/**
 * @desc see:https://leetcode.com/problems/merge-close-characters/description/
 */

/**
 * @param {string} s
 * @param {number} k
 * @return {string}
 */
function mergeCharacters(s, k) {
    const last = new Map();
    const ans = [];
    for (const c of s){
        const cur = ans.length;
        if (last.has(c) && cur - last.get(c) <= k) {
            continue;
        }
        ans.push(c);
        last.set(c, cur);
    }
    return ans.join('');
}
