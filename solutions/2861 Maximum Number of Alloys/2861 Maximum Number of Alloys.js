/**
 * @desc see:https://leetcode.com/problems/maximum-number-of-alloys/description/
 */

/**
 * @param {number} n
 * @param {number} k
 * @param {number} budget
 * @param {number[][]} composition
 * @param {number[]} stock
 * @param {number[]} cost
 * @return {number}
 */
function maxNumberOfAlloys(n, k, budget, composition, stock, cost) {
    let l = 0;
    let r = budget + stock[0];
    const isValid = (target)=>{
        for (const currMachine of composition){
            let remain = budget;
            for(let i = 0; i < n; ++i){
                let need = Math.max(0, target * currMachine[i] - stock[i]);
                remain -= need * cost[i];
            }
            if (remain >= 0) {
                return true;
            }
        }
        return false;
    };
    while(l < r){
        const mid = l + r + 1 >> 1;
        if (isValid(mid)) {
            l = mid;
        } else {
            r = mid - 1;
        }
    }
    return l;
}
