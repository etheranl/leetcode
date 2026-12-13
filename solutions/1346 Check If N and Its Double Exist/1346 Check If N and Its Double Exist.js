/**
 * @desc see:https://leetcode.com/problems/check-if-n-and-its-double-exist/description/
 */

/**
 * @param {number[]} arr
 * @return {boolean}
 */
function checkIfExist(arr) {
    const s = new Set();
    for (const x of arr){
        if (s.has(x * 2) || x % 2 === 0 && s.has(x / 2 | 0)) {
            return true;
        }
        s.add(x);
    }
    return false;
}
