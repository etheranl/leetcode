/**
 * @desc see:https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree-iii/description/
 */

function lowestCommonAncestor(p, q) {
    const vis = new Set();
    for(let node = p; node; node = node.parent){
        vis.add(node);
    }
    for(let node = q;; node = node.parent){
        if (vis.has(node)) {
            return node;
        }
    }
}
