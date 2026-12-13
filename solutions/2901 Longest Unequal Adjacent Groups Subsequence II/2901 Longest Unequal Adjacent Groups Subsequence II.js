/**
 * @desc see:https://leetcode.com/problems/longest-unequal-adjacent-groups-subsequence-ii/description/
 */

/**
 * @param {string[]} words
 * @param {number[]} groups
 * @return {string[]}
 */
function getWordsInLongestSubsequence(words, groups) {
    const n = groups.length;
    const f = Array(n).fill(1);
    const g = Array(n).fill(-1);
    let mx = 1;
    const check = (s, t)=>{
        if (s.length !== t.length) {
            return false;
        }
        let cnt = 0;
        for(let i = 0; i < s.length; ++i){
            if (s[i] !== t[i]) {
                ++cnt;
            }
        }
        return cnt === 1;
    };
    for(let i = 0; i < n; ++i){
        for(let j = 0; j < i; ++j){
            if (groups[i] !== groups[j] && f[i] < f[j] + 1 && check(words[i], words[j])) {
                f[i] = f[j] + 1;
                g[i] = j;
                mx = Math.max(mx, f[i]);
            }
        }
    }
    const ans = [];
    for(let i = 0; i < n; ++i){
        if (f[i] === mx) {
            for(let j = i; ~j; j = g[j]){
                ans.push(words[j]);
            }
            break;
        }
    }
    return ans.reverse();
}
