/**
 * @desc see:https://leetcode.com/problems/deep-object-filter/description/
 */

function deepFilter(obj, fn) {
    const set = (target, key, value)=>{
        Object.defineProperty(target, key, {
            value,
            writable: true,
            enumerable: true,
            configurable: true
        });
    };
    const dfs = (data)=>{
        if (Array.isArray(data)) {
            const res = data.map(dfs).filter((item)=>item !== undefined);
            return res.length > 0 ? res : undefined;
        }
        if (typeof data === 'object' && data !== null) {
            const res = {};
            for (const [key, value] of Object.entries(data)){
                const filteredValue = dfs(value);
                if (filteredValue !== undefined) {
                    set(res, key, filteredValue);
                }
            }
            return Object.keys(res).length > 0 ? res : undefined;
        }
        return fn(data) ? data : undefined;
    };
    return dfs(obj);
}
