/**
 * @desc see:https://leetcode.com/problems/design-hashmap/description/
 */

class MyHashMap {
    data;
    constructor(){
        this.data = new Array(10 ** 6 + 1).fill(-1);
    }
    put(key, value) {
        this.data[key] = value;
    }
    get(key) {
        return this.data[key];
    }
    remove(key) {
        this.data[key] = -1;
    }
}
