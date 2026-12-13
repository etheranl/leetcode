/**
 * @desc see:https://leetcode.com/problems/flatten-2d-vector/description/
 */

class Vector2D {
    i;
    j;
    vec;
    constructor(vec){
        this.i = 0;
        this.j = 0;
        this.vec = vec;
    }
    next() {
        this.forward();
        return this.vec[this.i][this.j++];
    }
    hasNext() {
        this.forward();
        return this.i < this.vec.length;
    }
    forward() {
        while(this.i < this.vec.length && this.j >= this.vec[this.i].length){
            ++this.i;
            this.j = 0;
        }
    }
}
