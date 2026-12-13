/**
 * @desc see:https://leetcode.com/problems/weighted-sum-of-a-tree/description/
 */

/**
 * @param {number[]} parent
 * @param {number[]} nums
 * @return {number}
 */
function weightedSum(parent, nums) {
    const n = nums.length;
    const g = Array.from({
        length: n
    }, ()=>[]);
    for(let i = 1; i < n; i++){
        g[parent[i]].push(i);
    }
    let ans = 0n;
    let q = [
        0
    ];
    let d = 0;
    while(q.length > 0){
        d++;
        const nq = [];
        for (const i of q){
            ans += BigInt(nums[i]) * BigInt(1 - d);
            for (const son of g[i]){
                nq.push(son);
            }
        }
        q = nq;
    }
    let sum = 0n;
    for (const x of nums){
        sum += BigInt(x);
    }
    ans += BigInt(d) * sum;
    return Number(ans);
}
