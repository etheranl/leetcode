/**
 * @desc see:https://leetcode.com/problems/snail-traversal/description/
 */

/**
 * @param {number} rowsCount
 * @param {number} colsCount
 * @return {Array<Array<number>>}
 */
Array.prototype.snail = function(rowsCount, colsCount) {
    if (rowsCount * colsCount !== this.length) {
        return [];
    }
    const ans = Array.from({
        length: rowsCount
    }, ()=>Array(colsCount));
    for(let h = 0, i = 0, j = 0, k = 1; h < this.length; ++h){
        ans[i][j] = this[h];
        i += k;
        if (i === rowsCount || i === -1) {
            i -= k;
            k = -k;
            ++j;
        }
    }
    return ans;
};
