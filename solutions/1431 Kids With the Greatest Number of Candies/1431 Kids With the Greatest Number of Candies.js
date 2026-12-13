/**
 * @desc see:https://leetcode.com/problems/kids-with-the-greatest-number-of-candies/description/
 */

/**
 * @param {number[]} candies
 * @param {number} extraCandies
 * @return {boolean[]}
 */
function kidsWithCandies(candies, extraCandies) {
    const max = candies.reduce((r, v)=>Math.max(r, v));
    return candies.map((v)=>v + extraCandies >= max);
}
