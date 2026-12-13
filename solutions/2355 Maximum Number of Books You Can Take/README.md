# [2355. 你能拿走的最大图书数量 (Maximum Number of Books You Can Take) 🔒](https://leetcode.cn/problems/maximum-number-of-books-you-can-take/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`栈`、`数组`、`动态规划`、`单调栈`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-number-of-books-you-can-take/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-number-of-books-you-can-take/description/) · [源码文件](./2355%20Maximum%20Number%20of%20Books%20You%20Can%20Take.js)

## 题目描述

<p>给定一个长度为 <code>n</code> 的<b>&nbsp;下标从 0 开始&nbsp;</b>的整数数组 <code>books</code>，其中 <code>books[i]</code> 表示书架的第 <code>i</code> 个书架上的书的数量。</p>

<p>你要从书架&nbsp;<code>l</code> 到 <code>r</code> 的一个&nbsp;<strong>连续&nbsp;</strong>的部分中取书，其中 <code>0 &lt;= l &lt;= r &lt; n</code>。对于 <code>l &lt;= i &lt; r</code> 范围内的每个索引 <code>i</code>，你从书架 <code>i</code>&nbsp;取书的数量必须&nbsp;<strong>严格小于 </strong>你从书架 <code>i + 1</code> 取书的数量。</p>

<p>返回<em>你能从书架上拿走的书的&nbsp;<strong>最大&nbsp;</strong>数量。</em></p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入:</strong> books = [8,5,2,7,9]
<strong>输出:</strong> 19
<strong>解释:</strong>
- 从书架 1 上取 1 本书。
- 从书架 2 上取 2 本书。
- 从书架 3 上取 7 本书
- 从书架 4 上取 9 本书
你已经拿了19本书，所以返回 19。
可以证明 19 本是你所能拿走的书的最大数量。
</pre>

<p><strong>示例&nbsp;2:</strong></p>

<pre>
<strong>输入:</strong> books = [7,0,3,4,5]
<strong>输出:</strong> 12
<strong>解释:</strong>
- 从书架 2 上取 3 本书。
- 从书架 3 上取 4 本书。
- 从书架 4 上取 5 本书。
你已经拿了 12 本书，所以返回 12。
可以证明 12 本是你所能拿走的书的最大数量。
</pre>

<p><strong>示例 3:</strong></p>

<pre>
<strong>输入:</strong> books = [8,2,3,7,3,4,0,1,4,3]
<strong>输出:</strong> 13
<strong>解释:</strong>
- 从书架 0 上取 1 本书。
- 从书架 1 上取 2 本书。
- 从书架 2 上取 3 本书。
- 从书架 3 上取 7 本书。
你已经拿了 13 本书，所以返回 13。
可以证明 13 本是你所能拿走的书的最大数量。
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= books.length &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= books[i] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：单调栈 + 动态规划

> **思考**
>
> 从连续书架取书，且往左每层至少少一本。枚举右端后若再暴力找断裂点，总复杂度过高。
>
> 令 $\textit{nums}[i]=\textit{books}[i]-i$，断裂发生在左侧第一个更小的 $\textit{nums}[j]$。单调栈预处理 $\textit{left}[i]$，再以 $dp[i]$ 表示以 $i$ 为右端的最大取书量：中间一段是等差数列，左侧接上 $dp[j]$。

我们定义 $dp[i]$ 表示以书架 $i$ 为右端点时能取走的书的最大数量。令 $\textit{nums}[i] = \textit{books}[i] - i$。若往左的严格递减在某个 $j$ 处断开（ $0 \le j < i$），则 $\textit{books}[j] < \textit{books}[i] - (i - j)$，也就是 $\textit{nums}[j] < \textit{nums}[i]$。用单调栈为每个位置求出左侧第一个严格更小的 $\textit{nums}$，记为 $j$；不存在时 $j = -1$。

