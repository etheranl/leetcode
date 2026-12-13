/**
 * @desc see:https://leetcode.com/problems/maximum-hamming-distances/description/
 */

function maxHammingDistances(nums, m) {
    const dist = Array.from({
        length: 1 << m
    }, ()=>-1);
    const q = [];
    for (const x of nums){
        dist[x] = 0;
        q.push(x);
    }
    for(let k = 1; q.length; ++k){
        const t = [];
        for (const x of q){
            for(let i = 0; i < m; ++i){
                const y = x ^ 1 << i;
                if (dist[y] === -1) {
                    dist[y] = k;
                    t.push(y);
                }
            }
        }
        q.splice(0, q.length, ...t);
    }
    for(let i = 0; i < nums.length; ++i){
        nums[i] = m - dist[nums[i] ^ (1 << m) - 1];
    }
    return nums;
}
