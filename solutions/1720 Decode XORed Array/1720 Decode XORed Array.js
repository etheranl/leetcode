/**
 * @desc see:https://leetcode.com/problems/decode-xored-array/description/
 */

/**
 * @param {number[]} encoded
 * @param {number} first
 * @return {number[]}
 */
function decode(encoded, first) {
    const ans = [
        first
    ];
    for (const x of encoded){
        ans.push(ans.at(-1) ^ x);
    }
    return ans;
}
