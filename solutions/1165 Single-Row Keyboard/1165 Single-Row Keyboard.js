/**
 * @desc see:https://leetcode.com/problems/single-row-keyboard/description/
 */

function calculateTime(keyboard, word) {
    const pos = Array(26).fill(0);
    for(let i = 0; i < 26; ++i){
        pos[keyboard.charCodeAt(i) - 97] = i;
    }
    let ans = 0;
    let i = 0;
    for (const c of word){
        const j = pos[c.charCodeAt(0) - 97];
        ans += Math.abs(i - j);
        i = j;
    }
    return ans;
}
