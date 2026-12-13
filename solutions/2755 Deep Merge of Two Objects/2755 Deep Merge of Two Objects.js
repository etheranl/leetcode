/**
 * @desc see:https://leetcode.com/problems/deep-merge-of-two-objects/description/
 */

function deepMerge(obj1, obj2) {
    const isObj = (obj)=>obj && typeof obj === 'object';
    const isArr = (obj)=>Array.isArray(obj);
    if (!isObj(obj1) || !isObj(obj2)) {
        return obj2;
    }
    if (isArr(obj1) !== isArr(obj2)) {
        return obj2;
    }
    for (const key of Object.keys(obj2)){
        const merged = deepMerge(own(obj1, key), own(obj2, key));
        if (isArr(obj1)) {
            obj1[key] = merged;
        } else {
            set(obj1, key, merged);
        }
    }
    return obj1;
}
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
