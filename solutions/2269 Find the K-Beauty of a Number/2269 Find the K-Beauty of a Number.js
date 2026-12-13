/**
 * @desc see:https://leetcode.com/problems/find-the-k-beauty-of-a-number/description/
 */

/**
 * @param {number} num
 * @param {number} k
 * @return {number}
 */
function divisorSubstrings(num, k) {
    let ans = 0;
    const s = num.toString();
    for(let i = 0; i < s.length - k + 1; ++i){
        const t = parseInt(s.substring(i, i + k));
        if (t !== 0 && num % t === 0) {
            ++ans;
        }
    }
    return ans;
}
