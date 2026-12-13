/**
 * @desc see:https://leetcode.com/problems/design-spreadsheet/description/
 */

/**
 * @param {number} rows
 */
class Spreadsheet {
    d;
    constructor(rows){
        this.d = new Map();
    }
    setCell(cell, value) {
        this.d.set(cell, value);
    }
    resetCell(cell) {
        this.d.delete(cell);
    }
    getValue(formula) {
        let ans = 0;
        const cells = formula.slice(1).split('+');
        for (const cell of cells){
            ans += isNaN(Number(cell)) ? this.d.get(cell) || 0 : Number(cell);
        }
        return ans;
    }
}
