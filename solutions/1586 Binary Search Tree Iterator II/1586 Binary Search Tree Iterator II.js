/**
 * @desc see:https://leetcode.com/problems/binary-search-tree-iterator-ii/description/
 */

class BSTIterator {
    nums;
    n;
    i;
    constructor(root){
        this.nums = [];
        const dfs = (root)=>{
            if (!root) {
                return;
            }
            dfs(root.left);
            this.nums.push(root.val);
            dfs(root.right);
        };
        dfs(root);
        this.n = this.nums.length;
        this.i = -1;
    }
    hasNext() {
        return this.i < this.n - 1;
    }
    next() {
        return this.nums[++this.i];
    }
    hasPrev() {
        return this.i > 0;
    }
    prev() {
        return this.nums[--this.i];
    }
}
