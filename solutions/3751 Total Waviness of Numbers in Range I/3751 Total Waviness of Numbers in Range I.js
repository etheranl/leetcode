/**
 * @desc see:https://leetcode.com/problems/total-waviness-of-numbers-in-range-i/description/
 */

/**
 * @param {number} num1
 * @param {number} num2
 * @return {number}
 */
function totalWaviness(num1, num2) {
    let ans = 0;
    for(let x = num1; x <= num2; x++){
        ans += f(x);
    }
    return ans;
}
function f(x) {
    const nums = [];
    while(x > 0){
        nums.push(x % 10);
        x = Math.floor(x / 10);
    }
    const m = nums.length;
    if (m < 3) return 0;
    let s = 0;
    for(let i = 1; i < m - 1; i++){
        if (nums[i] > nums[i - 1] && nums[i] > nums[i + 1] || nums[i] < nums[i - 1] && nums[i] < nums[i + 1]) {
            s++;
        }
    }
    return s;
}
