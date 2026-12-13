/**
 * @desc see:https://leetcode.com/problems/median-of-a-binary-search-tree-level/description/
 */

function levelMedian(root, level) {
    const nums = [];
    const dfs = (node, i)=>{
        if (node === null) {
            return;
        }
        dfs(node.left, i + 1);
        if (i === level) {
            nums.push(node.val);
        }
        dfs(node.right, i + 1);
    };
    dfs(root, 0);
    if (nums.length === 0) {
        return -1;
    }
    return nums[nums.length >> 1];
}
