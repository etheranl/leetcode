/**
 * @desc see:https://leetcode.com/problems/subrectangle-queries/description/
 */

/**
 * @param {number[][]} rectangle
 */
class SubrectangleQueries {
    g;
    ops;
    constructor(rectangle){
        this.g = rectangle;
        this.ops = [];
    }
    updateSubrectangle(row1, col1, row2, col2, newValue) {
        this.ops.push([
            row1,
            col1,
            row2,
            col2,
            newValue
        ]);
    }
    getValue(row, col) {
        for(let i = this.ops.length - 1; ~i; --i){
            const [r1, c1, r2, c2, v] = this.ops[i];
            if (r1 <= row && row <= r2 && c1 <= col && col <= c2) {
                return v;
            }
        }
        return this.g[row][col];
    }
}
