/**
 * @desc see:https://leetcode.com/problems/reverse-words-in-a-string-ii/description/
 */

function reverseWords(s) {
    const n = s.length;
    const reverse = (i, j)=>{
        for(; i < j; ++i, --j){
            [s[i], s[j]] = [
                s[j],
                s[i]
            ];
        }
    };
    for(let i = 0, j = 0; j <= n; ++j){
        if (s[j] === ' ') {
            reverse(i, j - 1);
            i = j + 1;
        } else if (j === n - 1) {
            reverse(i, j);
        }
    }
    reverse(0, n - 1);
}
