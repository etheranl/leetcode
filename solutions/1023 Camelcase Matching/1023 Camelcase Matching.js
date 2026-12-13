/**
 * @desc see:https://leetcode.com/problems/camelcase-matching/description/
 */

/**
 * @param {string[]} queries
 * @param {string} pattern
 * @return {boolean[]}
 */
function camelMatch(queries, pattern) {
    const check = (s, t)=>{
        const m = s.length;
        const n = t.length;
        let i = 0;
        let j = 0;
        for(; j < n; ++i, ++j){
            while(i < m && s[i] !== t[j] && s[i].codePointAt(0) >= 97){
                ++i;
            }
            if (i === m || s[i] !== t[j]) {
                return false;
            }
        }
        while(i < m && s[i].codePointAt(0) >= 97){
            ++i;
        }
        return i == m;
    };
    const ans = [];
    for (const q of queries){
        ans.push(check(q, pattern));
    }
    return ans;
}
