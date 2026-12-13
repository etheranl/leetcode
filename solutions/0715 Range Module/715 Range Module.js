/**
 * @desc see:https://leetcode.com/problems/range-module/description/
 */

class Node {
    left;
    right;
    add;
    v;
    constructor(){
        this.left = null;
        this.right = null;
        this.add = 0;
        this.v = false;
    }
}
class SegmentTree {
    root;
    constructor(){
        this.root = new Node();
    }
    modify(left, right, v, l = 1, r = 1e9, node = null) {
        if (node === null) {
            node = this.root;
        }
        if (l >= left && r <= right) {
            node.v = v === 1;
            node.add = v;
            return;
        }
        this.pushdown(node);
        const mid = l + r >> 1;
        if (left <= mid) {
            this.modify(left, right, v, l, mid, node.left);
        }
        if (right > mid) {
            this.modify(left, right, v, mid + 1, r, node.right);
        }
        this.pushup(node);
    }
    query(left, right, l = 1, r = 1e9, node = null) {
        if (node === null) {
            node = this.root;
        }
        if (l >= left && r <= right) {
            return node.v;
        }
        this.pushdown(node);
        const mid = l + r >> 1;
        let result = true;
        if (left <= mid) {
            result = result && this.query(left, right, l, mid, node.left);
        }
        if (right > mid) {
            result = result && this.query(left, right, mid + 1, r, node.right);
        }
        return result;
    }
    pushup(node) {
        node.v = !!(node.left && node.left.v && node.right && node.right.v);
    }
    pushdown(node) {
        if (node.left === null) {
            node.left = new Node();
        }
        if (node.right === null) {
            node.right = new Node();
        }
        if (node.add !== 0) {
            node.left.add = node.add;
            node.right.add = node.add;
            node.left.v = node.add === 1;
            node.right.v = node.add === 1;
            node.add = 0;
        }
    }
}
class RangeModule {
    tree;
    constructor(){
        this.tree = new SegmentTree();
    }
    addRange(left, right) {
        this.tree.modify(left, right - 1, 1);
    }
    queryRange(left, right) {
        return this.tree.query(left, right - 1);
    }
    removeRange(left, right) {
        this.tree.modify(left, right - 1, -1);
    }
}
