/**
 * @desc see:https://leetcode.com/problems/find-consecutive-integers-from-a-data-stream/description/
 */

/**
 * @param {number} value
 * @param {number} k
 */
class DataStream {
    val;
    k;
    cnt;
    constructor(value, k){
        this.val = value;
        this.k = k;
        this.cnt = 0;
    }
    consec(num) {
        this.cnt = this.val === num ? this.cnt + 1 : 0;
        return this.cnt >= this.k;
    }
}
