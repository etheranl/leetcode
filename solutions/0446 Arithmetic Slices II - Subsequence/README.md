# [446. 等差数列划分 II - 子序列 (Arithmetic Slices II - Subsequence)](https://leetcode.cn/problems/arithmetic-slices-ii-subsequence/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/arithmetic-slices-ii-subsequence/description/) · [LeetCode 英文题面](https://leetcode.com/problems/arithmetic-slices-ii-subsequence/description/) · [源码文件](./446%20Arithmetic%20Slices%20II%20-%20Subsequence.js)

## 题目描述

<p>给你一个整数数组 <code>nums</code> ，返回 <code>nums</code> 中所有 <strong>等差子序列</strong> 的数目。</p>

<p>如果一个序列中 <strong>至少有三个元素</strong> ，并且任意两个相邻元素之差相同，则称该序列为等差序列。</p>

<ul>
	<li>例如，<code>[1, 3, 5, 7, 9]</code>、<code>[7, 7, 7, 7]</code> 和 <code>[3, -1, -5, -9]</code> 都是等差序列。</li>
	<li>再例如，<code>[1, 1, 2, 5, 7]</code> 不是等差序列。</li>
</ul>

<p>数组中的子序列是从数组中删除一些元素（也可能不删除）得到的一个序列。</p>

<ul>
	<li>例如，<code>[2,5,10]</code> 是 <code>[1,2,1,<em><strong>2</strong></em>,4,1,<strong><em>5</em></strong>,<em><strong>10</strong></em>]</code> 的一个子序列。</li>
</ul>

<p>题目数据保证答案是一个 <strong>32-bit</strong> 整数。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [2,4,6,8,10]
<strong>输出：</strong>7
<strong>解释：</strong>所有的等差子序列为：
[2,4,6]
[4,6,8]
[6,8,10]
[2,4,6,8]
[4,6,8,10]
[2,4,6,8,10]
[2,6,10]
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [7,7,7,7,7]
<strong>输出：</strong>16
<strong>解释：</strong>数组中的任意子序列都是等差子序列。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1&nbsp; &lt;= nums.length &lt;= 1000</code></li>
	<li><code>-2<sup>31</sup> &lt;= nums[i] &lt;= 2<sup>31</sup> - 1</code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划 + 哈希表

> **思考**
>
> 子序列不必连续，公差范围大，枚举长度至少为 $3$ 的子序列不可行。 $n\le 1000$，可以接受 $O(n^2)$。
>
> 令 $f[i][d]$ 为以 $i$ 结尾、公差 $d$ 的弱等差子序列（至少两个元素）个数。枚举 $j<i$， $d=\textit{nums}[i]-\textit{nums}[j]$，已有的 $f[j][d]$ 条再接上 $\textit{nums}[i]$ 就成为长度至少为 $3$ 的答案，同时 $f[i][d]$ 加上 $f[j][d]+1$（含新的数对）。
>
> 公差用哈希表而不开数组。先把 $f[j][d]$ 计入答案，再更新 $f[i][d]$，弱序列与真切片在同一次枚举中完成。

我们定义 $f[i][d]$ 表示以 $\textit{nums}[i]$ 为结尾，公差为 $d$ 的弱等差子序列（最少有两个元素）的个数。由于 $d$ 的范围很大，所以我们使用哈希表来统计。

接下来，我们枚举 $\textit{nums}$ 中的所有元素对 $(\textit{nums}[i], \textit{nums}[j])$，其中 $j \lt i$。我们将其作为等差数列的最后两个元素，由此即可得到公差 $d = \textit{nums}[i] - \textit{nums}[j]$。由于公差相同，我们可以将 $\textit{nums}[i]$ 加到以 $\textit{nums}[j]$ 为结尾的弱等差子序列的末尾，此时以 $\textit{nums}[i]$ 为结尾的等差子序列的数量为 $f[j][d]$，我们将其加入答案。然后，我们再将 $\textit{nums}[i]$ 加到以 $\textit{nums}[j]$ 为结尾的弱等差子序列的末尾，这对应着状态转移 $f[i][d] += f[j][d]$。同时， $(\textit{nums}[i], \textit{nums}[j])$ 这一对元素也可以当作一个弱等差子序列，因此有状态转移 $f[i][d] += f[j][d] + 1$。

枚举结束，返回答案即可。

时间复杂度 $O(n^2)$，空间复杂度 $O(n^2)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Subsequences need not be contiguous and the difference can be huge, so listing every length-$\ge 3$ subsequence is impossible. $n\le 1000$ allows $O(n^2)$.
>
> Let $f[i][d]$ be the number of weak arithmetic subsequences (at least two terms) ending at $i$ with difference $d$. For $j<i$ and $d=\textit{nums}[i]-\textit{nums}[j]$, the $f[j][d]$ sequences become real slices once $\textit{nums}[i]$ is appended, and $f[i][d]$ grows by $f[j][d]+1$ (including the new pair).
>
> Differences live in hash maps. Add $f[j][d]$ to the answer before updating $f[i][d]$, so weak sequences and true slices are handled in one double loop.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数数组 nums"]) --> A["为每个下标创建公差计数哈希表 dp[i]"]
    A --> B["外层枚举结尾 i 内层枚举前驱 j 小于 i"]
    B --> C["计算公差 diff = nums[i] - nums[j]"]
    C --> D["查表 prev = dp[j][diff] 并累加至答案 total"]
    D --> E["更新 dp[i][diff] += prev + 1"]
    E --> B
    B -->|"枚举结束"| Z(["返回等差子序列总数 total"])
```

## 代码实现 / Implementation

> 源码：[446 Arithmetic Slices II - Subsequence.js](./446%20Arithmetic%20Slices%20II%20-%20Subsequence.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/arithmetic-slices-ii-subsequence/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var numberOfArithmeticSlices = function (nums) {
  const n = nums.length, dp = Array.from({ length: n }, () => new Map());
  let total = 0;
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < i; j++) {
      const diff = nums[i] - nums[j], prev = dp[j].get(diff) || 0;
      total += prev;
      dp[i].set(diff, (dp[i].get(diff) || 0) + prev + 1);
    }
  }
  return total;
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #446](https://leetcode.cn/problems/arithmetic-slices-ii-subsequence/description/) · [LeetCode #446](https://leetcode.com/problems/arithmetic-slices-ii-subsequence/description/)。
