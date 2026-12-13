/**
 * @desc see:https://leetcode.com/problems/sum-of-perfect-square-ancestors/description/
 */

/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {number[]} nums
 * @return {number}
 */
function sumOfAncestors(n, edges, nums) {
    const m = 100000;
    const spf = Array.from({
        length: m + 1
    }, (_, i)=>i);
    for(let i = 2; i * i <= m; ++i){
        if (spf[i] !== i) {
            continue;
        }
        for(let j = i * i; j <= m; j += i){
            if (spf[j] === j) {
                spf[j] = i;
            }
        }
    }
    const shrink = (x)=>{
        let res = 1;
        while(x > 1){
            const p = spf[x];
            let cnt = 0;
            while(x % p === 0){
                x = Math.floor(x / p);
                ++cnt;
            }
            if (cnt % 2 === 1) {
                res *= p;
            }
        }
        return res;
    };
    for(let i = 0; i < n; ++i){
        nums[i] = shrink(nums[i]);
    }
    const g = Array.from({
        length: n
    }, ()=>[]);
    for (const [a, b] of edges){
        g[a].push(b);
        g[b].push(a);
    }
    const freq = new Map();
    let ans = 0;
    const stk = [
        [
            0,
            -1,
            0
        ]
    ];
    while(stk.length){
        const cur = stk.pop();
        const i = cur[0], fa = cur[1], state = cur[2];
        if (state === 0) {
            ans += freq.get(nums[i]) ?? 0;
            freq.set(nums[i], (freq.get(nums[i]) ?? 0) + 1);
            stk.push([
                i,
                fa,
                1
            ]);
            for (const j of g[i]){
                if (j !== fa) {
                    stk.push([
                        j,
                        i,
                        0
                    ]);
                }
            }
        } else {
            freq.set(nums[i], (freq.get(nums[i]) ?? 0) - 1);
        }
    }
    return ans;
}
