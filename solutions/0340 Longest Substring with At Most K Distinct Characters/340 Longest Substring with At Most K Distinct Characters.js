/**
 * @desc see:https://leetcode.com/problems/longest-substring-with-at-most-k-distinct-characters/description/
 */

function lengthOfLongestSubstringKDistinct(s, k) {
    const cnt = new Map();
    let l = 0;
    for (const c of s){
        cnt.set(c, (cnt.get(c) ?? 0) + 1);
        if (cnt.size > k) {
            cnt.set(s[l], cnt.get(s[l]) - 1);
            if (cnt.get(s[l]) === 0) {
                cnt.delete(s[l]);
            }
            l++;
        }
    }
    return s.length - l;
}
