/**
 * @desc see:https://leetcode.com/problems/promise-time-limit/description/
 */

/**
 * @param {Function} fn
 * @param {number} t
 * @return {Function}
 */
function timeLimit(fn, t) {
    return async function(...args) {
        return Promise.race([
            fn(...args),
            new Promise((_, reject)=>setTimeout(()=>reject('Time Limit Exceeded'), t))
        ]);
    };
}
