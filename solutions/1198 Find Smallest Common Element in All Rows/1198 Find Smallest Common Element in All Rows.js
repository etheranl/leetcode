/**
 * @desc see:https://leetcode.com/problems/find-smallest-common-element-in-all-rows/description/
 */

function smallestCommonElement(mat) {
    const cnt = new Array(10001).fill(0);
    for (const row of mat){
        for (const x of row){
            if (++cnt[x] == mat.length) {
                return x;
            }
        }
    }
    return -1;
}
