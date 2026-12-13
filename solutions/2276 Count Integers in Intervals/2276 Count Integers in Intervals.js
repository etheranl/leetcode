/**
 * @desc see:https://leetcode.com/problems/count-integers-in-intervals/description/
 */

class CountIntervals {
    left;
    right;
    start;
    end;
    sum;
    constructor(start = 0, end = 10 ** 9){
        this.left = null;
        this.right = null;
        this.start = start;
        this.end = end;
        this.sum = 0;
    }
    add(left, right) {
        if (this.sum == this.end - this.start + 1) return;
        if (left <= this.start && right >= this.end) {
            this.sum = this.end - this.start + 1;
            return;
        }
        let mid = this.start + this.end >> 1;
        if (!this.left) this.left = new CountIntervals(this.start, mid);
        if (!this.right) this.right = new CountIntervals(mid + 1, this.end);
        if (left <= mid) this.left.add(left, right);
        if (right > mid) this.right.add(left, right);
        this.sum = this.left.sum + this.right.sum;
    }
    count() {
        return this.sum;
    }
}
