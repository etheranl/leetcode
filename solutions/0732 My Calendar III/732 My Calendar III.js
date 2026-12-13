/**
 * @desc see:https://leetcode.com/problems/my-calendar-iii/description/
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
    root = new Node(1, 1e9 + 1);
    constructor(){}
    modify(l, r, v, node = this.root) {
        if (l > r) {
            return;
        }
        if (node.l >= l && node.r <= r) {
            node.v += v;
            node.add += v;
            return;
        }
        this.pushdown(node);
        if (l <= node.mid) {
            this.modify(l, r, v, node.left);
        }
        if (r > node.mid) {
            this.modify(l, r, v, node.right);
        }
        this.pushup(node);
    }
    query(l, r, node = this.root) {
        if (l > r) {
            return 0;
        }
        if (node.l >= l && node.r <= r) {
            return node.v;
        }
        this.pushdown(node);
        let v = 0;
        if (l <= node.mid) {
            v = Math.max(v, this.query(l, r, node.left));
        }
        if (r > node.mid) {
            v = Math.max(v, this.query(l, r, node.right));
        }
        return v;
    }
    pushup(node) {
        node.v = Math.max(node.left.v, node.right.v);
    }
    pushdown(node) {
        if (node.left === null) {
            node.left = new Node(node.l, node.mid);
        }
        if (node.right === null) {
            node.right = new Node(node.mid + 1, node.r);
        }
        if (node.add !== 0) {
            const left = node.left;
            const right = node.right;
            left.add += node.add;
            right.add += node.add;
            left.v += node.add;
            right.v += node.add;
            node.add = 0;
        }
    }
}
class MyCalendarThree {
    tree;
    constructor(){
        this.tree = new SegmentTree();
    }
    book(start, end) {
        this.tree.modify(start + 1, end, 1);
        return this.tree.query(1, 1e9 + 1);
    }
}
