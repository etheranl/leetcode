/**
 * @desc see:https://leetcode.com/problems/number-of-burgers-with-no-waste-of-ingredients/description/
 */

/**
 * @param {number} tomatoSlices
 * @param {number} cheeseSlices
 * @return {number[]}
 */
function numOfBurgers(tomatoSlices, cheeseSlices) {
    const k = 4 * cheeseSlices - tomatoSlices;
    const y = k >> 1;
    const x = cheeseSlices - y;
    return k % 2 || y < 0 || x < 0 ? [] : [
        x,
        y
    ];
}
