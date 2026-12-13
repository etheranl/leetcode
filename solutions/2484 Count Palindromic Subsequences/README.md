# [2484. 统计回文子序列数目 (Count Palindromic Subsequences)](https://leetcode.cn/problems/count-palindromic-subsequences/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`字符串`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/count-palindromic-subsequences/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-palindromic-subsequences/description/) · [源码文件](./2484%20Count%20Palindromic%20Subsequences.js)

## 题目描述

<p>给你数字字符串&nbsp;<code>s</code>&nbsp;，请你返回&nbsp;<code>s</code>&nbsp;中长度为&nbsp;<code>5</code>&nbsp;的 <b>回文子序列</b>&nbsp;数目。由于答案可能很大，请你将答案对&nbsp;<code>10<sup>9</sup> + 7</code>&nbsp;<strong>取余</strong>&nbsp;后返回。</p>

<p><strong>提示：</strong></p>

<ul>
	<li>如果一个字符串从前往后和从后往前读相同，那么它是 <strong>回文字符串</strong>&nbsp;。</li>
	<li>子序列是一个字符串中删除若干个字符后，不改变字符顺序，剩余字符构成的字符串。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>s = "103301"
<b>输出：</b>2
<b>解释：</b>
总共有 6 长度为 5 的子序列："10330" ，"10331" ，"10301" ，"10301" ，"13301" ，"03301" 。
它们中有两个（都是 "10301"）是回文的。
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>s = "0000000"
<b>输出：</b>21
<b>解释：</b>所有 21 个长度为 5 的子序列都是 "00000" ，都是回文的。
</pre>

<p><strong>示例 3：</strong></p>

<pre><b>输入：</b>s = "9999900000"
<b>输出：</b>2
<b>解释：</b>仅有的两个回文子序列是 "99999" 和 "00000" 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 10<sup>4</sup></code></li>
	<li><code>s</code>&nbsp;只包含数字字符。</li>
</ul>

## 解题思路（中文）

### 方法一：枚举 + 计数

> **思考**
>
> 长度为 $5$ 的回文子序列形如 $\textit{abxba}$。 $n \le 10^4$、字符为数字，枚举中心 $i$ 与两端数字对 $(j,k)$，左侧 $jk$ 出现次数乘右侧 $jk$ 出现次数。
>
> 预处理前缀 $\textit{pre}[i][j][k]$ 与后缀 $\textit{suf}$：扫到数字 $v$ 时，对每个已出现的 $j$ 累加二元组 $(j,v)$。中心两侧相乘后取模。

时间复杂度 $O(100n)$，空间复杂度 $O(100n)$。其中 $n$ 为字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Enumeration + Counting

> **Thinking**
>
> A length-$5$ palindromic subsequence is $\textit{abxba}$. With $n\le 10^4$ and digits, fix the center $i$ and a pair $(j,k)$; multiply how often $jk$ appears on the left by how often it appears on the right.
>
> Prefix $\textit{pre}[i][j][k]$ and suffix $\textit{suf}$ count those pairs: on seeing $v$, add $(j,v)$ for every earlier $j$. Sum products modulo $10^9+7$.

The time complexity is $O(100n)$, and the space complexity is $O(100n)$, where $n$ is the length of the string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数字字符串 s"]) --> A["预处理每个位置左侧两位数字对频次 prefixPairs"]
    A --> B["预处理每个位置右侧两位数字对频次 suffixPairs"]
    B --> C["枚举回文中心下标 i 与对称数字对 00..99"]
    C --> D["将左侧计数与右侧反序计数相乘并累加"]
    D -->|"结果对 10^9 + 7 取模"| Z(["返回长度为 5 的回文子序列总数"])
```

## 代码实现 / Implementation

> 源码：[2484 Count Palindromic Subsequences.js](./2484%20Count%20Palindromic%20Subsequences.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-palindromic-subsequences/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
var countPalindromes = function(s) {
  const MOD = 1e9 + 7;
  const n = s.length;

  const prefixPairs = new Array(n).fill(0).map(() => new Array(100).fill(0));
  const suffixPairs = new Array(n).fill(0).map(() => new Array(100).fill(0));

  for (let i = 1; i < n; i++) {
    for (let pair = 0; pair < 100; pair++) {
      prefixPairs[i][pair] = prefixPairs[i - 1][pair];
    }
    for (let j = 0; j < i; j++) {
      const pair = parseInt(s[j]) * 10 + parseInt(s[i]);
      prefixPairs[i][pair]++;
    }
  }

  for (let i = n - 2; i >= 0; i--) {
    for (let pair = 0; pair < 100; pair++) {
      suffixPairs[i][pair] = suffixPairs[i + 1][pair];
    }
    for (let j = i + 1; j < n; j++) {
      const pair = parseInt(s[i]) * 10 + parseInt(s[j]);
      suffixPairs[i][pair]++;
    }
  }

  let result = 0;
  for (let i = 2; i < n - 2; i++) {
    for (let first = 0; first < 10; first++) {
      for (let second = 0; second < 10; second++) {
        const leftPair = first * 10 + second;
        const rightPair = second * 10 + first;
        result = (result + (prefixPairs[i - 1][leftPair]
          * suffixPairs[i + 1][rightPair]) % MOD) % MOD;
      }
    }
  }

  return result;
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- 题目来源：[力扣中文 #2484](https://leetcode.cn/problems/count-palindromic-subsequences/description/) · [LeetCode #2484](https://leetcode.com/problems/count-palindromic-subsequences/description/)。
