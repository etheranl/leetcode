/**
 * @desc see:https://leetcode.com/problems/shortest-uncommon-substring-in-an-array/description/
 */

/**
 * @param {string[]} arr
 * @return {string[]}
 */
function shortestSubstrings(arr) {
    const n = arr.length;
    const ans = Array(n).fill('');
    for(let i = 0; i < n; ++i){
        const m = arr[i].length;
        for(let j = 1; j <= m && ans[i] === ''; ++j){
            for(let l = 0; l <= m - j; ++l){
                const sub = arr[i].slice(l, l + j);
                if (ans[i] === '' || sub.localeCompare(ans[i]) < 0) {
                    let ok = true;
                    for(let k = 0; k < n && ok; ++k){
                        if (k !== i && arr[k].includes(sub)) {
                            ok = false;
                        }
                    }
                    if (ok) {
                        ans[i] = sub;
                    }
                }
            }
        }
    }
    return ans;
}
