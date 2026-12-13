/**
 * @desc see:https://leetcode.com/problems/grumpy-bookstore-owner/description/
 */

/**
 * @param {number[]} customers
 * @param {number[]} grumpy
 * @param {number} minutes
 * @return {number}
 */
function maxSatisfied(customers, grumpy, minutes) {
    let [cnt, tot] = [
        0,
        0
    ];
    for(let i = 0; i < minutes; ++i){
        cnt += customers[i] * grumpy[i];
        tot += customers[i] * (grumpy[i] ^ 1);
    }
    let mx = cnt;
    for(let i = minutes; i < customers.length; ++i){
        cnt += customers[i] * grumpy[i];
        cnt -= customers[i - minutes] * grumpy[i - minutes];
        mx = Math.max(mx, cnt);
        tot += customers[i] * (grumpy[i] ^ 1);
    }
    return tot + mx;
}
