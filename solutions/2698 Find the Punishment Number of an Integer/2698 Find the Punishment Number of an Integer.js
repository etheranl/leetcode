/**
 * @desc see:https://leetcode.com/problems/find-the-punishment-number-of-an-integer/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
function punishmentNumber(n) {
    const check = (s, i, x)=>{
        const m = s.length;
        if (i >= m) {
            return x === 0;
        }
        let y = 0;
        for(let j = i; j < m; ++j){
            y = y * 10 + Number(s[j]);
            if (y > x) {
                break;
            }
            if (check(s, j + 1, x - y)) {
                return true;
            }
        }
        return false;
    };
    let ans = 0;
    for(let i = 1; i <= n; ++i){
        const x = i * i;
        const s = x.toString();
        if (check(s, 0, i)) {
            ans += x;
        }
    }
    return ans;
}
