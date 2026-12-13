'use strict';

/** First index i in [0..arr.length] with arr[i] >= target. */
function lowerBound(arr, target) {
  let l = 0, r = arr.length;
  while (l < r) {
    const m = (l + r) >>> 1;
    if (arr[m] < target) l = m + 1;
    else r = m;
  }
  return l;
}

/** First index i in [0..arr.length] with arr[i] > target. */
function upperBound(arr, target) {
  let l = 0, r = arr.length;
  while (l < r) {
    const m = (l + r) >>> 1;
    if (arr[m] <= target) l = m + 1;
    else r = m;
  }
  return l;
}

/** Smallest integer x in [lo, hi] where pred(x) is true (safe for > 32-bit integers). */
function firstTrue(lo, hi, pred) {
  let l = lo, r = hi;
  while (l < r) {
    const mid = l + Math.floor((r - l) / 2);
    if (pred(mid)) r = mid;
    else l = mid + 1;
  }
  return pred(l) ? l : hi + 1;
}

/** Largest integer x in [lo, hi] where pred(x) is true (safe for > 32-bit integers). */
function lastTrue(lo, hi, pred) {
  let l = lo, r = hi;
  while (l < r) {
    const mid = l + Math.floor((r - l + 1) / 2);
    if (pred(mid)) l = mid;
    else r = mid - 1;
  }
  return pred(l) ? l : lo - 1;
}

module.exports = { lowerBound, upperBound, firstTrue, lastTrue };
