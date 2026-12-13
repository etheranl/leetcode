/**
 * @desc see:https://leetcode.com/problems/goat-latin/description/
 */

/**
 * @param {string} sentence
 * @return {string}
 */
function toGoatLatin(sentence) {
    return sentence.split(' ').map((s, i)=>{
        let startStr;
        if (/[aeiou]/i.test(s[0])) {
            startStr = s;
        } else {
            startStr = s.slice(1) + s[0];
        }
        return `${startStr}ma${'a'.repeat(i + 1)}`;
    }).join(' ');
}
