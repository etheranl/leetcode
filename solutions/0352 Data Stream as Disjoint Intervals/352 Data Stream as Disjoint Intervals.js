/**
 * @desc see:https://leetcode.com/problems/data-stream-as-disjoint-intervals/description/
 */

var SummaryRanges = function () {
  this.intervals = [];
};

/** 
 * @param {number} value
 * @return {void}
 */
SummaryRanges.prototype.addNum = function (value) {
  const list = this.intervals;
  let lo = 0, hi = list.length;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (list[mid][0] <= value) lo = mid + 1; else hi = mid;
  }
  const prev = list[lo - 1], next = list[lo];
  if (prev && prev[1] >= value) return;
  const joinPrev = prev && prev[1] + 1 === value, joinNext = next && next[0] - 1 === value;
  if (joinPrev && joinNext) {
    prev[1] = next[1];
    list.splice(lo, 1);
  } else if (joinPrev) prev[1] = value;
  else if (joinNext) next[0] = value;
  else list.splice(lo, 0, [value, value]);
};

/**
 * @return {number[][]}
 */
SummaryRanges.prototype.getIntervals = function () {
  return this.intervals.map((interval) => interval.slice());
};
