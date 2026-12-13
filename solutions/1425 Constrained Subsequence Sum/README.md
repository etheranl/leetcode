# [1425. 带限制的子序列和 (Constrained Subsequence Sum)](https://leetcode.cn/problems/constrained-subsequence-sum/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`队列`、`数组`、`动态规划`、`滑动窗口`、`单调队列`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/constrained-subsequence-sum/description/) · [LeetCode 英文题面](https://leetcode.com/problems/constrained-subsequence-sum/description/) · [源码文件](./1425%20Constrained%20Subsequence%20Sum.js)

## 题目描述

<p>给你一个整数数组&nbsp;<code>nums</code>&nbsp;和一个整数&nbsp;<code>k</code>&nbsp;，请你返回 <strong>非空</strong>&nbsp;子序列元素和的最大值，子序列需要满足：子序列中每两个 <strong>相邻</strong>&nbsp;的整数&nbsp;<code>nums[i]</code>&nbsp;和&nbsp;<code>nums[j]</code>&nbsp;，它们在原数组中的下标&nbsp;<code>i</code>&nbsp;和&nbsp;<code>j</code>&nbsp;满足&nbsp;<code>i &lt; j</code>&nbsp;且 <code>j - i &lt;= k</code> 。</p>

<p>数组的子序列定义为：将数组中的若干个数字删除（可以删除 0 个数字），剩下的数字按照原本的顺序排布。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>nums = [10,2,-10,5,20], k = 2
<strong>输出：</strong>37
<strong>解释：</strong>子序列为 [10, 2, 5, 20] 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>nums = [-1,-2,-3], k = 1
<strong>输出：</strong>-1
<strong>解释：</strong>子序列必须是非空的，所以我们选择最大的数字。
</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>nums = [10,-2,-10,-5,20], k = 2
<strong>输出：</strong>23
<strong>解释：</strong>子序列为 [10, -2, -5, 20] 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= k &lt;= nums.length &lt;= 10^5</code></li>
	<li><code>-10^4&nbsp;&lt;= nums[i] &lt;= 10^4</code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划 + 单调队列

> **思考**
>
> 子序列相邻下标差至多为 $k$，求最大和。 $n\le 10^5$，若对每个 $i$ 枚举 $[i-k,i-1]$ 的最优 $f$，则达到 $O(nk)$。
>
> $f[i]=\textit{nums}[i]+\max(0,\max_{i-k\le j<i}f[j])$，即长度为 $k$ 的窗口最大值。单调递减队列按 $f$ 维护下标，队首过期则弹出，转移成为摊还 $O(1)$。
>
> 元素可为负，因此允许「不接前缀」而单独从 $i$ 开始。答案取所有 $f[i]$ 的最大者。

我们定义 $f[i]$ 表示以 $\textit{nums}[i]$ 结尾的满足条件的子序列的最大和。初始时 $f[i] = 0$，答案为 $\max_{0 \leq i \lt n} f(i)$。

我们注意到题目需要我们维护滑动窗口的最大值，这就是一个典型的单调队列应用场景。我们可以使用单调队列来优化动态规划的转移。

我们维护一个从队首到队尾单调递减的单调队列 $q$，队列中存储的是下标 $i$，初始时，我们将一个哨兵 $0$ 加入队列中。

我们遍历 $i$ 从 $0$ 到 $n - 1$，对于每个 $i$，我们执行以下操作：

- 如果队首元素 $q[0]$ 满足 $i - q[0] > k$，说明队首元素已经不在滑动窗口内，我们需要从队首弹出队首元素；
- 然后，我们计算 $f[i] = \max(0, f[q[0]]) + \textit{nums}[i]$，表示我们将 $\textit{nums}[i]$ 加入滑动窗口后的最大子序列和；
- 接下来，我们更新答案 $\textit{ans} = \max(\textit{ans}, f[i])$；
- 最后，我们将 $i$ 加入队列尾部，并且保持队列的单调性，即如果 $f[q[\textit{back}]] \leq f[i]$，我们需要将队尾元素弹出，直到队列为空或者 $f[q[\textit{back}]] > f[i]$。

最终答案即为 $\textit{ans}$。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Dynamic Programming + Monotonic Queue

> **Thinking**
>
> Adjacent indices in the subsequence differ by at most $k$. $n\le 10^5$, so scanning $[i-k,i-1]$ for every $i$ is $O(nk)$.
>
> $f[i]=\textit{nums}[i]+\max(0,\max_{i-k\le j<i}f[j])$ is a sliding-window maximum on $f$. A decreasing deque of indices makes each transition amortized $O(1)$.
>
> Values may be negative, so we may start a new subsequence at $i$. The answer is the maximum $f[i]$.

We define $f[i]$ to represent the maximum sum of the subsequence ending at $\textit{nums}[i]$ that meets the conditions. Initially, $f[i] = 0$, and the answer is $\max_{0 \leq i \lt n} f(i)$.

We notice that the problem requires us to maintain the maximum value of a sliding window, which is a typical application scenario for a monotonic queue. We can use a monotonic queue to optimize the dynamic programming transition.

We maintain a monotonic queue $q$ that is decreasing from the front to the back, storing the indices $i$. Initially, we add a sentinel $0$ to the queue.

We traverse $i$ from $0$ to $n - 1$. For each $i$, we perform the following operations:

- If the front element $q[0]$ satisfies $i - q[0] > k$, it means the front element is no longer within the sliding window, and we need to remove the front element from the queue;
- Then, we calculate $f[i] = \max(0, f[q[0]]) + \textit{nums}[i]$, which means we add $\textit{nums}[i]$ to the sliding window to get the maximum subsequence sum;
- Next, we update the answer $\textit{ans} = \max(\textit{ans}, f[i])$;
- Finally, we add $i$ to the back of the queue and maintain the monotonicity of the queue. If $f[q[\textit{back}]] \leq f[i]$, we need to remove the back element until the queue is empty or $f[q[\textit{back}]] > f[i]$.

The final answer is $\textit{ans}$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数数组 nums 与步长限制 k"]) --> A["初始化单调递减双端队列 deque 与数组 f"]
    A --> B["依次枚举右端下标 i = 0 到 n - 1"]
    B --> C["弹出队首距离超过 k 的过期下标（队首 小于 i - k）"]
    C --> D["若队列非空，f[i] = nums[i] + max(0, f[队首])"]
    D --> E["弹出队尾 f 值 ≤ f[i] 的元素后将 i 入队尾"]
    E --> F["更新全局最大值 ans，继续下一元素"]
    F --> Z(["遍历完成后返回 ans"])
```

## 代码实现 / Implementation

> 源码：[1425 Constrained Subsequence Sum.js](./1425%20Constrained%20Subsequence%20Sum.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/constrained-subsequence-sum/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var constrainedSubsetSum = function(nums, k) {
  const maxSums = [...nums];
  const deque = [];
  let result = nums[0];

  for (let i = 0; i < nums.length; i++) {
    while (deque.length && deque[0] < i - k) {
      deque.shift();
    }

    if (deque.length) {
      maxSums[i] = Math.max(maxSums[i], maxSums[deque[0]] + nums[i]);
    }

    while (deque.length && maxSums[deque[deque.length - 1]] <= maxSums[i]) {
      deque.pop();
    }

    deque.push(i);
    result = Math.max(result, maxSums[i]);
  }

  return result;
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1425](https://leetcode.cn/problems/constrained-subsequence-sum/description/) · [LeetCode #1425](https://leetcode.com/problems/constrained-subsequence-sum/description/)。
