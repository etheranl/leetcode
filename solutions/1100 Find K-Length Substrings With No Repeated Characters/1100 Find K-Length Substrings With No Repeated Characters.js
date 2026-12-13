/**
 * @desc see:https://leetcode.com/problems/find-k-length-substrings-with-no-repeated-characters/description/
 */

function numKLenSubstrNoRepeats(s, k) {
    const n = s.length;
    if (n < k) {
        return 0;
    }
    const cnt = new Map();
    for(let i = 0; i < k; ++i){
        cnt.set(s[i], (cnt.get(s[i]) ?? 0) + 1);
    }
    let ans = cnt.size === k ? 1 : 0;
    for(let i = k; i < n; ++i){
        cnt.set(s[i], (cnt.get(s[i]) ?? 0) + 1);
        cnt.set(s[i - k], (cnt.get(s[i - k]) ?? 0) - 1);
        if (cnt.get(s[i - k]) === 0) {
            cnt.delete(s[i - k]);
        }
        ans += cnt.size === k ? 1 : 0;
    }
    return ans;
}
