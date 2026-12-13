/**
 * @desc see:https://leetcode.com/problems/replace-elements-with-greatest-element-on-right-side/description/
 */

/**
 * @param {number[]} arr
 * @return {number[]}
 */
function replaceElements(arr) {
    for(let i = arr.length - 1, mx = -1; ~i; --i){
        const x = arr[i];
        arr[i] = mx;
        mx = Math.max(mx, x);
    }
    return arr;
}
