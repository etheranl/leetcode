/**
 * @desc see:https://leetcode.com/problems/rearrange-string-to-avoid-character-pair/description/
 */

/**
 * @param {string} s
 * @param {character} x
 * @param {character} y
 * @return {string}
 */
function rearrangeString(s, x, y) {
    const t = s.split('');
    let i = 0;
    for(let j = 0; j < t.length; j++){
        if (t[j] === y) {
            [t[i], t[j]] = [
                t[j],
                t[i]
            ];
            i++;
        }
    }
    return t.join('');
}
