/**
 * @desc see:https://leetcode.com/problems/apply-discount-every-n-orders/description/
 */

/**
 * @param {number} n
 * @param {number} discount
 * @param {number[]} products
 * @param {number[]} prices
 */
class Cashier {
    i;
    n;
    discount;
    d;
    constructor(n, discount, products, prices){
        this.i = 0;
        this.n = n;
        this.discount = discount;
        this.d = new Map();
        for(let j = 0; j < products.length; j++){
            this.d.set(products[j], prices[j]);
        }
    }
    getBill(product, amount) {
        this.i = (this.i + 1) % this.n;
        let x = 0;
        for(let j = 0; j < product.length; j++){
            x += (this.d.get(product[j]) || 0) * amount[j];
        }
        if (this.i === 0) {
            return x - this.discount * x / 100;
        }
        return x;
    }
}
