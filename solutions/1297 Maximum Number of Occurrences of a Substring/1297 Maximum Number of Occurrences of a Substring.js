/**
 * @desc see:https://leetcode.com/problems/maximum-number-of-occurrences-of-a-substring/description/
 */

/**
 * @param {string} s
 * @param {number} maxLetters
 * @param {number} minSize
 * @param {number} maxSize
 * @return {number}
 */
function maxFreq(s, maxLetters, minSize, maxSize) {
    const cnt = new Map();
    let ans = 0;
    for(let i = 0; i < s.length - minSize + 1; ++i){
        const t = s.slice(i, i + minSize);
        const ss = new Set(t.split(''));
        if (ss.size <= maxLetters) {
            cnt.set(t, (cnt.get(t) || 0) + 1);
            ans = Math.max(ans, cnt.get(t));
        }
    }
    return ans;
}
