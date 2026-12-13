# [282. 给表达式添加运算符 (Expression Add Operators)](https://leetcode.cn/problems/expression-add-operators/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数学`、`字符串`、`回溯`
>
> [力扣中文题面](https://leetcode.cn/problems/expression-add-operators/description/) · [LeetCode 英文题面](https://leetcode.com/problems/expression-add-operators/description/) · [源码文件](./282%20Expression%20Add%20Operators.js)

## 题目描述

<p>给定一个仅包含数字&nbsp;<code>0-9</code>&nbsp;的字符串 <code>num</code> 和一个目标值整数 <code>target</code> ，在 <code>num</code> 的数字之间添加 <strong>二元 </strong>运算符（不是一元）<code>+</code>、<code>-</code>&nbsp;或&nbsp;<code>*</code>&nbsp;，返回 <strong>所有</strong> 能够得到 <code>target</code>&nbsp;的表达式。</p>

<p>注意，返回表达式中的操作数 <strong>不应该</strong> 包含前导零。</p>

<p><strong>注意</strong>，一个数字可以包含多个数位。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入:</strong> <code>num = </code>"123", target = 6
<strong>输出: </strong>["1+2+3", "1*2*3"] 
<strong>解释: </strong>“1*2*3” 和 “1+2+3” 的值都是6。
</pre>

<p><strong>示例&nbsp;2:</strong></p>

<pre>
<strong>输入:</strong> <code>num = </code>"232", target = 8
<strong>输出: </strong>["2*3+2", "2+3*2"]
<strong>解释:</strong> “2*3+2” 和 “2+3*2” 的值都是8。
</pre>

<p><strong>示例 3:</strong></p>

<pre>
<strong>输入:</strong> <code>num = </code>"3456237490", target = 9191
<strong>输出: </strong>[]
<strong>解释: </strong>表达式 “3456237490” 无法得到 9191 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= num.length &lt;= 10</code></li>
	<li><code>num</code> 仅含数字</li>
	<li><code>-2<sup>31</sup> &lt;= target &lt;= 2<sup>31</sup> - 1</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 在数字间插入 $+,-,*$ 或拼接多位，需枚举切分且乘法优先于加减。拼接时禁止前导零。
>
> DFS 记录上一操作数 $\textit{prev}$ 与当前值 $\textit{curr}$：加减直接改 $\textit{curr}$，乘法则用 $\textit{curr}-\textit{prev}+\textit{prev}\times\textit{next}$ 回退上一加法再改乘。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> We insert $+$, $-$, $*$ or concatenate digits. Multiplication binds tighter than addition, and concatenated numbers may not have leading zeros.
>
> DFS keeps the last operand $\textit{prev}$ and the value $\textit{curr}$. Plus and minus update $\textit{curr}$ directly; multiply rewinds the last term via $\textit{curr}-\textit{prev}+\textit{prev}\times\textit{next}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 num 与 target"]) --> A["从 idx=0 开始 DFS(idx, expr, curr, prev)"]
    A --> B{"idx 等于 num.length?"}
    B -->|"是"| C{"curr 等于 target?"}
    C -->|"是"| D["收集表达式 expr"]
    C -->|"否"| Z(["返回"])
    B -->|"否"| E["枚举切分数字 next (跳过多位数前导零)"]
    E --> F["分支 +next / -next / 乘法回退 curr-prev+prev×next"]
    F --> A
```

## 代码实现 / Implementation

> 源码：[282 Expression Add Operators.js](./282%20Expression%20Add%20Operators.js)

```javascript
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
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #282](https://leetcode.cn/problems/expression-add-operators/description/) · [LeetCode #282](https://leetcode.com/problems/expression-add-operators/description/)。
