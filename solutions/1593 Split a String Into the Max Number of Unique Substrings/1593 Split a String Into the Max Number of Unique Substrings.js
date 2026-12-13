/**
 * @desc see:https://leetcode.com/problems/split-a-string-into-the-max-number-of-unique-substrings/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
function maxUniqueSplit(s) {
    const n = s.length;
    const st = new Set();
    let ans = 0;
    const dfs = (i)=>{
        if (st.size + n - i <= ans) {
            return;
        }
        if (i >= n) {
            ans = Math.max(ans, st.size);
            return;
        }
        for(let j = i + 1; j <= n; ++j){
            const t = s.slice(i, j);
            if (!st.has(t)) {
                st.add(t);
                dfs(j);
                st.delete(t);
            }
        }
    };
    dfs(0);
    return ans;
}
