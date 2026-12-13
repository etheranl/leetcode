/**
 * @desc see:https://leetcode.com/problems/design-a-stack-with-increment-operation/description/
 */

/**
 * @param {number} maxSize
 */
class CustomStack {
    stk;
    add;
    i;
    constructor(maxSize){
        this.stk = Array(maxSize).fill(0);
        this.add = Array(maxSize).fill(0);
        this.i = 0;
    }
    push(x) {
        if (this.i < this.stk.length) {
            this.stk[this.i++] = x;
        }
    }
    pop() {
        if (this.i <= 0) {
            return -1;
        }
        const ans = this.stk[--this.i] + this.add[this.i];
        if (this.i > 0) {
            this.add[this.i - 1] += this.add[this.i];
        }
        this.add[this.i] = 0;
        return ans;
    }
    increment(k, val) {
        if (this.i > 0) {
            this.add[Math.min(this.i, k) - 1] += val;
        }
    }
}
