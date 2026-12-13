/**
 * @desc see:https://leetcode.com/problems/generate-binary-strings-without-adjacent-zeros/description/
 */

/**
 * @param {number} n
 * @return {string[]}
 */
function validStrings(n) {
    const ans = [];
    const t = [];
    const dfs = (i)=>{
        if (i >= n) {
            ans.push(t.join(''));
            return;
        }
        for(let j = 0; j < 2; ++j){
            if (j == 0 && (i == 0 || t[i - 1] == '1') || j == 1) {
                t.push(j.toString());
                dfs(i + 1);
                t.pop();
            }
        }
    };
    dfs(0);
    return ans;
}
