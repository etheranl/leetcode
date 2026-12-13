/**
 * @desc see:https://leetcode.com/problems/online-stock-span/description/
 */

class StockSpanner {
    stk;
    constructor(){
        this.stk = [];
    }
    next(price) {
        let cnt = 1;
        while(this.stk.length && this.stk.at(-1)[0] <= price){
            cnt += this.stk.pop()[1];
        }
        this.stk.push([
            price,
            cnt
        ]);
        return cnt;
    }
}
