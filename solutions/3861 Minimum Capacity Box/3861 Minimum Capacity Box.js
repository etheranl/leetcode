/**
 * @desc see:https://leetcode.com/problems/minimum-capacity-box/description/
 */

/**
 * @param {number[]} capacity
 * @param {number} itemSize
 * @return {number}
 */
function minimumIndex(capacity, itemSize) {
    let ans = -1;
    for(let i = 0; i < capacity.length; ++i){
        const x = capacity[i];
        if (x >= itemSize && (ans === -1 || x < capacity[ans])) {
            ans = i;
        }
    }
    return ans;
}
