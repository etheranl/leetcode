/**
 * @desc see:https://leetcode.com/problems/count-paths-that-can-form-a-palindrome-in-a-tree/description/
 */

/**
 * @param {number[]} parent
 * @param {string} s
 * @return {number}
 */
function countPalindromePaths(parent, s) {
    const n = parent.length;
    const g = Array.from({
        length: n
    }, ()=>[]);
    for(let i = 1; i < n; ++i){
        g[parent[i]].push([
            i,
            1 << s.charCodeAt(i) - 97
        ]);
    }
    const cnt = new Map();
    cnt.set(0, 1);
    let ans = 0;
    const dfs = (i, xor)=>{
        for (const [j, v] of g[i]){
            const x = xor ^ v;
            ans += cnt.get(x) || 0;
            for(let k = 0; k < 26; ++k){
                ans += cnt.get(x ^ 1 << k) || 0;
            }
            cnt.set(x, (cnt.get(x) || 0) + 1);
            dfs(j, x);
        }
    };
    dfs(0, 0);
    return ans;
}
