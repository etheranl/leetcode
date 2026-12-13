# [338. 比特位计数 (Counting Bits)](https://leetcode.cn/problems/counting-bits/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`位运算`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/counting-bits/description/) · [LeetCode 英文题面](https://leetcode.com/problems/counting-bits/description/) · [源码文件](./338%20Counting%20Bits.js)

## 题目描述

<p>给你一个整数 <code>n</code> ，对于&nbsp;<code>0 &lt;= i &lt;= n</code> 中的每个 <code>i</code> ，计算其二进制表示中 <strong><code>1</code> 的个数</strong> ，返回一个长度为 <code>n + 1</code> 的数组 <code>ans</code> 作为答案。</p>

<p>不要使用内置函数来解决（例如，C++ 中的 <code>__builtin_popcount</code>）。</p>

<p>&nbsp;</p>

<div class="original__bRMd">
<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>n = 2
<strong>输出：</strong>[0,1,1]
<strong>解释：</strong>
0 --&gt; 0
1 --&gt; 1
2 --&gt; 10
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>n = 5
<strong>输出：</strong>[0,1,1,2,1,2]
<strong>解释：</strong>
0 --&gt; 0
1 --&gt; 1
2 --&gt; 10
3 --&gt; 11
4 --&gt; 100
5 --&gt; 101
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>0 &lt;= n &lt;= 10<sup>5</sup></code></li>
</ul>

<p>&nbsp;</p>

<p><strong>进阶：</strong></p>

<ul>
	<li>很容易就能实现时间复杂度为 <code>O(n log n)</code> 的解决方案，你可以在线性时间复杂度 <code>O(n)</code> 内用一趟扫描解决此问题吗？</li>
</ul>
</div>

## 解题思路（中文）

### 方法一：位运算

> **思考**
>
> 求 $0\ldots n$ 每个数的二进制 $1$ 的个数。对每个 $i$ 单独数位需 $O(\log i)$。 $n$ 最大 $10^5$，线性带对数可过，但可再快。
>
> 直接对每个 $i$ 调用 `bit_count`（或反复 $\textit{lowbit}$）即可得到答案数组。

我们直接枚举 $0 \leq i \leq n$ 中的每个数，对于每个数 $i$，我们用库函数或者 $\textit{lowbit}$ 运算得到 $i$ 中二进制位 $1$ 的个数。

时间复杂度 $O(n \log n)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Count set bits of every integer in $0\ldots n$. Per-number bit scans cost $O(\log i)$. $n\le 10^5$ still allows that, but we can do better later.
>
> Call `bit_count` (or repeated `lowbit`) on each $i$ to fill the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入非负整数 n"]) --> A["初始化数组 bits[0] = 0"]
    A --> B["循环遍历 i = 1..n"]
    B --> C["状态转移 bits[i] = bits[i 右移 1 位] + (i & 1)"]
    C --> B
    B -->|"遍历结束"| Z(["返回结果数组 bits"])
```

## 代码实现 / Implementation

> 源码：[338 Counting Bits.js](./338%20Counting%20Bits.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/counting-bits/description/
 */

/**
 * @param {number} n
 * @return {number[]}
 */
var countBits = function (n) {
  const bits = new Array(n + 1).fill(0);
  for (let i = 1; i <= n; i++) bits[i] = bits[i >> 1] + (i & 1);
  return bits;
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #338](https://leetcode.cn/problems/counting-bits/description/) · [LeetCode #338](https://leetcode.com/problems/counting-bits/description/)。
