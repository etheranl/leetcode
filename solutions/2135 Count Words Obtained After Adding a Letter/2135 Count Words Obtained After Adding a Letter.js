/**
 * @desc see:https://leetcode.com/problems/count-words-obtained-after-adding-a-letter/description/
 */

/**
 * @param {string[]} startWords
 * @param {string[]} targetWords
 * @return {number}
 */
function wordCount(startWords, targetWords) {
    const s = new Set();
    for (const w of startWords){
        let x = 0;
        for (const c of w){
            x ^= 1 << c.charCodeAt(0) - 97;
        }
        s.add(x);
    }
    let ans = 0;
    for (const w of targetWords){
        let x = 0;
        for (const c of w){
            x ^= 1 << c.charCodeAt(0) - 97;
        }
        for (const c of w){
            if (s.has(x ^ 1 << c.charCodeAt(0) - 97)) {
                ++ans;
                break;
            }
        }
    }
    return ans;
}
