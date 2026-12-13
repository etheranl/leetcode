/**
 * @desc see:https://leetcode.com/problems/height-checker/description/
 */

/**
 * @param {number[]} heights
 * @return {number}
 */
function heightChecker(heights) {
    const expected = [
        ...heights
    ].sort((a, b)=>a - b);
    return heights.reduce((acc, cur, i)=>acc + (cur !== expected[i] ? 1 : 0), 0);
}
