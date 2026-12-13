/**
 * @desc see:https://leetcode.com/problems/design-hashset/description/
 */

class MyHashSet {
    data;
    constructor(){
        this.data = new Array(10 ** 6 + 1).fill(false);
    }
    add(key) {
        this.data[key] = true;
    }
    remove(key) {
        this.data[key] = false;
    }
    contains(key) {
        return this.data[key];
    }
}
