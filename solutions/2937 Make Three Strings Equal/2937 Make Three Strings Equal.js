/**
 * @desc see:https://leetcode.com/problems/make-three-strings-equal/description/
 */

/**
 * @param {string} s1
 * @param {string} s2
 * @param {string} s3
 * @return {number}
 */
function findMinimumOperations(s1, s2, s3) {
    const s = s1.length + s2.length + s3.length;
    const n = Math.min(s1.length, s2.length, s3.length);
    for(let i = 0; i < n; ++i){
        if (!(s1[i] === s2[i] && s2[i] === s3[i])) {
            return i === 0 ? -1 : s - 3 * i;
        }
    }
    return s - 3 * n;
}
