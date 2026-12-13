/**
 * @desc see:https://leetcode.com/problems/good-indices-in-a-digit-string/description/
 */

function goodIndices(s) {
    const ans = [];
    for(let i = 0; i < s.length; i++){
        const t = String(i);
        const k = t.length;
        if (s.slice(i + 1 - k, i + 1) === t) {
            ans.push(i);
        }
    }
    return ans;
}
