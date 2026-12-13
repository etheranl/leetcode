/**
 * @desc see:https://leetcode.com/problems/remove-all-occurrences-of-a-substring/description/
 */

/**
 * @param {string} s
 * @param {string} part
 * @return {string}
 */
function removeOccurrences(s, part) {
    while(s.includes(part)){
        s = s.replace(part, '');
    }
    return s;
}
