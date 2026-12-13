# [1397. 找到所有好字符串 (Find All Good Strings)](https://leetcode.cn/problems/find-all-good-strings/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`字符串`、`动态规划`、`字符串匹配`
>
> [力扣中文题面](https://leetcode.cn/problems/find-all-good-strings/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-all-good-strings/description/) · [源码文件](./1397%20Find%20All%20Good%20Strings.js)

## 题目描述

<p>给你两个长度为 <code>n</code>&nbsp;的字符串&nbsp;<code>s1</code> 和&nbsp;<code>s2</code>&nbsp;，以及一个字符串&nbsp;<code>evil</code>&nbsp;。请你返回 <strong>好字符串&nbsp;</strong>的数目。</p>

<p><strong>好字符串</strong>&nbsp;的定义为：它的长度为&nbsp;<code>n</code>&nbsp;，字典序大于等于&nbsp;<code>s1</code>&nbsp;，字典序小于等于&nbsp;<code>s2</code>&nbsp;，且不包含&nbsp;<code>evil</code>&nbsp;为子字符串。</p>

<p>由于答案可能很大，请你返回答案对 <code>10<sup>9</sup> + 7</code> 取余的结果。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>n = 2, s1 = "aa", s2 = "da", evil = "b"
<strong>输出：</strong>51 
<strong>解释：</strong>总共有 25 个以 'a' 开头的好字符串："aa"，"ac"，"ad"，...，"az"。还有 25 个以 'c' 开头的好字符串："ca"，"cc"，"cd"，...，"cz"。最后，还有一个以 'd' 开头的好字符串："da"。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>n = 8, s1 = "leetcode", s2 = "leetgoes", evil = "leet"
<strong>输出：</strong>0 
<strong>解释：</strong>所有字典序大于等于 s1 且小于等于 s2 的字符串都以 evil 字符串 "leet" 开头。所以没有好字符串。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>n = 2, s1 = "gx", s2 = "gz", evil = "x"
<strong>输出：</strong>2
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>s1.length == n</code></li>
	<li><code>s2.length == n</code></li>
	<li><code>s1 &lt;= s2</code></li>
	<li><code>1 &lt;= n &lt;= 500</code></li>
	<li><code>1 &lt;= evil.length &lt;= 50</code></li>
	<li>所有字符串都只包含小写英文字母。</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 统计长度 $n$、字典序落在 $[s_1,s_2]$、且不含 $\textit{evil}$ 的串的个数。 $n \le 500$，枚举全部串不可行。这是带上界的数位 DP：按位填写，同时用 KMP 自动机记录当前已匹配 $\textit{evil}$ 的前缀长度，一旦到达 $|\textit{evil}|$ 则非法。对 $s_2$ 与 $s_1-1$ 各做一次记忆化，相减取模。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Count length-$n$ strings in $[s_1,s_2]$ that avoid $\textit{evil}$ as a substring. $n \le 500$ forbids listing them. Digit DP fills the string from the left, while a KMP automaton tracks how much of $\textit{evil}$ is already matched; reaching $|\textit{evil}|$ is forbidden. Evaluate the bound $s_2$ and $s_1-1$ with memoization and subtract modulo the prime.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 n、上下界 s1, s2 与屏蔽串 evil"]) --> A["构建 evil 的 KMP 前缀数组 lps"]
    A --> B["数位 DP 记忆化状态 (pos, matchLen, isLimit)"]
    B --> C["逐位填字符并通过 KMP 自动机更新 matchLen"]
    C --> D{"matchLen 达到 evil 长度?"}
    D -->|"是"| E["剪枝返回 0（包含 evil）"]
    D -->|"否"| F["递归累加方案数直到 pos 等于 n"]
    F --> Z(["用 f(s2) - f(s1-1) 并修正 s1 合法性得结果"])
```

## 代码实现 / Implementation

> 源码：[1397 Find All Good Strings.js](./1397%20Find%20All%20Good%20Strings.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-all-good-strings/description/
 */

/**
 * @param {number} n
 * @param {string} s1
 * @param {string} s2
 * @param {string} evil
 * @return {number}
 */
var findGoodStrings = function(n, s1, s2, evil) {
  const MOD = 1e9 + 7;
  const memo = new Map();
  const evilLPS = computeLPS(evil);

  function computeLPS(pattern) {
    const lps = new Array(pattern.length).fill(0);
    let length = 0;
    let i = 1;
    while (i < pattern.length) {
      if (pattern[i] === pattern[length]) {
        length++;
        lps[i] = length;
        i++;
      } else {
        if (length !== 0) {
          length = lps[length - 1];
        } else {
          lps[i] = 0;
          i++;
        }
      }
    }
    return lps;
  }

  function countValid(pos, evilMatched, bound1, bound2, str1, str2, evilStr, lps) {
    if (evilMatched === evilStr.length) return 0;
    if (pos === n) return 1;

    const key = `${pos}:${evilMatched}:${bound1}:${bound2}`;
    if (memo.has(key)) return memo.get(key);

    let result = 0;
    const start = bound1 ? str1[pos] : 'a';
    const end = bound2 ? str2[pos] : 'z';

    for (let c = start; c <= end; c = String.fromCharCode(c.charCodeAt(0) + 1)) {
      let newEvilMatched = evilMatched;
      while (newEvilMatched > 0 && c !== evilStr[newEvilMatched]) {
        newEvilMatched = lps[newEvilMatched - 1];
      }
      if (c === evilStr[newEvilMatched]) {
        newEvilMatched++;
      }

      const newBound1 = bound1 && c === str1[pos];
      const newBound2 = bound2 && c === str2[pos];

      result = (result + countValid(
        pos + 1, newEvilMatched, newBound1, newBound2, str1, str2, evilStr, lps
      )) % MOD;
    }

    memo.set(key, result);
    return result;
  }

  return countValid(0, 0, true, true, s1, s2, evil, evilLPS);
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- 题目来源：[力扣中文 #1397](https://leetcode.cn/problems/find-all-good-strings/description/) · [LeetCode #1397](https://leetcode.com/problems/find-all-good-strings/description/)。
