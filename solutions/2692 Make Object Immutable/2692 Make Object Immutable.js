/**
 * @desc see:https://leetcode.com/problems/make-object-immutable/description/
 */

function makeImmutable(obj) {
    const arrayHandler = {
        set: (_, prop)=>{
            throw `Error Modifying Index: ${String(prop)}`;
        }
    };
    const objectHandler = {
        set: (_, prop)=>{
            throw `Error Modifying: ${String(prop)}`;
        }
    };
    const fnHandler = {
        apply: (target)=>{
            throw `Error Calling Method: ${target.name}`;
        }
    };
    const fn = [
        'pop',
        'push',
        'shift',
        'unshift',
        'splice',
        'sort',
        'reverse'
    ];
    const dfs = (obj)=>{
        for(const key in obj){
            if (typeof obj[key] === 'object' && obj[key] !== null) {
                obj[key] = dfs(obj[key]);
            }
        }
        if (Array.isArray(obj)) {
            fn.forEach((f)=>obj[f] = new Proxy(obj[f], fnHandler));
            return new Proxy(obj, arrayHandler);
        }
        return new Proxy(obj, objectHandler);
    };
    return dfs(obj);
}
