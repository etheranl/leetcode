/**
 * @desc see:https://leetcode.com/problems/number-of-valid-words-for-each-puzzle/description/
 */

/**
 * @param {string[]} words
 * @param {string[]} puzzles
 * @return {number[]}
 */
function findNumOfValidWords(words, puzzles) {
    const cnt = new Map();
    for (const w of words){
        let mask = 0;
        for (const c of w){
            mask |= 1 << c.charCodeAt(0) - 97;
        }
        cnt.set(mask, (cnt.get(mask) || 0) + 1);
    }
    const ans = [];
    for (const p of puzzles){
        let mask = 0;
        for (const c of p){
            mask |= 1 << c.charCodeAt(0) - 97;
        }
        let x = 0;
        const i = p.charCodeAt(0) - 97;
        for(let j = mask; j; j = j - 1 & mask){
            if (j >> i & 1) {
                x += cnt.get(j) || 0;
            }
        }
        ans.push(x);
    }
    return ans;
}
