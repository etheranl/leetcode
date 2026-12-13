/**
 * @desc see:https://leetcode.com/problems/next-greater-numerically-balanced-number/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
function nextBeautifulNumber(n) {
    for(let x = n + 1;; ++x){
        const cnt = Array(10).fill(0);
        for(let y = x; y > 0; y = y / 10 | 0){
            cnt[y % 10]++;
        }
        let ok = true;
        for(let i = 0; i < 10; ++i){
            if (cnt[i] && cnt[i] !== i) {
                ok = false;
                break;
            }
        }
        if (ok) {
            return x;
        }
    }
}
