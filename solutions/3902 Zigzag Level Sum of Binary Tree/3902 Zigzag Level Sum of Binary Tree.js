/**
 * @desc see:https://leetcode.com/problems/zigzag-level-sum-of-binary-tree/description/
 */

function zigzagLevelSum(root) {
    let q = [
        root
    ];
    const ans = [];
    let left = true;
    while(q.length > 0){
        const nq = [];
        for (const { left, right } of q){
            if (left !== null) {
                nq.push(left);
            }
            if (right !== null) {
                nq.push(right);
            }
        }
        const m = q.length;
        let s = 0;
        for(let i = 0; i < m; i++){
            const node = left ? q[i] : q[m - i - 1];
            const child = left ? node.left : node.right;
            if (child === null) {
                break;
            }
            s += node.val;
        }
        ans.push(s);
        left = !left;
        q = nq;
    }
    return ans;
}
