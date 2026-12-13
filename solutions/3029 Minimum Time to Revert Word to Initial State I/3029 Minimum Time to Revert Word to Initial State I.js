/**
 * @desc see:https://leetcode.com/problems/minimum-time-to-revert-word-to-initial-state-i/description/
 */

/**
 * @param {string} word
 * @param {number} k
 * @return {number}
 */
function minimumTimeToInitialState(word, k) {
    const n = word.length;
    for(let i = k; i < n; i += k){
        if (word.slice(i) === word.slice(0, -i)) {
            return Math.floor(i / k);
        }
    }
    return Math.floor((n + k - 1) / k);
}
