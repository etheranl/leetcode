# [241. 为运算表达式设计优先级 (Different Ways to Add Parentheses)](https://leetcode.cn/problems/different-ways-to-add-parentheses/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`递归`、`记忆化`、`数学`、`字符串`、`动态规划`、`括号序列`
>
> [力扣中文题面](https://leetcode.cn/problems/different-ways-to-add-parentheses/description/) · [LeetCode 英文题面](https://leetcode.com/problems/different-ways-to-add-parentheses/description/) · [源码文件](./241%20Different%20Ways%20to%20Add%20Parentheses.js)

## 题目描述

<p>给你一个由数字和运算符组成的字符串&nbsp;<code>expression</code> ，按不同优先级组合数字和运算符，计算并返回所有可能组合的结果。你可以 <strong>按任意顺序</strong> 返回答案。</p>

<p>生成的测试用例满足其对应输出值符合 32 位整数范围，不同结果的数量不超过 <code>10<sup>4</sup></code> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>expression = "2-1-1"
<strong>输出：</strong>[0,2]
<strong>解释：</strong>
((2-1)-1) = 0 
(2-(1-1)) = 2
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>expression = "2*3-4*5"
<strong>输出：</strong>[-34,-14,-10,-10,10]
<strong>解释：</strong>
(2*(3-(4*5))) = -34 
((2*3)-(4*5)) = -14 
((2*(3-4))*5) = -10 
(2*((3-4)*5)) = -10 
(((2*3)-4)*5) = 10
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= expression.length &lt;= 20</code></li>
	<li><code>expression</code> 由数字和算符 <code>'+'</code>、<code>'-'</code> 和 <code>'*'</code> 组成。</li>
	<li>输入表达式中的所有整数值在范围 <code>[0, 99]</code>&nbsp;</li>
	<li>输入表达式中的所有整数都没有前导&nbsp;<code>'-'</code>&nbsp;或&nbsp;<code>'+'</code> 表示符号。</li>
</ul>

## 解题思路（中文）

### 方法一：记忆化搜索

> **思考**
>
> 不同加括号方式对应以某个运算符为根的划分，枚举划分后左右各自求值再组合。子表达式会被重复计算。
>
> 对每个运算符切开，递归求左右所有可能值并按该运算符合并，用记忆化缓存同一子串的结果。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Each parenthesization splits at some operator. Evaluating every split naively recomputes the same subexpressions.
>
> We cut at each operator, recurse for all left and right values, combine them, and memoize each substring.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入算术表达式 expr"]) --> A{"记忆化缓存已存在 expr ?"}
    A -->|"是"| B(["直接返回缓存结果列表"])
    A -->|"否"| C["遍历字符, 遇到运算符 op 时切分左右子串"]
    C --> D["递归求左串结果集 L 与右串结果集 R"]
    D --> E["按 op 对 L 与 R 两两组合计算并收集"]
    E --> F{"表达式中不含任何运算符?"}
    F -->|"是"| G["将纯数字解析为单元素列表"]
    F -->|"否"| H["写入缓存并返回结果列表"]
    G --> H
```

## 代码实现 / Implementation

> 源码：[241 Different Ways to Add Parentheses.js](./241%20Different%20Ways%20to%20Add%20Parentheses.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/different-ways-to-add-parentheses/description/
 */

/**
 * @param {string} expression
 * @return {number[]}
 */
var diffWaysToCompute = function (expression) {
  const memo = new Map();
  const compute = (expr) => {
    if (memo.has(expr)) return memo.get(expr);
    const results = [];
    for (let i = 0; i < expr.length; i++) {
      const op = expr[i];
      if (op !== '+' && op !== '-' && op !== '*') continue;
      for (const a of compute(expr.slice(0, i))) {
        for (const b of compute(expr.slice(i + 1))) results.push(op === '+' ? a + b : op === '-' ? a - b : a * b);
      }
    }
    if (!results.length) results.push(Number(expr));
    memo.set(expr, results);
    return results;
  };
  return compute(expression);
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #241](https://leetcode.cn/problems/different-ways-to-add-parentheses/description/) · [LeetCode #241](https://leetcode.com/problems/different-ways-to-add-parentheses/description/)。
