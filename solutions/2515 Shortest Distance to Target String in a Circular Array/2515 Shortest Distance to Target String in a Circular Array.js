/**
 * @desc see:https://leetcode.com/problems/shortest-distance-to-target-string-in-a-circular-array/description/
 */

/**
 * @param {string[]} words
 * @param {string} target
 * @param {number} startIndex
 * @return {number}
 */
function closestTarget(words, target, startIndex) {
    const n = words.length;
    let ans = n;
    for(let i = 0; i < n; i++){
        if (words[i] === target) {
            const t = Math.abs(i - startIndex);
            ans = Math.min(ans, t, n - t);
        }
    }
    return ans === n ? -1 : ans;
}
