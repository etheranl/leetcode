/**
 * @desc see:https://leetcode.com/problems/unique-morse-code-words/description/
 */

const codes = [
    '.-',
    '-...',
    '-.-.',
    '-..',
    '.',
    '..-.',
    '--.',
    '....',
    '..',
    '.---',
    '-.-',
    '.-..',
    '--',
    '-.',
    '---',
    '.--.',
    '--.-',
    '.-.',
    '...',
    '-',
    '..-',
    '...-',
    '.--',
    '-..-',
    '-.--',
    '--..'
];
/**
 * @param {string[]} words
 * @return {number}
 */
function uniqueMorseRepresentations(words) {
    return new Set(words.map((word)=>{
        return word.split('').map((c)=>codes[c.charCodeAt(0) - 'a'.charCodeAt(0)]).join('');
    })).size;
}
