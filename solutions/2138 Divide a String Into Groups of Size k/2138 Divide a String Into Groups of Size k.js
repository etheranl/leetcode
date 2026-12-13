/**
 * @desc see:https://leetcode.com/problems/divide-a-string-into-groups-of-size-k/description/
 */

/**
 * @param {string} s
 * @param {number} k
 * @param {character} fill
 * @return {string[]}
 */
function divideString(s, k, fill) {
    const ans = [];
    for(let i = 0; i < s.length; i += k){
        ans.push(s.slice(i, i + k).padEnd(k, fill));
    }
    return ans;
}
