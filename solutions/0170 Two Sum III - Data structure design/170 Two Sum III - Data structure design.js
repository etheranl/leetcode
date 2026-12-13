/**
 * @desc see:https://leetcode.com/problems/two-sum-iii-data-structure-design/description/
 */

class TwoSum {
    cnt = new Map();
    constructor(){}
    add(number) {
        this.cnt.set(number, (this.cnt.get(number) || 0) + 1);
    }
    find(value) {
        for (const [x, v] of this.cnt){
            const y = value - x;
            if (this.cnt.has(y) && (x !== y || v > 1)) {
                return true;
            }
        }
        return false;
    }
}
