/**
 * @desc see:https://leetcode.com/problems/3sum-with-multiplicity/description/
 */

/**
 * @param {number[]} arr
 * @param {number} target
 * @return {number}
 */
function threeSumMulti(arr, target) {
    const mod = 10 ** 9 + 7;
    const cnt = Array(101).fill(0);
    for (const x of arr){
        ++cnt[x];
    }
    let ans = 0;
    const n = arr.length;
    for(let j = 0; j < n; ++j){
        --cnt[arr[j]];
        for(let i = 0; i < j; ++i){
            const c = target - arr[i] - arr[j];
            if (c >= 0 && c < cnt.length) {
                ans = (ans + cnt[c]) % mod;
            }
        }
    }
    return ans;
}
