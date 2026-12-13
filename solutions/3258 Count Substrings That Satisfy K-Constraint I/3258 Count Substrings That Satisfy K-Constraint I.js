/**
 * @desc see:https://leetcode.com/problems/count-substrings-that-satisfy-k-constraint-i/description/
 */

/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
function countKConstraintSubstrings(s, k) {
    const cnt = [
        0,
        0
    ];
    let [ans, l] = [
        0,
        0
    ];
    for(let r = 0; r < s.length; ++r){
        cnt[+s[r]]++;
        while(cnt[0] > k && cnt[1] > k){
            cnt[+s[l++]]--;
        }
        ans += r - l + 1;
    }
    return ans;
}
