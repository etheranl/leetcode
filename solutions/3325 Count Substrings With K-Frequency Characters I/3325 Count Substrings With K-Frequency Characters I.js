/**
 * @desc see:https://leetcode.com/problems/count-substrings-with-k-frequency-characters-i/description/
 */

/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
function numberOfSubstrings(s, k) {
    let [ans, l] = [
        0,
        0
    ];
    const cnt = Array(26).fill(0);
    for (const c of s){
        const x = c.charCodeAt(0) - 'a'.charCodeAt(0);
        ++cnt[x];
        while(cnt[x] >= k){
            --cnt[s[l++].charCodeAt(0) - 'a'.charCodeAt(0)];
        }
        ans += l;
    }
    return ans;
}
