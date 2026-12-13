/**
 * @desc see:https://leetcode.com/problems/removing-stars-from-a-string/description/
 */

/**
 * @param {string} s
 * @return {string}
 */
function removeStars(s) {
    const ans = [];
    for (const c of s){
        if (c === '*') {
            ans.pop();
        } else {
            ans.push(c);
        }
    }
    return ans.join('');
}
