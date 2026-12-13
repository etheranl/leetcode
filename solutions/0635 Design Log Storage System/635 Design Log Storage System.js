/**
 * @desc see:https://leetcode.com/problems/design-log-storage-system/description/
 */

var LogSystem = function() {
  this.logs = [];
  this.granularities = {
    Year: 4,
    Month: 7,
    Day: 10,
    Hour: 13,
    Minute: 16,
    Second: 19
  };
};

/**
 * @param {number} id
 * @param {string} timestamp
 * @return {void}
 */
LogSystem.prototype.put = function(id, timestamp) {
  this.logs.push([timestamp, id]);
};

/**
 * @param {string} start
 * @param {string} end
 * @param {string} granularity
 * @return {number[]}
 */
LogSystem.prototype.retrieve = function(start, end, granularity) {
  const precision = this.granularities[granularity];
  const startKey = start.slice(0, precision).padEnd(19, '0');
  const endKey = end.slice(0, precision).padEnd(19, '9');

  const result = [];
  for (const [timestamp, id] of this.logs) {
    const key = timestamp.slice(0, precision).padEnd(19, '0');
    if (key >= startKey && key <= endKey) {
      result.push(id);
    }
  }

  return result.sort((a, b) => a - b);
};
