/**
 * @desc see:https://leetcode.com/problems/minimum-number-of-operations-to-sort-a-binary-tree-by-level/description/
 */

/**
 * Definition for a binary tree node.
 * function TreeNode(val, left, right) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.left = (left===undefined ? null : left)
 *     this.right = (right===undefined ? null : right)
 * }
 */
/**
 * @param {TreeNode} root
 * @return {number}
 */
function minimumOperations(root) {
    const queue = [
        root
    ];
    let ans = 0;
    while(queue.length !== 0){
        const n = queue.length;
        const row = [];
        for(let i = 0; i < n; i++){
            const { val, left, right } = queue.shift();
            row.push(val);
            left && queue.push(left);
            right && queue.push(right);
        }
        for(let i = 0; i < n - 1; i++){
            let minIdx = i;
            for(let j = i + 1; j < n; j++){
                if (row[j] < row[minIdx]) {
                    minIdx = j;
                }
            }
            if (i !== minIdx) {
                [row[i], row[minIdx]] = [
                    row[minIdx],
                    row[i]
                ];
                ans++;
            }
        }
    }
    return ans;
}
