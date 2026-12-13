/**
 * @desc see:https://leetcode.com/problems/minimum-number-of-days-to-make-m-bouquets/description/
 */

/**
 * @param {number[]} bloomDay
 * @param {number} m
 * @param {number} k
 * @return {number}
 */
function minDays(bloomDay, m, k) {
    const mx = Math.max(...bloomDay);
    let [l, r] = [
        1,
        mx + 1
    ];
    const check = (days)=>{
        let [cnt, cur] = [
            0,
            0
        ];
        for (const x of bloomDay){
            cur = x <= days ? cur + 1 : 0;
            if (cur === k) {
                cnt++;
                cur = 0;
            }
        }
        return cnt >= m;
    };
    while(l < r){
        const mid = l + r >> 1;
        if (check(mid)) {
            r = mid;
        } else {
            l = mid + 1;
        }
    }
    return l > mx ? -1 : l;
}
