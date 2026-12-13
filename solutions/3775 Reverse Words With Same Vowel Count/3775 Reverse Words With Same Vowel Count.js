/**
 * @desc see:https://leetcode.com/problems/reverse-words-with-same-vowel-count/description/
 */

/**
 * @param {string} s
 * @return {string}
 */
function reverseWords(s) {
    const words = s.split(/\s+/);
    const calc = (w)=>{
        let cnt = 0;
        for (const c of w){
            if ('aeiou'.includes(c)) cnt++;
        }
        return cnt;
    };
    const cnt = calc(words[0]);
    const ans = [
        words[0]
    ];
    for(let i = 1; i < words.length; i++){
        let w = words[i];
        if (calc(w) === cnt) {
            w = w.split('').reverse().join('');
        }
        ans.push(w);
    }
    return ans.join(' ');
}
