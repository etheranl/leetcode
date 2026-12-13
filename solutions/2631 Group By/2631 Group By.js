/**
 * @desc see:https://leetcode.com/problems/group-by/description/
 */

/**
 * @param {Function} fn
 * @return {Object}
 */
Array.prototype.groupBy = function(fn) {
    return this.reduce((acc, item)=>{
        const key = fn(item);
        if (Object.prototype.hasOwnProperty.call(acc, key)) {
            own(acc, key).push(item);
        } else {
            set(acc, key, [
                item
            ]);
        }
        return acc;
    }, {});
};
function own(target, key) {
    return Object.getOwnPropertyDescriptor(target, key)?.value;
}
function set(target, key, value) {
    Object.defineProperty(target, key, {
        value,
        writable: true,
        enumerable: true,
        configurable: true
    });
}
