/**
 * @desc see:https://leetcode.com/problems/existence-of-a-substring-in-a-string-and-its-reverse/description/
 */

/**
 * @param {string} s
 * @return {boolean}
 */
function isSubstringPresent(s) {
    const st = Array.from({
        length: 26
    }, ()=>Array(26).fill(false));
    for(let i = 0; i < s.length - 1; ++i){
        st[s.charCodeAt(i + 1) - 97][s.charCodeAt(i) - 97] = true;
    }
    for(let i = 0; i < s.length - 1; ++i){
        if (st[s.charCodeAt(i) - 97][s.charCodeAt(i + 1) - 97]) {
            return true;
        }
    }
    return false;
}
