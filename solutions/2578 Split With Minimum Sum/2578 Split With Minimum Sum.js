/**
 * @desc see:https://leetcode.com/problems/split-with-minimum-sum/description/
 */

/**
 * @param {number} num
 * @return {number}
 */
function splitNum(num) {
    const cnt = Array(10).fill(0);
    let n = 0;
    for(; num > 0; num = Math.floor(num / 10)){
        ++cnt[num % 10];
        ++n;
    }
    const ans = Array(2).fill(0);
    for(let i = 0, j = 0; i < n; ++i){
        while(cnt[j] === 0){
            ++j;
        }
        --cnt[j];
        ans[i & 1] = ans[i & 1] * 10 + j;
    }
    return ans[0] + ans[1];
}
