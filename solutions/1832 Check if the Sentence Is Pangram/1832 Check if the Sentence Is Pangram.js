/**
 * @desc see:https://leetcode.com/problems/check-if-the-sentence-is-pangram/description/
 */

/**
 * @param {string} sentence
 * @return {boolean}
 */
function checkIfPangram(sentence) {
    const vis = new Array(26).fill(false);
    for (const c of sentence){
        vis[c.charCodeAt(0) - 'a'.charCodeAt(0)] = true;
    }
    return vis.every((v)=>v);
}
