/**
 * @desc see:https://leetcode.com/problems/maximum-total-from-optimal-activation-order/description/
 */

/**
 * @param {number[]} value
 * @param {number[]} limit
 * @return {number}
 */
function maxTotal(value, limit) {
    const g = new Map();
    for(let i = 0; i < value.length; i++){
        if (!g.has(limit[i])) {
            g.set(limit[i], []);
        }
        g.get(limit[i]).push(value[i]);
    }
    let ans = 0;
    for (const [lim, vs] of g){
        vs.sort((a, b)=>b - a);
        ans += vs.slice(0, lim).reduce((acc, v)=>acc + v, 0);
    }
    return ans;
}
