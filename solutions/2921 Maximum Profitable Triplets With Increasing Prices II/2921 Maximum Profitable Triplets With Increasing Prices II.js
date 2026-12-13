/**
 * @desc see:https://leetcode.com/problems/maximum-profitable-triplets-with-increasing-prices-ii/description/
 */

class BinaryIndexedTree {
    n;
    c;
    constructor(n){
        this.n = n;
        this.c = Array(n + 1).fill(0);
    }
    update(x, v) {
        while(x <= this.n){
            this.c[x] = Math.max(this.c[x], v);
            x += x & -x;
        }
    }
    query(x) {
        let mx = 0;
        while(x > 0){
            mx = Math.max(mx, this.c[x]);
            x -= x & -x;
        }
        return mx;
    }
}
function maxProfit(prices, profits) {
    const n = prices.length;
    const left = Array(n).fill(0);
    const right = Array(n).fill(0);
    const m = Math.max(...prices);
    const tree1 = new BinaryIndexedTree(m + 1);
    const tree2 = new BinaryIndexedTree(m + 1);
    for(let i = 0; i < n; i++){
        const x = prices[i];
        left[i] = tree1.query(x - 1);
        tree1.update(x, profits[i]);
    }
    for(let i = n - 1; i >= 0; i--){
        const x = m + 1 - prices[i];
        right[i] = tree2.query(x - 1);
        tree2.update(x, profits[i]);
    }
    let ans = -1;
    for(let i = 0; i < n; i++){
        if (left[i] > 0 && right[i] > 0) {
            ans = Math.max(ans, left[i] + profits[i] + right[i]);
        }
    }
    return ans;
}
