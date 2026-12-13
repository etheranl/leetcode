# [730. 统计不同回文子序列 (Count Different Palindromic Subsequences)](https://leetcode.cn/problems/count-different-palindromic-subsequences/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`字符串`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/count-different-palindromic-subsequences/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-different-palindromic-subsequences/description/) · [源码文件](./730%20Count%20Different%20Palindromic%20Subsequences.js)

## 题目描述

<p>给你一个字符串 <code>s</code> ，返回 <code>s</code>&nbsp;中不同的非空回文子序列个数 。由于答案可能很大，请返回对 <code>10<sup>9</sup> + 7</code> <strong>取余</strong> 的结果。</p>

<p>字符串的子序列可以经由字符串删除 0 个或多个字符获得。</p>

<p>如果一个序列与它反转后的序列一致，那么它是回文序列。</p>

<p>如果存在某个 <code>i</code> , 满足&nbsp;<code>a<sub>i</sub>&nbsp;!= b<sub>i</sub></code><sub>&nbsp;</sub>，则两个序列&nbsp;<code>a<sub>1</sub>, a<sub>2</sub>, ...</code>&nbsp;和&nbsp;<code>b<sub>1</sub>, b<sub>2</sub>, ...</code>&nbsp;不同。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = 'bccb'
<strong>输出：</strong>6
<strong>解释：</strong>6 个不同的非空回文子字符序列分别为：'b', 'c', 'bb', 'cc', 'bcb', 'bccb'。
注意：'bcb' 虽然出现两次但仅计数一次。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = 'abcdabcdabcdabcdabcdabcdabcdabcddcbadcbadcbadcbadcbadcbadcbadcba'
<strong>输出：</strong>104860361
<strong>解释：</strong>共有 3104860382 个不同的非空回文子序列，104860361 是对 10<sup>9</sup> + 7 取余后的值。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 1000</code></li>
	<li><code>s[i]</code>&nbsp;仅包含&nbsp;<code>'a'</code>,&nbsp;<code>'b'</code>,&nbsp;<code>'c'</code>&nbsp;或&nbsp;<code>'d'</code>&nbsp;</li>
</ul>

## 解题思路（中文）

### 方法一：区间 DP

> **思考**
>
> 统计不同的回文子序列个数，长度为 $1000$ 且只有四种字母。枚举所有子序列不可行；普通回文子序列 DP 会计重，因为同一字符串可由多段区间产生。
>
> 按两端字母分类可以去掉重复：以字符 $c$ 为两端的回文，由其内部四种字母的回文再包上一层 $c$ 得到。区间变短后子问题只依赖更短区间。
>
> 令 $dp[i][j][k]$ 为 $s[i..j]$ 中以字母 $k$ 两端的不同回文数。两端都是该字母则 $2+\sum dp[i+1][j-1]$，否则向不含该端的一侧收缩。答案为 $dp[0][n-1]$ 四项之和。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Count distinct palindromic subsequences; $n\le 1000$ and four letters. Listing subsequences is impossible, and a plain palindrome DP overcounts the same string from different spans.
>
> Classify by the end letter: palindromes wrapped in $c$ are one plus the four kinds inside, or just $c$ itself. Shorter intervals yield a standard interval DP.
>
> $dp[i][j][k]$ is the count in $s[i..j]$ that start and end with letter $k$. Both ends equal $c$ gives $2+\sum dp[i+1][j-1]$; otherwise shrink the side that is not $c$. Sum the four values on $[0,n-1]$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s"]) --> A["初始化单字符回文数 dp[i][i] = 1"]
    A --> B["按长度递增枚举子串区间 [i, j]"]
    B --> C{"s[i] 等于 s[j]?"}
    C -->|"否"| D["容斥转移 dp[i+1][j] + dp[i][j-1] - dp[i+1][j-1]"]
    C -->|"是"| E["找区间内同字母最外侧位置并按情况转移去重"]
    D --> F["每步对结果取模 10^9 + 7"]
    E --> F
    F --> Z(["返回 dp[0][n-1]"])
```

## 代码实现 / Implementation

> 源码：[730 Count Different Palindromic Subsequences.js](./730%20Count%20Different%20Palindromic%20Subsequences.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-different-palindromic-subsequences/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
var countPalindromicSubsequences = function(s) {
  const MOD = 1e9 + 7;
  const dp = new Array(s.length).fill().map(() => {
    return new Array(s.length).fill(0);
  });

  for (let i = 0; i < s.length; i++) {
    dp[i][i] = 1;
  }

  for (let len = 2; len <= s.length; len++) {
    for (let start = 0; start + len <= s.length; start++) {
      const end = start + len - 1;
      const charStart = s[start];
      const charEnd = s[end];

      if (charStart !== charEnd) {
        dp[start][end] = (dp[start + 1][end] + dp[start][end - 1] - dp[start + 1][end - 1]) % MOD;
      } else {
        let left = start + 1;
        let right = end - 1;

        while (left <= right && s[left] !== charStart) left++;
        while (left <= right && s[right] !== charStart) right--;

        if (left > right) {
          dp[start][end] = (2 * dp[start + 1][end - 1] + 2) % MOD;
        } else if (left === right) {
          dp[start][end] = (2 * dp[start + 1][end - 1] + 1) % MOD;
        } else {
          dp[start][end] = (2 * dp[start + 1][end - 1] - dp[left + 1][right - 1]) % MOD;
        }
      }

      if (dp[start][end] < 0) dp[start][end] += MOD;
    }
  }

  return dp[0][s.length - 1];
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- 题目来源：[力扣中文 #730](https://leetcode.cn/problems/count-different-palindromic-subsequences/description/) · [LeetCode #730](https://leetcode.com/problems/count-different-palindromic-subsequences/description/)。
