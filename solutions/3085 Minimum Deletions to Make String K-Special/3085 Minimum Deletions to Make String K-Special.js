/**
 * @desc see:https://leetcode.com/problems/minimum-deletions-to-make-string-k-special/description/
 */

/**
 * @param {string} word
 * @param {number} k
 * @return {number}
 */
function minimumDeletions(word, k) {
    const freq = Array(26).fill(0);
    for (const ch of word){
        ++freq[ch.charCodeAt(0) - 97];
    }
    const nums = freq.filter((x)=>x > 0);
    const f = (v)=>{
        let ans = 0;
        for (const x of nums){
            if (x < v) {
                ans += x;
            } else if (x > v + k) {
                ans += x - v - k;
            }
        }
        return ans;
    };
    return Math.min(...Array.from({
        length: word.length + 1
    }, (_, i)=>f(i)));
}
