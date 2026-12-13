/**
 * @desc see:https://leetcode.com/problems/design-an-ordered-stream/description/
 */

/**
 * @param {number} n
 */
class OrderedStream {
    ptr;
    data;
    constructor(n){
        this.ptr = 1;
        this.data = Array(n + 1);
    }
    insert(idKey, value) {
        this.data[idKey] = value;
        const ans = [];
        while(this.data[this.ptr]){
            ans.push(this.data[this.ptr++]);
        }
        return ans;
    }
}
