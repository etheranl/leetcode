/**
 * @desc see:https://leetcode.com/problems/apply-operations-to-maximize-score/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
function maximumScore(nums, k) {
    const mod = 10 ** 9 + 7;
    const n = nums.length;
    const arr = Array(n).fill(0).map(()=>Array(3).fill(0));
    const left = Array(n).fill(-1);
    const right = Array(n).fill(n);
    for(let i = 0; i < n; ++i){
        arr[i] = [
            i,
            primeFactors(nums[i]),
            nums[i]
        ];
    }
    const stk = [];
    for (const [i, f, _] of arr){
        while(stk.length && arr[stk.at(-1)][1] < f){
            stk.pop();
        }
        if (stk.length) {
            left[i] = stk.at(-1);
        }
        stk.push(i);
    }
    stk.length = 0;
    for(let i = n - 1; i >= 0; --i){
        const f = arr[i][1];
        while(stk.length && arr[stk.at(-1)][1] <= f){
            stk.pop();
        }
        if (stk.length) {
            right[i] = stk.at(-1);
        }
        stk.push(i);
    }
    arr.sort((a, b)=>b[2] - a[2]);
    let ans = 1n;
    for (const [i, _, x] of arr){
        const l = left[i];
        const r = right[i];
        const cnt = (i - l) * (r - i);
        if (cnt <= k) {
            ans = ans * qpow(BigInt(x), cnt, mod) % BigInt(mod);
            k -= cnt;
        } else {
            ans = ans * qpow(BigInt(x), k, mod) % BigInt(mod);
            break;
        }
    }
    return Number(ans);
}
function primeFactors(n) {
    let i = 2;
    const s = new Set();
    while(i * i <= n){
        while(n % i === 0){
            s.add(i);
            n = Math.floor(n / i);
        }
        ++i;
    }
    if (n > 1) {
        s.add(n);
    }
    return s.size;
}
function qpow(a, n, mod) {
    let ans = 1n;
    for(; n; n >>>= 1){
        if (n & 1) {
            ans = ans * a % BigInt(mod);
        }
        a = a * a % BigInt(mod);
    }
    return ans;
}
