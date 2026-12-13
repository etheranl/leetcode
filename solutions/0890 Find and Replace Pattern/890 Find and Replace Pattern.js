/**
 * @desc see:https://leetcode.com/problems/find-and-replace-pattern/description/
 */

/**
 * @param {string[]} words
 * @param {string} pattern
 * @return {string[]}
 */
function findAndReplacePattern(words, pattern) {
    return words.filter((word)=>{
        const map1 = new Map();
        const map2 = new Map();
        for(let i = 0; i < word.length; i++){
            if (map1.get(word[i]) !== map2.get(pattern[i])) {
                return false;
            }
            map1.set(word[i], i);
            map2.set(pattern[i], i);
        }
        return true;
    });
}
