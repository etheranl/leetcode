# [267. 回文排列 II (Palindrome Permutation II) 🔒](https://leetcode.cn/problems/palindrome-permutation-ii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`哈希表`、`字符串`、`回溯`
>
> [力扣中文题面](https://leetcode.cn/problems/palindrome-permutation-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/palindrome-permutation-ii/description/) · [源码文件](./267%20Palindrome%20Permutation%20II.js)

## 题目描述

<p>给定一个字符串 <code>s</code>&nbsp;，返回 <em>其重新排列组合后可能构成的所有回文字符串，并去除重复的组合</em>&nbsp;。</p>

<p>你可以按 <strong>任意顺序</strong> 返回答案。如果&nbsp;<code>s</code>&nbsp;不能形成任何回文排列时，则返回一个空列表。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入: </strong>s = <code>"aabb"</code>
<strong>输出: </strong><code>["abba", "baab"]</code></pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入: </strong>s = <code>"abc"</code>
<strong>输出: </strong><code>[]</code>
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<p><meta charset="UTF-8" /></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 16</code></li>
	<li><code>s</code>&nbsp;仅由小写英文字母组成</li>
</ul>

## 解题思路（中文）

### 方法一：回溯

> **思考**
>
> 先判定能否构成回文：奇数次字符超过一个则无解。留下至多一个中心字符，其余按成对字母向外扩展。
>
> 回溯 $\textit{dfs}(t)$：选一个仍剩至少两个的字符，左右各放一个，直到长度等于原串。

回文排列需要满足至多有一个字符出现奇数次数。若不满足条件，答案提前返回。

找到出现奇数次的字符，作为中间字符（可以为空），分别向两边扩展，构造回文串。若串的长度与原串长度相等，将该串添加到答案中。

时间复杂度 $O(n \frac{n}{2}!)$。其中 $n$ 为字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> First check that at most one character has an odd count. Keep that character (if any) as the center and grow pairs outward.
>
> $\textit{dfs}(t)$ picks a letter that still has two copies, wraps it around $t$, and stops when the length matches $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s"]) --> A["统计各字符频次与奇数次字符种类数 oddCnt"]
    A --> B{"oddCnt 大于 1 ?"}
    B -->|"是"| C(["无法组成回文, 返回空列表"])
    B -->|"否"| D["取奇字符作中心串 (或空串), 成对字符计数减半"]
    D --> E["回溯每次选一对可用字符向当前串左右两端扩展"]
    E --> F{"构造串长度等于 s.length ?"}
    F -->|"是"| G["收入结果集并回溯尝试其他字符"]
    F -->|"否"| E
    G --> Z(["返回所有不重复回文排列"])
```

## 代码实现 / Implementation

> 源码：[267 Palindrome Permutation II.js](./267%20Palindrome%20Permutation%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/palindrome-permutation-ii/description/
 */

/**
 * @param {string} s
 * @return {string[]}
 */
var generatePalindromes = function(s) {
  const map = new Map();
  for (const char of s) {
    map.set(char, (map.get(char) || 0) + 1);
  }

  let oddChar = '';
  const half = [];
  let oddCount = 0;

  for (const [char, count] of map) {
    if (count % 2) {
      oddCount++;
      oddChar = char;
    }
    for (let i = 0; i < Math.floor(count / 2); i++) {
      half.push(char);
    }
  }

  if (oddCount > 1) return [];

  const result = new Set();

  half.sort();
  permute(half, [], new Array(half.length).fill(false));
  return Array.from(result);

  function permute(chars, current, used) {
    if (current.length === chars.length) {
      const palindrome = current.join('') + oddChar + current.reverse().join('');
      result.add(palindrome);
      current.reverse();
      return;
    }

    for (let i = 0; i < chars.length; i++) {
      if (!used[i] && (i === 0 || chars[i] !== chars[i - 1] || used[i - 1])) {
        used[i] = true;
        current.push(chars[i]);
        permute(chars, current, used);
        current.pop();
        used[i] = false;
      }
    }
  }
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #267](https://leetcode.cn/problems/palindrome-permutation-ii/description/) · [LeetCode #267](https://leetcode.com/problems/palindrome-permutation-ii/description/)。
