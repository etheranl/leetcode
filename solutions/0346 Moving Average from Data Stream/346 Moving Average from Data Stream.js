/**
 * @desc see:https://leetcode.com/problems/moving-average-from-data-stream/description/
 */

class MovingAverage {
    s = 0;
    cnt = 0;
    data;
    constructor(size){
        this.data = Array(size).fill(0);
    }
    next(val) {
        const i = this.cnt % this.data.length;
        this.s += val - this.data[i];
        this.data[i] = val;
        this.cnt++;
        return this.s / Math.min(this.cnt, this.data.length);
    }
}
