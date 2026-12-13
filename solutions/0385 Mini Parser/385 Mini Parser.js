/**
 * @desc see:https://leetcode.com/problems/mini-parser/description/
 */

/**
 * // This is the interface that allows for creating nested lists.
 * // You should not implement it, or speculate about its implementation
 * function NestedInteger() {
 *
 *     Return true if this NestedInteger holds a single integer, rather than a nested list.
 *     @return {boolean}
 *     this.isInteger = function() {
 *         ...
 *     };
 *
 *     Return the single integer that this NestedInteger holds, if it holds a single integer
 *     Return null if this NestedInteger holds a nested list
 *     @return {integer}
 *     this.getInteger = function() {
 *         ...
 *     };
 *
 *     Set this NestedInteger to hold a single integer equal to value.
 *     @return {void}
 *     this.setInteger = function(value) {
 *         ...
 *     };
 *
 *     Set this NestedInteger to hold a nested list and adds a nested integer elem to it.
 *     @return {void}
 *     this.add = function(elem) {
 *         ...
 *     };
 *
 *     Return the nested list that this NestedInteger holds, if it holds a nested list
 *     Return null if this NestedInteger holds a single integer
 *     @return {NestedInteger[]}
 *     this.getList = function() {
 *         ...
 *     };
 * };
 */
var deserialize = function (s) {
  if (s[0] !== '[') {
    const single = new NestedInteger();
    single.setInteger(Number(s));
    return single;
  }
  const stack = [];
  let current = null, start = 0;
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    if (ch === '[') {
      if (current) stack.push(current);
      current = new NestedInteger();
      start = i + 1;
    } else if (ch === ',' || ch === ']') {
      if (i > start) {
        const num = new NestedInteger();
        num.setInteger(Number(s.slice(start, i)));
        current.add(num);
      }
      start = i + 1;
      if (ch === ']' && stack.length) {
        const parent = stack.pop();
        parent.add(current);
        current = parent;
      }
    }
  }
  return current;
};
