/**
 * @desc see:https://leetcode.com/problems/infinite-method-object/description/
 */

function createInfiniteObject() {
    return new Proxy({}, {
        get: (_, prop)=>()=>prop.toString()
    });
}
