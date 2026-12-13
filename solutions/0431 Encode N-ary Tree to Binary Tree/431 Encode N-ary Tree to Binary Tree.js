/**
 * @desc see:https://leetcode.com/problems/encode-n-ary-tree-to-binary-tree/description/
 */

class Codec {
    constructor(){}
    serialize(root) {
        if (root === null) {
            return null;
        }
        const node = new TreeNode(root.val);
        if (root.children.length === 0) {
            return node;
        }
        let left = this.serialize(root.children[0]);
        node.left = left;
        for(let i = 1; i < root.children.length; i++){
            if (left) {
                left.right = this.serialize(root.children[i]);
                left = left.right;
            }
        }
        return node;
    }
    deserialize(root) {
        if (root === null) {
            return null;
        }
        const node = new _Node(root.val);
        if (root.left === null) {
            return node;
        }
        let left = root.left;
        while(left !== null){
            node.children.push(this.deserialize(left));
            left = left.right;
        }
        return node;
    }
}
