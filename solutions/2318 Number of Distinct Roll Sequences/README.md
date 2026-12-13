# [2318. 不同骰子序列的数目 (Number of Distinct Roll Sequences)](https://leetcode.cn/problems/number-of-distinct-roll-sequences/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`记忆化`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-distinct-roll-sequences/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-distinct-roll-sequences/description/) · [源码文件](./2318%20Number%20of%20Distinct%20Roll%20Sequences.js)

## 题目描述

<p>给你一个整数&nbsp;<code>n</code>&nbsp;。你需要掷一个 6 面的骰子&nbsp;<code>n</code>&nbsp;次。请你在满足以下要求的前提下，求出 <strong>不同</strong>&nbsp;骰子序列的数目：</p>

<ol>
	<li>序列中任意 <strong>相邻</strong>&nbsp;数字的 <strong>最大公约数</strong>&nbsp;为 <code>1</code>&nbsp;。</li>
	<li>序列中 <strong>相等</strong>&nbsp;的值之间，至少有 <code>2</code>&nbsp;个其他值的数字。正式地，如果第&nbsp;<code>i</code>&nbsp;次掷骰子的值 <strong>等于</strong>&nbsp;第&nbsp;<code>j</code>&nbsp;次的值，那么&nbsp;<code>abs(i - j) &gt; 2</code>&nbsp;。</li>
</ol>

<p>请你返回不同序列的 <strong>总数目</strong>&nbsp;。由于答案可能很大，请你将答案对&nbsp;<code>10<sup>9</sup> + 7</code>&nbsp;<strong>取余</strong>&nbsp;后返回。</p>

<p>如果两个序列中至少有一个元素不同，那么它们被视为不同的序列。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>n = 4
<b>输出：</b>184
<b>解释：</b>一些可行的序列为 (1, 2, 3, 4) ，(6, 1, 2, 3) ，(1, 2, 3, 1) 等等。
一些不可行的序列为 (1, 2, 1, 3) ，(1, 2, 3, 6) 。
(1, 2, 1, 3) 是不可行的，因为第一个和第三个骰子值相等且 abs(1 - 3) = 2 （下标从 1 开始表示）。
(1, 2, 3, 6) i是不可行的，因为 3 和 6 的最大公约数是 3 。
总共有 184 个不同的可行序列，所以我们返回 184 。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>n = 2
<b>输出：</b>22
<b>解释：</b>一些可行的序列为 (1, 2) ，(2, 1) ，(3, 2) 。
一些不可行的序列为 (3, 6) ，(2, 4) ，因为最大公约数不为 1 。
总共有 22 个不同的可行序列，所以我们返回 22 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 10<sup>4</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 长度为 $n \le 10^4$ 的骰子序列，相邻两数须互素且不同，且不能与再前一个相同。直接递归会重复大量后缀。
>
> 合法性只依赖最近两个点数。令 $dp[k][i][j]$ 为长 $k$、末两位为 $i,j$ 的方案数，由满足 $\gcd$ 与互异约束的前一位转移。骰面只有 $6$ 种，三维表可以接受。

三维 DP。

设 $dp[k][i][j]$ 表示序列长度为 $k$，且序列的最后两个数字分别为 $i$, $j$ 的所有满足要求的不同序列的数量。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Sequences of length $n \le 10^4$ must have adjacent faces coprime and distinct, and must differ from the face two steps back. Plain recursion repeats suffixes.
>
> Legality depends only on the last two faces. Let $dp[k][i][j]$ be the number of length-$k$ sequences ending with $i,j$, transferred from a previous face that meets the gcd and distinctness rules. Six faces keep the table small.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入序列长度 n"]) --> A["初始化 dp[1][1..6][0] = 1"]
    A --> B["枚举长度 len 从 2 到 n, 末位 i 与前位 j"]
    B --> C{"i 与 j 互质且 i ≠ j?"}
    C -->|"是"| D["枚举前位 k, 若 k ≠ i 且 k 与 i 互质则累加 dp[len-1][j][k]"]
    D --> B
    C -->|"否"| B
    B -->|"递推完成"| Z(["求和 dp[n] 并对 1e9+7 取模返回"])
```

## 代码实现 / Implementation

> 源码：[2318 Number of Distinct Roll Sequences.js](./2318%20Number%20of%20Distinct%20Roll%20Sequences.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-distinct-roll-sequences/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
var distinctSequences = function(n) {
  const MOD = 1e9 + 7;
  const gcd = (a, b) => b === 0 ? a : gcd(b, a % b);

  const dp = new Array(n + 1)
    .fill()
    .map(() => new Array(7).fill().map(() => new Array(7).fill(0)));

  for (let i = 1; i <= 6; i++) {
    dp[1][i][0] = 1;
  }

  for (let len = 2; len <= n; len++) {
    for (let curr = 1; curr <= 6; curr++) {
      for (let prev = 0; prev <= 6; prev++) {
        for (let prevPrev = 0; prevPrev <= 6; prevPrev++) {
          if (dp[len - 1][prev][prevPrev] === 0) continue;
          if (curr === prev || curr === prevPrev) continue;
          if (prev !== 0 && gcd(curr, prev) !== 1) continue;
          dp[len][curr][prev] = (dp[len][curr][prev] + dp[len - 1][prev][prevPrev]) % MOD;
        }
      }
    }
  }

  let result = 0;
  for (let curr = 1; curr <= 6; curr++) {
    for (let prev = 0; prev <= 6; prev++) {
      result = (result + dp[n][curr][prev]) % MOD;
    }
  }

  return result;
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- 题目来源：[力扣中文 #2318](https://leetcode.cn/problems/number-of-distinct-roll-sequences/description/) · [LeetCode #2318](https://leetcode.com/problems/number-of-distinct-roll-sequences/description/)。
