/**
 * @desc see:https://leetcode.com/problems/top-k-frequent-words/description/
 */

/**
 * @param {string[]} words
 * @param {number} k
 * @return {string[]}
 */
function topKFrequent(words, k) {
    const cnt = new Map();
    for (const w of words){
        cnt.set(w, (cnt.get(w) || 0) + 1);
    }
    const ans = Array.from(cnt.keys());
    ans.sort((a, b)=>{
        return cnt.get(a) === cnt.get(b) ? a.localeCompare(b) : cnt.get(b) - cnt.get(a);
    });
    return ans.slice(0, k);
}
