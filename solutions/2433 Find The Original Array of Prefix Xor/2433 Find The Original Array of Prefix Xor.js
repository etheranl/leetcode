/**
 * @desc see:https://leetcode.com/problems/find-the-original-array-of-prefix-xor/description/
 */

/**
 * @param {number[]} pref
 * @return {number[]}
 */
function findArray(pref) {
    let ans = pref.slice();
    for(let i = 1; i < pref.length; i++){
        ans[i] = pref[i - 1] ^ pref[i];
    }
    return ans;
}
