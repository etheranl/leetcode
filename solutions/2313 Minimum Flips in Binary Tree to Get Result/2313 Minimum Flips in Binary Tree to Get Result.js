/**
 * @desc see:https://leetcode.com/problems/minimum-flips-in-binary-tree-to-get-result/description/
 */

function minimumFlips(root, result) {
    const dfs = (root)=>{
        if (!root) {
            return [
                1 << 30,
                1 << 30
            ];
        }
        const x = root.val;
        if (x < 2) {
            return [
                x,
                x ^ 1
            ];
        }
        const [l0, l1] = dfs(root.left);
        const [r0, r1] = dfs(root.right);
        if (x === 2) {
            return [
                l0 + r0,
                Math.min(l0 + r1, l1 + r0, l1 + r1)
            ];
        }
        if (x === 3) {
            return [
                Math.min(l0 + r0, l0 + r1, l1 + r0),
                l1 + r1
            ];
        }
        if (x === 4) {
            return [
                Math.min(l0 + r0, l1 + r1),
                Math.min(l0 + r1, l1 + r0)
            ];
        }
        return [
            Math.min(l1, r1),
            Math.min(l0, r0)
        ];
    };
    return dfs(root)[result ? 1 : 0];
}
