/**
 * @desc see:https://leetcode.com/problems/design-memory-allocator/description/
 */

/**
 * @param {number} n
 */
class Allocator {
    m;
    constructor(n){
        this.m = Array(n).fill(0);
    }
    allocate(size, mID) {
        let cnt = 0;
        for(let i = 0; i < this.m.length; i++){
            if (this.m[i] > 0) {
                cnt = 0;
            } else if (++cnt === size) {
                for(let j = i - size + 1; j <= i; j++){
                    this.m[j] = mID;
                }
                return i - size + 1;
            }
        }
        return -1;
    }
    freeMemory(mID) {
        let ans = 0;
        for(let i = 0; i < this.m.length; i++){
            if (this.m[i] === mID) {
                this.m[i] = 0;
                ans++;
            }
        }
        return ans;
    }
}
