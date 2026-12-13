/**
 * @desc see:https://leetcode.com/problems/maximum-repeating-substring/description/
 */

/**
 * @param {string} sequence
 * @param {string} word
 * @return {number}
 */
function maxRepeating(sequence, word) {
    let n = sequence.length;
    let m = word.length;
    for(let k = Math.floor(n / m); k > 0; k--){
        if (sequence.includes(word.repeat(k))) {
            return k;
        }
    }
    return 0;
}
