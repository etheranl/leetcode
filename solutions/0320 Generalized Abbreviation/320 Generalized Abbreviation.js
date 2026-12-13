/**
 * @desc see:https://leetcode.com/problems/generalized-abbreviation/description/
 */

function generateAbbreviations(word) {
    const n = word.length;
    const dfs = (i)=>{
        if (i >= n) {
            return [
                ''
            ];
        }
        const ans = [];
        for (const s of dfs(i + 1)){
            ans.push(word[i] + s);
        }
        for(let j = i + 1; j <= n; ++j){
            for (const s of dfs(j + 1)){
                ans.push((j - i).toString() + (j < n ? word[j] : '') + s);
            }
        }
        return ans;
    };
    return dfs(0);
}
