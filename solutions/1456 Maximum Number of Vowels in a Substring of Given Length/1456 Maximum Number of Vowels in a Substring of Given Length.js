/**
 * @desc see:https://leetcode.com/problems/maximum-number-of-vowels-in-a-substring-of-given-length/description/
 */

/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
function maxVowels(s, k) {
    const vowels = new Set([
        'a',
        'e',
        'i',
        'o',
        'u'
    ]);
    let cnt = 0;
    for(let i = 0; i < k; i++){
        if (vowels.has(s[i])) {
            cnt++;
        }
    }
    let ans = cnt;
    for(let i = k; i < s.length; i++){
        if (vowels.has(s[i])) {
            cnt++;
        }
        if (vowels.has(s[i - k])) {
            cnt--;
        }
        ans = Math.max(ans, cnt);
    }
    return ans;
}
