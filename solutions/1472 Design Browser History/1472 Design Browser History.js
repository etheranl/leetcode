/**
 * @desc see:https://leetcode.com/problems/design-browser-history/description/
 */

/**
 * @param {string} homepage
 */
class BrowserHistory {
    stk1 = [];
    stk2 = [];
    constructor(homepage){
        this.visit(homepage);
    }
    visit(url) {
        this.stk1.push(url);
        this.stk2 = [];
    }
    back(steps) {
        for(let i = 0; i < steps && this.stk1.length > 1; ++i){
            this.stk2.push(this.stk1.pop());
        }
        return this.stk1.at(-1);
    }
    forward(steps) {
        for(let i = 0; i < steps && this.stk2.length; ++i){
            this.stk1.push(this.stk2.pop());
        }
        return this.stk1.at(-1);
    }
}
