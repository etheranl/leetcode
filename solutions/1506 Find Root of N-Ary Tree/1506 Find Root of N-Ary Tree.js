/**
 * @desc see:https://leetcode.com/problems/find-root-of-n-ary-tree/description/
 */

function findRoot(tree) {
    let x = 0;
    for (const node of tree){
        x ^= node.val;
        for (const child of node.children){
            x ^= child.val;
        }
    }
    return tree.find((node)=>node.val === x) || null;
}
