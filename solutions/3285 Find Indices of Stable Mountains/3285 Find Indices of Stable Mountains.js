/**
 * @desc see:https://leetcode.com/problems/find-indices-of-stable-mountains/description/
 */

/**
 * @param {number[]} height
 * @param {number} threshold
 * @return {number[]}
 */
function stableMountains(height, threshold) {
    const ans = [];
    for(let i = 1; i < height.length; ++i){
        if (height[i - 1] > threshold) {
            ans.push(i);
        }
    }
    return ans;
}
