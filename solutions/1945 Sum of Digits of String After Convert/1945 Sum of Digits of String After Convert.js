/**
 * @desc see:https://leetcode.com/problems/sum-of-digits-of-string-after-convert/description/
 */

/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
function getLucky(s, k) {
    let ans = '';
    for (const c of s){
        ans += c.charCodeAt(0) - 'a'.charCodeAt(0) + 1;
    }
    for(let i = 0; i < k; i++){
        let t = 0;
        for (const v of ans){
            t += Number(v);
        }
        ans = `${t}`;
    }
    return Number(ans);
}
