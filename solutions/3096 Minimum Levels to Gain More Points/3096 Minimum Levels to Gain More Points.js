/**
 * @desc see:https://leetcode.com/problems/minimum-levels-to-gain-more-points/description/
 */

/**
 * @param {number[]} possible
 * @return {number}
 */
function minimumLevels(possible) {
    const s = possible.reduce((acc, x)=>acc + (x === 0 ? -1 : 1), 0);
    let t = 0;
    for(let i = 1; i < possible.length; ++i){
        t += possible[i - 1] === 0 ? -1 : 1;
        if (t > s - t) {
            return i;
        }
    }
    return -1;
}
