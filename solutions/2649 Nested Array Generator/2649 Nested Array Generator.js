/**
 * @desc see:https://leetcode.com/problems/nested-array-generator/description/
 */

/**
 * @param {Array} arr
 * @return {Generator}
 */
function* inorderTraversal(arr) {
    for (const e of arr){
        if (Array.isArray(e)) {
            yield* inorderTraversal(e);
        } else {
            yield e;
        }
    }
}
