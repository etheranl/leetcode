/**
 * @desc see:https://leetcode.com/problems/design-excel-sum-formula/description/
 */

/**
 * @param {number} height
 * @param {character} width
 */
var Excel = function(height, width) {
  this.height = height;
  this.width = width.charCodeAt(0) - 64;
  this.matrix = new Array(height).fill().map(() => new Array(this.width).fill(0));
  this.formulas = new Map();
  this.dependencies = new Map();
};

/**
 * @param {number} row
 * @param {character} column
 * @param {number} val
 * @return {void}
 */
Excel.prototype.set = function(row, column, val) {
  const col = column.charCodeAt(0) - 65;
  const key = `${row}:${column}`;
  this.matrix[row - 1][col] = val;
  if (this.formulas.has(key)) {
    this.formulas.delete(key);
    this.dependencies.get(key)?.delete(key);
  }
  this.updateDependents(row, column);
};

/**
 * @param {number} row
 * @param {character} column
 * @return {number}
 */
Excel.prototype.get = function(row, column) {
  const col = column.charCodeAt(0) - 65;
  return this.matrix[row - 1][col];
};

/**
 * @param {number} row
 * @param {character} column
 * @param {string[]} numbers
 * @return {number}
 */
Excel.prototype.sum = function(row, column, numbers) {
  const col = column.charCodeAt(0) - 65;
  const cellKey = `${row}:${column}`;
  const cells = [];

  for (const num of numbers) {
    if (num.includes(':')) {
      const [start, end] = num.split(':');
      const startCol = start[0].charCodeAt(0) - 65;
      const startRow = parseInt(start.slice(1)) - 1;
      const endCol = end[0].charCodeAt(0) - 65;
      const endRow = parseInt(end.slice(1)) - 1;

      for (let r = startRow; r <= endRow; r++) {
        for (let c = startCol; c <= endCol; c++) {
          cells.push([r, c]);
        }
      }
    } else {
      const c = num[0].charCodeAt(0) - 65;
      const r = parseInt(num.slice(1)) - 1;
      cells.push([r, c]);
    }
  }

  if (this.formulas.has(cellKey)) {
    for (const [r, c] of this.formulas.get(cellKey)) {
      const depKey = `${r + 1}:${String.fromCharCode(c + 65)}`;
      this.dependencies.get(depKey)?.delete(cellKey);
    }
  }

  this.formulas.set(cellKey, cells);
  for (const [r, c] of cells) {
    const depKey = `${r + 1}:${String.fromCharCode(c + 65)}`;
    if (!this.dependencies.has(depKey)) {
      this.dependencies.set(depKey, new Set());
    }
    this.dependencies.get(depKey).add(cellKey);
  }

  const total = this.calculateSum(cells);
  this.matrix[row - 1][col] = total;
  this.updateDependents(row, column);
  return total;
};

Excel.prototype.calculateSum = function(cells) {
  return cells.reduce((sum, [r, c]) => sum + this.matrix[r][c], 0);
};

Excel.prototype.updateDependents = function(row, column) {
  const key = `${row}:${column}`;
  if (!this.dependencies.has(key)) return;

  for (const depKey of this.dependencies.get(key)) {
    const [depRow, depCol] = depKey.split(':');
    const col = depCol.charCodeAt(0) - 65;
    const cells = this.formulas.get(depKey);
    if (cells) {
      const newSum = this.calculateSum(cells);
      this.matrix[parseInt(depRow) - 1][col] = newSum;
      this.updateDependents(parseInt(depRow), depCol);
    }
  }
};
