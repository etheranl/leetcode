/**
 * @desc see:https://leetcode.com/problems/inversion-of-object/description/
 */

function invertObject(obj) {
    const ans = {};
    for (const key of Object.keys(obj)){
        const val = own(obj, key);
        if (Object.prototype.hasOwnProperty.call(ans, val)) {
            const prev = own(ans, val);
            if (Array.isArray(prev)) {
                prev.push(key);
            } else {
                set(ans, val, [
                    prev,
                    key
                ]);
            }
        } else {
            set(ans, val, key);
        }
    }
    return ans;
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
