/**
 * @desc see:https://leetcode.com/problems/design-skiplist/description/
 */

class Node {
    val;
    next;
    constructor(val, level){
        this.val = val;
        this.next = Array(level).fill(null);
    }
}
class Skiplist {
    static maxLevel = 32;
    static p = 0.25;
    head;
    level;
    constructor(){
        this.head = new Node(-1, Skiplist.maxLevel);
        this.level = 0;
    }
    search(target) {
        let curr = this.head;
        for(let i = this.level - 1; i >= 0; i--){
            curr = this.findClosest(curr, i, target);
            if (curr.next[i] && curr.next[i].val === target) {
                return true;
            }
        }
        return false;
    }
    add(num) {
        let curr = this.head;
        const level = this.randomLevel();
        const node = new Node(num, level);
        this.level = Math.max(this.level, level);
        for(let i = this.level - 1; i >= 0; i--){
            curr = this.findClosest(curr, i, num);
            if (i < level) {
                node.next[i] = curr.next[i];
                curr.next[i] = node;
            }
        }
    }
    erase(num) {
        let curr = this.head;
        let ok = false;
        for(let i = this.level - 1; i >= 0; i--){
            curr = this.findClosest(curr, i, num);
            if (curr.next[i] && curr.next[i].val === num) {
                curr.next[i] = curr.next[i].next[i];
                ok = true;
            }
        }
        while(this.level > 1 && this.head.next[this.level - 1] === null){
            this.level--;
        }
        return ok;
    }
    findClosest(curr, level, target) {
        while(curr.next[level] && curr.next[level].val < target){
            curr = curr.next[level];
        }
        return curr;
    }
    randomLevel() {
        let level = 1;
        while(level < Skiplist.maxLevel && Math.random() < Skiplist.p){
            level++;
        }
        return level;
    }
}
