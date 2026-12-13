/**
 * @desc see:https://leetcode.com/problems/distribute-candies-to-people/description/
 */

/**
 * @param {number} candies
 * @param {number} num_people
 * @return {number[]}
 */
function distributeCandies(candies, num_people) {
    const ans = Array(num_people).fill(0);
    for(let i = 0; candies > 0; ++i){
        ans[i % num_people] += Math.min(candies, i + 1);
        candies -= Math.min(candies, i + 1);
    }
    return ans;
}
