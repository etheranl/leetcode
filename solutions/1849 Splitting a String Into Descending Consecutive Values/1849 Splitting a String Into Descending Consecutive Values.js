/**
 * @desc see:https://leetcode.com/problems/splitting-a-string-into-descending-consecutive-values/description/
 */

/**
 * @param {string} s
 * @return {boolean}
 */
function splitString(s) {
    const dfs = (i, x)=>{
        if (i >= s.length) {
            return true;
        }
        let y = 0;
        const r = x < 0 ? s.length - 1 : s.length;
        for(let j = i; j < r; ++j){
            y = y * 10 + +s[j];
            if ((x < 0 || x - y === 1) && dfs(j + 1, y)) {
                return true;
            }
        }
        return false;
    };
    return dfs(0, -1);
}
