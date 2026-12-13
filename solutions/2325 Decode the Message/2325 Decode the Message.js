/**
 * @desc see:https://leetcode.com/problems/decode-the-message/description/
 */

/**
 * @param {string} key
 * @param {string} message
 * @return {string}
 */
function decodeMessage(key, message) {
    const d = new Map();
    for (const c of key){
        if (c === ' ' || d.has(c)) {
            continue;
        }
        d.set(c, String.fromCharCode('a'.charCodeAt(0) + d.size));
    }
    d.set(' ', ' ');
    return [
        ...message
    ].map((v)=>d.get(v)).join('');
}
