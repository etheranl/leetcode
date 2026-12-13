/**
 * @desc see:https://leetcode.com/problems/interval-cancellation/description/
 */

/**
 * @param {Function} fn
 * @param {Array} args
 * @param {number} t
 * @return {Function}
 */
function cancellable(fn, args, t) {
    fn(...args);
    const time = setInterval(()=>fn(...args), t);
    return ()=>clearInterval(time);
}
