/**
 * @desc see:https://leetcode.com/problems/minimum-cost-to-change-the-final-value-of-expression/description/
 */

/**
 * @param {string} expression
 * @return {number}
 */
var minOperationsToFlip = function(expression) {
  const stack = [];
  for (const char of expression) {
    if (char === ')') {
      const values = [];
      while (stack.length && stack[stack.length - 1][0] !== '(') {
        values.push(stack.pop());
      }
      stack.pop();
      let [val1, cost1] = values.pop();
      while (values.length) {
        const [op] = values.pop();
        const [val2, cost2] = values.pop();
        if (op === '&') {
          if (val1 === 1 && val2 === 1) {
            val1 = 1;
            cost1 = Math.min(cost1, cost2);
          } else if (val1 === 0 && val2 === 0) {
            val1 = 0;
            cost1 = Math.min(cost1 + 1, cost2 + 1);
          } else {
            val1 = 0;
            cost1 = Math.min(cost1 + cost2, 1);
          }
        } else {
          if (val1 === 1 && val2 === 1) {
            val1 = 1;
            cost1 = Math.min(cost1 + 1, cost2 + 1);
          } else if (val1 === 0 && val2 === 0) {
            val1 = 0;
            cost1 = Math.min(cost1, cost2);
          } else {
            val1 = 1;
            cost1 = Math.min(cost1 + cost2, 1);
          }
        }
      }
      stack.push([val1, cost1]);
    } else if (char === '1') {
      stack.push([1, 1]);
    } else if (char === '0') {
      stack.push([0, 1]);
    } else {
      stack.push([char]);
    }
  }

  const values = [];
  while (stack.length) {
    values.push(stack.pop());
  }

  let [val1, cost1] = values.pop();
  while (values.length) {
    const [op] = values.pop();
    const [val2, cost2] = values.pop();
    if (op === '&') {
      if (val1 === 1 && val2 === 1) {
        val1 = 1;
        cost1 = Math.min(cost1, cost2);
      } else if (val1 === 0 && val2 === 0) {
        val1 = 0;
        cost1 = Math.min(cost1 + 1, cost2 + 1);
      } else {
        val1 = 0;
        cost1 = Math.min(cost1 + cost2, 1);
      }
    } else {
      if (val1 === 1 && val2 === 1) {
        val1 = 1;
        cost1 = Math.min(cost1 + 1, cost2 + 1);
      } else if (val1 === 0 && val2 === 0) {
        val1 = 0;
        cost1 = Math.min(cost1, cost2);
      } else {
        val1 = 1;
        cost1 = Math.min(cost1 + cost2, 1);
      }
    }
  }

  return cost1;
};
