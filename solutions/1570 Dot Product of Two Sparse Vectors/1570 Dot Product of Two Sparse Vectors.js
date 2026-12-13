/**
 * @desc see:https://leetcode.com/problems/dot-product-of-two-sparse-vectors/description/
 */

class SparseVector {
    d;
    constructor(nums){
        this.d = new Map();
        for(let i = 0; i < nums.length; ++i){
            if (nums[i] != 0) {
                this.d.set(i, nums[i]);
            }
        }
    }
    dotProduct(vec) {
        let a = this.d;
        let b = vec.d;
        if (a.size > b.size) {
            [a, b] = [
                b,
                a
            ];
        }
        let ans = 0;
        for (const [i, x] of a){
            if (b.has(i)) {
                ans += x * b.get(i);
            }
        }
        return ans;
    }
}