从 $j + 1$ 到 $i$ 实际取走的本数是公差为 $1$ 的等差数列。其长度为 $\textit{cnt} = \min(\textit{books}[i], i - j)$，末项为 $\textit{books}[i]$，首项为 $u = \textit{books}[i] - \textit{cnt} + 1$，和为 $s = (u + \textit{books}[i]) \times \textit{cnt} / 2$。于是 $dp[i] = s$，若 $j \ne -1$ 再加 $dp[j]$。

答案为 $\max\limits_{i} dp[i]$。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为数组长度。

## Solution Explanation (English)

### Solution 1: Monotonic Stack + Dynamic Programming

> **Thinking**
>
> Books come from a contiguous range of shelves, decreasing by at least one toward the left. Finding the break by brute force for every right end is too slow.
>
> Let $\textit{nums}[i]=\textit{books}[i]-i$. The break is the nearest smaller $\textit{nums}[j]$ on the left. A monotonic stack fills $\textit{left}[i]$; $dp[i]$ is the best take ending at $i$: an arithmetic segment in the middle plus $dp[j]$ on the left.

Let $dp[i]$ be the maximum number of books taken from a contiguous segment that ends at shelf $i$. Set $\textit{nums}[i] = \textit{books}[i] - i$. If the strictly decreasing pattern breaks at some $j$ with $0 \le j < i$, then $\textit{books}[j] < \textit{books}[i] - (i - j)$, that is $\textit{nums}[j] < \textit{nums}[i]$. A monotonic stack finds, for each index, the nearest strictly smaller $\textit{nums}$ on the left and stores it as $j$. When no such index exists, $j = -1$.

The books taken from shelf $j + 1$ through $i$ form an arithmetic sequence with difference $1$. Its length is $\textit{cnt} = \min(\textit{books}[i], i - j)$, it ends at $\textit{books}[i]$, and it starts at $u = \textit{books}[i] - \textit{cnt} + 1$. The sum of that sequence is $s = (u + \textit{books}[i]) \times \textit{cnt} / 2$. Then $dp[i] = s$, plus $dp[j]$ when $j \ne -1$.

The answer is $\max\limits_{i} dp[i]$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of $\textit{books}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入书架数量数组 books"]) --> A["初始化 dp 数组与单调递增栈 stack"]
    A --> B["遍历下标 i 从 0 到 n - 1"]
    B --> C{"栈顶 j 满足 books[j] ≥ books[i] - (i - j)?"}
    C -->|"是"| D["弹出栈顶 j"]
    D --> C
    C -->|"否"| E["以栈顶 j(或 -1)为界算等差数列和并接上 dp[j] 得 dp[i]"]
    E --> F["下标 i 入栈, 用 dp[i] 更新答案最大值"]
    F -->|"继续遍历"| B
    F -->|"遍历结束"| Z(["返回最大取书量"])
```

## 代码实现 / Implementation

> 源码：[2355 Maximum Number of Books You Can Take.js](./2355%20Maximum%20Number%20of%20Books%20You%20Can%20Take.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-number-of-books-you-can-take/description/
 */

/**
 * @param {number[]} books
 * @return {number}
 */
var maximumBooks = function(books) {
  const n = books.length;
  const dp = new Array(n).fill(0);
  const stack = [];

  for (let i = 0; i < n; i++) {
    while (stack.length > 0
           && books[stack[stack.length - 1]] >= books[i] - (i - stack[stack.length - 1])) {
      stack.pop();
    }

    if (stack.length === 0) {
      const length = Math.min(i + 1, books[i]);
      dp[i] = (length * (2 * books[i] - length + 1)) / 2;
    } else {
      const prevIndex = stack[stack.length - 1];
      const length = i - prevIndex;
      dp[i] = dp[prevIndex] + (length * (2 * books[i] - length + 1)) / 2;
    }

    stack.push(i);
  }

  return Math.max(...dp);
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- 题目来源：[力扣中文 #2355](https://leetcode.cn/problems/maximum-number-of-books-you-can-take/description/) · [LeetCode #2355](https://leetcode.com/problems/maximum-number-of-books-you-can-take/description/)。
