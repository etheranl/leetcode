/**
 * @desc see:https://leetcode.com/problems/find-the-student-that-will-replace-the-chalk/description/
 */

/**
 * @param {number[]} chalk
 * @param {number} k
 * @return {number}
 */
function chalkReplacer(chalk, k) {
    const s = chalk.reduce((acc, cur)=>acc + cur, 0);
    k %= s;
    for(let i = 0;; ++i){
        if (k < chalk[i]) {
            return i;
        }
        k -= chalk[i];
    }
}
