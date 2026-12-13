/**
 * @desc see:https://leetcode.com/problems/find-the-longest-balanced-substring-of-a-binary-string/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
function findTheLongestBalancedSubstring(s) {
    const n = s.length;
    let ans = 0;
    const check = (i, j)=>{
        let cnt = 0;
        for(let k = i; k <= j; ++k){
            if (s[k] === '1') {
                ++cnt;
            } else if (cnt > 0) {
                return false;
            }
        }
        return cnt * 2 === j - i + 1;
    };
    for(let i = 0; i < n; ++i){
        for(let j = i + 1; j < n; j += 2){
            if (check(i, j)) {
                ans = Math.max(ans, j - i + 1);
            }
        }
    }
    return ans;
}
