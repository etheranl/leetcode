/**
 * @desc see:https://leetcode.com/problems/design-sql/description/
 */

/**
 * @param {string[]} names
 * @param {number[]} columns
 */
var SQL = function(names, columns) {
  this.tables = new Map();
  this.nextRowIds = new Map();

  for (let i = 0; i < names.length; i++) {
    this.tables.set(names[i], {
      columns: columns[i],
      rows: new Map()
    });
    this.nextRowIds.set(names[i], 1);
  }
};

/**
 * @param {string} name
 * @param {string[]} row
 * @return {boolean}
 */
SQL.prototype.ins = function(name, row) {
  if (!this.tables.has(name)) return false;

  const table = this.tables.get(name);
  if (row.length !== table.columns) return false;

  const rowId = this.nextRowIds.get(name);
  table.rows.set(rowId, row);
  this.nextRowIds.set(name, rowId + 1);

  return true;
};

/**
 * @param {string} name
 * @param {number} rowId
 * @return {void}
 */
SQL.prototype.rmv = function(name, rowId) {
  if (!this.tables.has(name)) return;

  const table = this.tables.get(name);
  table.rows.delete(rowId);
};

/**
 * @param {string} name
 * @param {number} rowId
 * @param {number} columnId
 * @return {string}
 */
SQL.prototype.sel = function(name, rowId, columnId) {
  if (!this.tables.has(name)) return '<null>';

  const table = this.tables.get(name);
  if (!table.rows.has(rowId) || columnId < 1 || columnId > table.columns) {
    return '<null>';
  }

  return table.rows.get(rowId)[columnId - 1];
};

/**
 * @param {string} name
 * @return {string[]}
 */
SQL.prototype.exp = function(name) {
  if (!this.tables.has(name)) return [];

  const table = this.tables.get(name);
  const result = [];

  for (const [rowId, row] of table.rows) {
    result.push(`${rowId},${row.join(',')}`);
  }

  return result;
};
