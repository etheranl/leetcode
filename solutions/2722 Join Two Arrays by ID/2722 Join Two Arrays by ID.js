/**
 * @desc see:https://leetcode.com/problems/join-two-arrays-by-id/description/
 */

/**
 * @param {Array} arr1
 * @param {Array} arr2
 * @return {Array}
 */
function join(arr1, arr2) {
    const r = (acc, x)=>(acc[x.id] = x, acc);
    const d = arr1.reduce(r, {});
    arr2.forEach((x)=>{
        if (d[x.id]) {
            Object.assign(d[x.id], x);
        } else {
            d[x.id] = x;
        }
    });
    return Object.values(d).sort((a, b)=>a.id - b.id);
}
