/**
 * @desc see:https://leetcode.com/problems/longest-subarray-with-at-most-k-distinct-prime-factors/description/
 */

const MX = 100001;
const primes = Array.from({
    length: MX
}, ()=>[]);
for(let i = 2; i < MX; i++){
    if (primes[i].length === 0) {
        for(let j = i; j < MX; j += i){
            primes[j].push(i);
        }
    }
}
/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
function longestSubarray(nums, k) {
    const cnt = new Map();
    let ans = 0;
    let l = 0;
    for(let r = 0; r < nums.length; r++){
        for (const p of primes[nums[r]]){
            cnt.set(p, (cnt.get(p) ?? 0) + 1);
        }
        while(cnt.size > k){
            for (const p of primes[nums[l]]){
                cnt.set(p, cnt.get(p) - 1);
                if (cnt.get(p) === 0) {
                    cnt.delete(p);
                }
            }
            l++;
        }
        ans = Math.max(ans, r - l + 1);
    }
    return ans;
}
