/**
 * @desc see:https://leetcode.com/problems/expression-add-operators/description/
 */

/**
 * @param {string} num
 * @param {number} target
 * @return {string[]}
 */
var addOperators = function (num, target) {
  const result = [];
  const dfs = (index, expr, value, last) => {
    if (index === num.length) {
      if (value === target) result.push(expr);
      return;
    }
    for (let end = index + 1; end <= num.length; end++) {
      if (end > index + 1 && num[index] === '0') break;
      const str = num.slice(index, end), cur = Number(str);
      if (index === 0) dfs(end, str, cur, cur);
      else {
        dfs(end, expr + '+' + str, value + cur, cur);
        dfs(end, expr + '-' + str, value - cur, -cur);
        dfs(end, expr + '*' + str, value - last + last * cur, last * cur);
      }
    }
  };
  dfs(0, '', 0, 0);
  return result;
};
