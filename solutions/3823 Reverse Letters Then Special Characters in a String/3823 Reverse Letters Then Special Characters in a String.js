/**
 * @desc see:https://leetcode.com/problems/reverse-letters-then-special-characters-in-a-string/description/
 */

/**
 * @param {string} s
 * @return {string}
 */
function reverseByType(s) {
    const a = [];
    const b = [];
    const t = s.split('');
    for (const c of t){
        if (/[a-zA-Z]/.test(c)) {
            a.push(c);
        } else {
            b.push(c);
        }
    }
    let j = a.length, k = b.length;
    for(let i = 0; i < t.length; i++){
        if (/[a-zA-Z]/.test(t[i])) {
            t[i] = a[--j];
        } else {
            t[i] = b[--k];
        }
    }
    return t.join('');
}
