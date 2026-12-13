/**
 * @desc see:https://leetcode.com/problems/apple-redistribution-into-boxes/description/
 */

/**
 * @param {number[]} apple
 * @param {number[]} capacity
 * @return {number}
 */
function minimumBoxes(apple, capacity) {
    capacity.sort((a, b)=>b - a);
    let s = apple.reduce((acc, cur)=>acc + cur, 0);
    for(let i = 1;; ++i){
        s -= capacity[i - 1];
        if (s <= 0) {
            return i;
        }
    }
}
