/**
 * @desc see:https://leetcode.com/problems/bind-function-to-context/description/
 */

Function.prototype.bindPolyfill = function(obj) {
    return (...args)=>{
        return this.call(obj, ...args);
    };
};
