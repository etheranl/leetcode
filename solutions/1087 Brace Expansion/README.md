# [1087. 花括号展开 (Brace Expansion) 🔒](https://leetcode.cn/problems/brace-expansion/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`栈`、`广度优先搜索`、`字符串`、`回溯`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/brace-expansion/description/) · [LeetCode 英文题面](https://leetcode.com/problems/brace-expansion/description/) · [源码文件](./1087%20Brace%20Expansion.js)

## 题目描述

<p>给定一个表示单词列表的字符串&nbsp;<code>s</code>&nbsp;。单词中的每个字母都有一个或多个选项。</p>

<ul>
	<li>如果有一个选项，则字母按原样表示。</li>
	<li>如果有多个选项，则用大括号分隔选项。例如,<meta charset="UTF-8" />&nbsp;&nbsp;<code>"{a,b,c}"</code>&nbsp; 表示选项<meta charset="UTF-8" />&nbsp;&nbsp;<code>["a", "b", "c"]</code>&nbsp; 。</li>
</ul>

<p>例如，如果<meta charset="UTF-8" />&nbsp;&nbsp;<code>s = "a{b,c}"</code>&nbsp; ，第一个字符总是 <code>'a'</code> ，但第二个字符可以是 <code>'b'</code> 或 <code>'c'</code> 。原来的列表是<meta charset="UTF-8" />&nbsp;<code>["ab", "ac"]</code>&nbsp;。</p>

<p>请你 <strong>按字典顺序</strong> ，返回所有以这种方式形成的单词。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = "{a,b}c{d,e}f"
<strong>输出：</strong>["acdf","acef","bcdf","bcef"]
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = "abcd"
<strong>输出：</strong>["abcd"]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= S.length &lt;= 50</code></li>
	<li><meta charset="UTF-8" /><code>s</code>&nbsp;由括号 <code>'{}'</code>&nbsp;, <code>','</code> 和小写英文字母组成。</li>
	<li><meta charset="UTF-8" /><code>s</code>&nbsp;保证是一个有效的输入。</li>
	<li>没有嵌套的大括号。</li>
	<li>在一对连续的左括号和右括号内的所有字符都是不同的。</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 表达式由字母段与一层花括号选项拼接而成，无嵌套。展开是各段的笛卡尔积，段数与选项都不多，回溯枚举后排序即可。
>
> 递归 `convert` 按「花括号 / 普通前缀」切开，把每一段变成字符串列表。再 `dfs` 按段下标依次选一个字符拼进路径。
>
> 全部叶子写入答案后按字典序排序。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> The expression is a concatenation of letter runs and a single level of brace alternatives. The expansion is a Cartesian product; backtracking plus a sort is enough.
>
> `convert` splits on braces versus plain prefixes into lists of options. `dfs` picks one token from each list.
>
> Leaves are collected and sorted lexicographically.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s"]) --> A["解析花括号选项与普通字符为分组列表 groups"]
    A --> B["调用 dfs(idx, path) 按组递归拼接字符"]
    B --> C{"idx == groups 长度?"}
    C -->|"是"| D["将完整路径写入结果数组 res"]
    C -->|"否"| E["枚举当前组选项 ch，拼接后递归 idx + 1"]
    E --> B
    D --> F["对结果数组 res 按字典序升序排序"]
    F --> Z(["返回 res"])
```

## 代码实现 / Implementation

> 源码：[1087 Brace Expansion.js](./1087%20Brace%20Expansion.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/brace-expansion/description/
 */

/**
 * @param {string} s
 * @return {string[]}
 */
var expand = function(s) {
  const groups = [];
  let i = 0;

  while (i < s.length) {
    if (s[i] === '{') {
      const start = i + 1;
      while (s[i] !== '}') i++;
      const options = s.substring(start, i).split(',');
      groups.push(options);
      i++;
    } else {
      groups.push([s[i]]);
      i++;
    }
  }

  const result = [];

  backtrack(0, '');

  return result.sort();

  function backtrack(index, current) {
    if (index === groups.length) {
      result.push(current);
      return;
    }

    for (const option of groups[index]) {
      backtrack(index + 1, current + option);
    }
  }
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- 题目来源：[力扣中文 #1087](https://leetcode.cn/problems/brace-expansion/description/) · [LeetCode #1087](https://leetcode.com/problems/brace-expansion/description/)。
