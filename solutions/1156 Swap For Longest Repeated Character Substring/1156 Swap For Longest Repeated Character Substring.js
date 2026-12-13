/**
 * @desc see:https://leetcode.com/problems/swap-for-longest-repeated-character-substring/description/
 */

/**
 * @param {string} text
 * @return {number}
 */
function maxRepOpt1(text) {
    const idx = (c)=>c.charCodeAt(0) - 'a'.charCodeAt(0);
    const cnt = new Array(26).fill(0);
    for (const c of text){
        cnt[idx(c)]++;
    }
    let ans = 0;
    let i = 0;
    const n = text.length;
    while(i < n){
        let j = i;
        while(j < n && text[j] === text[i]){
            ++j;
        }
        const l = j - i;
        let k = j + 1;
        while(k < n && text[k] === text[i]){
            ++k;
        }
        const r = k - j - 1;
        ans = Math.max(ans, Math.min(cnt[idx(text[i])], l + r + 1));
        i = j;
    }
    return ans;
}
