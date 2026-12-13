/**
 * @desc see:https://leetcode.com/problems/debounce/description/
 */

/**
 * @param {Function} fn
 * @param {number} t milliseconds
 * @return {Function}
 */
function debounce(fn, t) {
    let timeout;
    return function(...args) {
        if (timeout !== undefined) {
            clearTimeout(timeout);
        }
        timeout = setTimeout(()=>{
            fn.apply(this, args);
        }, t);
    };
}
