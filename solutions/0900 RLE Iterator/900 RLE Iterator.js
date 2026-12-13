/**
 * @desc see:https://leetcode.com/problems/rle-iterator/description/
 */

/**
 * @param {number[]} encoding
 */
class RLEIterator {
    encoding;
    i;
    j;
    constructor(encoding){
        this.encoding = encoding;
        this.i = 0;
        this.j = 0;
    }
    next(n) {
        while(this.i < this.encoding.length){
            if (this.encoding[this.i] - this.j < n) {
                n -= this.encoding[this.i] - this.j;
                this.i += 2;
                this.j = 0;
            } else {
                this.j += n;
                return this.encoding[this.i + 1];
            }
        }
        return -1;
    }
}
