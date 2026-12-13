/**
 * @desc see:https://leetcode.com/problems/merge-close-characters-ii/description/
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
