/**
 * @desc see:https://leetcode.com/problems/maximum-split-of-positive-even-integers/description/
 */

/**
 * @param {number} finalSum
 * @return {number[]}
 */
function maximumEvenSplit(finalSum) {
    const ans = [];
    if (finalSum % 2 === 1) {
        return ans;
    }
    for(let i = 2; i <= finalSum; i += 2){
        ans.push(i);
        finalSum -= i;
    }
    ans[ans.length - 1] += finalSum;
    return ans;
}
