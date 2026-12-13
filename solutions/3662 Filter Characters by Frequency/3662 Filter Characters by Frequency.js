/**
 * @desc see:https://leetcode.com/problems/filter-characters-by-frequency/description/
 */

function filterCharacters(s, k) {
    const cnt = {};
    for (const c of s){
        cnt[c] = (cnt[c] || 0) + 1;
    }
    const ans = [];
    for (const c of s){
        if (cnt[c] < k) {
            ans.push(c);
        }
    }
    return ans.join('');
}
