/**
 * @desc see:https://leetcode.com/problems/lexicographically-largest-power-array/description/
 */

/**
 * @param {number[]} nums
 * @return {number[]}
 */
var largestPower = function(nums) {
    const L = 15;
    const result = new Array(L);
    let groups = [nums.slice()];
    for (let i = L - 1; i >= 0; i--) {
        const bit = 1 << i;
        let prefix = 0;
        for (let j = 0; j < groups.length; j++) {
            const group = groups[j];
            const ones = [];
            for (let t = 0; t < group.length; t++) {
                if (group[t] & bit) ones.push(group[t]);
            }
            prefix += ones.length;
            if (ones.length !== group.length) {
                if (ones.length > 0) {
                    const zeros = [];
                    for (let t = 0; t < group.length; t++) {
                        if (!(group[t] & bit)) zeros.push(group[t]);
                    }
                    groups.splice(j, 1, ones, zeros);
                }
                break;
            }
        }
        result[L - 1 - i] = prefix;
    }
    return result;
};
