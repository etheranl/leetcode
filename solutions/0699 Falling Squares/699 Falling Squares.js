/**
 * @desc see:https://leetcode.com/problems/falling-squares/description/
 */

class Node {
    left = null;
    right = null;
    l;
    r;
    mid;
    v = 0;
    add = 0;
    constructor(l, r){
        this.l = l;
        this.r = r;
        this.mid = l + r >> 1;
    }
}
class SegmentTree {
    root = new Node(1, 1e9);
    modify(l, r, v) {
        this.modifyNode(l, r, v, this.root);
    }
    modifyNode(l, r, v, node) {
        if (l > r) {
            return;
        }
        if (node.l >= l && node.r <= r) {
            node.v = v;
            node.add = v;
            return;
        }
        this.pushdown(node);
        if (l <= node.mid) {
            this.modifyNode(l, r, v, node.left);
        }
        if (r > node.mid) {
            this.modifyNode(l, r, v, node.right);
        }
        this.pushup(node);
    }
    query(l, r) {
        return this.queryNode(l, r, this.root);
    }
    queryNode(l, r, node) {
        if (l > r) {
            return 0;
        }
        if (node.l >= l && node.r <= r) {
            return node.v;
        }
        this.pushdown(node);
        let v = 0;
        if (l <= node.mid) {
            v = Math.max(v, this.queryNode(l, r, node.left));
        }
        if (r > node.mid) {
            v = Math.max(v, this.queryNode(l, r, node.right));
        }
        return v;
    }
    pushup(node) {
        node.v = Math.max(node.left.v, node.right.v);
    }
    pushdown(node) {
        if (node.left == null) {
            node.left = new Node(node.l, node.mid);
        }
        if (node.right == null) {
            node.right = new Node(node.mid + 1, node.r);
        }
        if (node.add != 0) {
            let left = node.left, right = node.right;
            left.add = node.add;
            right.add = node.add;
            left.v = node.add;
            right.v = node.add;
            node.add = 0;
        }
    }
}
/**
 * @param {number[][]} positions
 * @return {number[]}
 */
function fallingSquares(positions) {
    const ans = [];
    const tree = new SegmentTree();
    let mx = 0;
    for (const [l, w] of positions){
        const r = l + w - 1;
        const h = tree.query(l, r) + w;
        mx = Math.max(mx, h);
        ans.push(mx);
        tree.modify(l, r, h);
    }
    return ans;
}
