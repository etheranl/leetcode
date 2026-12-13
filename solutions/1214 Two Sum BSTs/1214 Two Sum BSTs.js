/**
 * @desc see:https://leetcode.com/problems/two-sum-bsts/description/
 */

function twoSumBSTs(root1, root2, target) {
    const nums = Array(2).fill(0).map(()=>[]);
    const dfs = (root, i)=>{
        if (!root) {
            return;
        }
        dfs(root.left, i);
        nums[i].push(root.val);
        dfs(root.right, i);
    };
    dfs(root1, 0);
    dfs(root2, 1);
    let i = 0;
    let j = nums[1].length - 1;
    while(i < nums[0].length && j >= 0){
        const x = nums[0][i] + nums[1][j];
        if (x === target) {
            return true;
        }
        if (x < target) {
            ++i;
        } else {
            --j;
        }
    }
    return false;
}
