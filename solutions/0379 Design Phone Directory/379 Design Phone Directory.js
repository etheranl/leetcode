/**
 * @desc see:https://leetcode.com/problems/design-phone-directory/description/
 */

class PhoneDirectory {
    available = new Set();
    constructor(maxNumbers){
        for(let i = 0; i < maxNumbers; ++i){
            this.available.add(i);
        }
    }
    get() {
        const [x] = this.available;
        if (x === undefined) {
            return -1;
        }
        this.available.delete(x);
        return x;
    }
    check(number) {
        return this.available.has(number);
    }
    release(number) {
        this.available.add(number);
    }
}
