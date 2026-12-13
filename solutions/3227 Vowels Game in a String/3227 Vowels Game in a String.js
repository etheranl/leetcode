/**
 * @desc see:https://leetcode.com/problems/vowels-game-in-a-string/description/
 */

/**
 * @param {string} s
 * @return {boolean}
 */
function doesAliceWin(s) {
    const vowels = 'aeiou';
    for (const c of s){
        if (vowels.includes(c)) {
            return true;
        }
    }
    return false;
}
