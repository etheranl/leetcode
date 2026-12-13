/**
 * @desc see:https://leetcode.com/problems/count-unique-characters-of-all-substrings-of-a-given-string/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
function uniqueLetterString(s) {
    const d = Array.from({
        length: 26
    }, ()=>[
            -1
        ]);
    for(let i = 0; i < s.length; ++i){
        d[s.charCodeAt(i) - 'A'.charCodeAt(0)].push(i);
    }
    let ans = 0;
    for (const v of d){
        v.push(s.length);
        for(let i = 1; i < v.length - 1; ++i){
            ans += (v[i] - v[i - 1]) * (v[i + 1] - v[i]);
        }
    }
    return ans;
}
