/**
 * @desc see:https://leetcode.com/problems/lexicographically-smallest-string-after-substring-operation/description/
 */

/**
 * @param {string} s
 * @return {string}
 */
function smallestString(s) {
    const cs = s.split('');
    const n = cs.length;
    let i = 0;
    while(i < n && cs[i] === 'a'){
        i++;
    }
    if (i === n) {
        cs[n - 1] = 'z';
        return cs.join('');
    }
    let j = i;
    while(j < n && cs[j] !== 'a'){
        const c = cs[j].charCodeAt(0);
        cs[j] = String.fromCharCode(c - 1);
        j++;
    }
    return cs.join('');
}
