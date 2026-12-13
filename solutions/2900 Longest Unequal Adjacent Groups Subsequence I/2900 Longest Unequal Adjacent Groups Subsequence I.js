/**
 * @desc see:https://leetcode.com/problems/longest-unequal-adjacent-groups-subsequence-i/description/
 */

/**
 * @param {string[]} words
 * @param {number[]} groups
 * @return {string[]}
 */
function getLongestSubsequence(words, groups) {
    const ans = [];
    for(let i = 0; i < groups.length; ++i){
        if (i === 0 || groups[i] !== groups[i - 1]) {
            ans.push(words[i]);
        }
    }
    return ans;
}
