# [798. 得分最高的最小轮调 (Smallest Rotation with Highest Score)](https://leetcode.cn/problems/smallest-rotation-with-highest-score/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/smallest-rotation-with-highest-score/description/) · [LeetCode 英文题面](https://leetcode.com/problems/smallest-rotation-with-highest-score/description/) · [源码文件](./798%20Smallest%20Rotation%20with%20Highest%20Score.js)

## 题目描述

<p>给你一个数组&nbsp;<code>nums</code>，我们可以将它按一个非负整数 <code>k</code> 进行轮调，这样可以使数组变为&nbsp;<code>[nums[k], nums[k + 1], ... nums[nums.length - 1], nums[0], nums[1], ..., nums[k-1]]</code>&nbsp;的形式。此后，任何值小于或等于其索引的项都可以记作一分。</p>

<ul>
	<li>例如，数组为&nbsp;<code>nums = [2,4,1,3,0]</code>，我们按&nbsp;<code>k = 2</code>&nbsp;进行轮调后，它将变成&nbsp;<code>[1,3,0,2,4]</code>。这将记为 <code>3</code> 分，因为 <code>1 &gt; 0</code> [不计分]、<code>3 &gt; 1</code> [不计分]、<code>0 &lt;= 2</code> [计 1 分]、<code>2 &lt;= 3</code> [计 1 分]，<code>4 &lt;= 4</code> [计 1 分]。</li>
</ul>

<p>在所有可能的轮调中，返回我们所能得到的最高分数对应的轮调下标 <code>k</code> 。如果有多个答案，返回满足条件的最小的下标 <code>k</code> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [2,3,1,4,0]
<strong>输出：</strong>3
<strong>解释：</strong>
下面列出了每个 k 的得分：
k = 0,  nums = [2,3,1,4,0],    score 2
k = 1,  nums = [3,1,4,0,2],    score 3
k = 2,  nums = [1,4,0,2,3],    score 3
k = 3,  nums = [4,0,2,3,1],    score 4
k = 4,  nums = [0,2,3,1,4],    score 3
所以我们应当选择&nbsp;k = 3，得分最高。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,3,0,2,4]
<strong>输出：</strong>0
<strong>解释：</strong>
nums 无论怎么变化总是有 3 分。
所以我们将选择最小的 k，即 0。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= nums[i] &lt; nums.length</code></li>
</ul>

## 解题思路（中文）

### 方法一：差分数组

> **思考**
>
> 轮转 $k$ 后， $\textit{nums}[i]$ 移到 $(i-k)\bmod n$，当新下标 $\ge \textit{nums}[i]$ 时得一分。 $n\le 10^5$，对每个 $k$ 计分过慢。
>
> 每个 $\textit{nums}[i]$ 对一段连续的 $k$ 得分，这段是环上的区间。差分数组在左端 $+1$、右端 $-1$，前缀和即各 $k$ 的得分。
>
> 取得分最大且 $k$ 最小者。

对于每个数，都有一个固定的 k 生效区间。我们先利用差分，预处理每个数的 k 生效区间。有最多个数能覆盖到的 k 即是答案。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> After $k$ rotations, $\textit{nums}[i]$ sits at $(i-k)\bmod n$ and scores if that index is $\ge \textit{nums}[i]$. $n\le 10^5$.
>
> Each value scores on a circular interval of $k$. A difference array marks $+1$/$-1$ at the ends; the prefix is the score of each $k$.
>
> Pick the smallest $k$ with the maximum score.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["初始化长度为 n 的差分数组 diff"]
    A --> B["对每个下标 i 计算得分轮调起止 low 与 high"]
    B --> C["令 diff[low] + 1, diff[high] - 1"]
    C --> D{"low 大于 high (跨越数组末尾)?"}
    D -->|"是"| E["令 diff[0] + 1 补上前缀段贡献"]
    D -->|"否"| F["求 diff 前缀和还原每个 k 的总得分"]
    E --> F
    F --> Z(["返回最大得分对应的最小轮调下标 k"])
```

## 代码实现 / Implementation

> 源码：[798 Smallest Rotation with Highest Score.js](./798%20Smallest%20Rotation%20with%20Highest%20Score.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/smallest-rotation-with-highest-score/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var bestRotation = function(nums) {
  const n = nums.length;
  const changes = new Array(n).fill(0);

  for (let i = 0; i < n; i++) {
    const lowIndex = (i + 1) % n;
    const highIndex = (i - nums[i] + 1 + n) % n;

    changes[lowIndex]++;
    changes[highIndex]--;

    if (lowIndex > highIndex) {
      changes[0]++;
    }
  }

  let maxScore = 0;
  let maxIndex = 0;
  let currentScore = 0;

  for (let i = 0; i < n; i++) {
    currentScore += changes[i];
    if (currentScore > maxScore) {
      maxScore = currentScore;
      maxIndex = i;
    }
  }

  return maxIndex;
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- 题目来源：[力扣中文 #798](https://leetcode.cn/problems/smallest-rotation-with-highest-score/description/) · [LeetCode #798](https://leetcode.com/problems/smallest-rotation-with-highest-score/description/)。
