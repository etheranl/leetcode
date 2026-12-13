/**
 * @desc see:https://leetcode.com/problems/simple-bank-system/description/
 */

/**
 * @param {number[]} balance
 */
class Bank {
    balance;
    constructor(balance){
        this.balance = balance;
    }
    transfer(account1, account2, money) {
        if (account1 > this.balance.length || account2 > this.balance.length || money > this.balance[account1 - 1]) return false;
        this.balance[account1 - 1] -= money;
        this.balance[account2 - 1] += money;
        return true;
    }
    deposit(account, money) {
        if (account > this.balance.length) return false;
        this.balance[account - 1] += money;
        return true;
    }
    withdraw(account, money) {
        if (account > this.balance.length || money > this.balance[account - 1]) {
            return false;
        }
        this.balance[account - 1] -= money;
        return true;
    }
}
