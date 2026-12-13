/**
 * @desc see:https://leetcode.com/problems/di-string-match/description/
 */

/**
 * @param {string} s
 * @return {number[]}
 */
function diStringMatch(s) {
    const ans = [];
    let [low, high] = [
        0,
        s.length
    ];
    for (const c of s){
        if (c === 'I') {
            ans.push(low++);
        } else {
            ans.push(high--);
        }
    }
    ans.push(low);
    return ans;
}
