/**
 * @desc see:https://leetcode.com/problems/find-lucky-integer-in-an-array/description/
 */

/**
 * @param {number[]} arr
 * @return {number}
 */
function findLucky(arr) {
    const cnt = Array(501).fill(0);
    for (const x of arr){
        ++cnt[x];
    }
    for(let x = cnt.length - 1; x; --x){
        if (x === cnt[x]) {
            return x;
        }
    }
    return -1;
}
