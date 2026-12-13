# [786. 第 K 个最小的质数分数 (K-th Smallest Prime Fraction)](https://leetcode.cn/problems/k-th-smallest-prime-fraction/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`双指针`、`二分查找`、`排序`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/k-th-smallest-prime-fraction/description/) · [LeetCode 英文题面](https://leetcode.com/problems/k-th-smallest-prime-fraction/description/) · [源码文件](./786%20K-th%20Smallest%20Prime%20Fraction.js)

## 题目描述

<p>给你一个按递增顺序排序的数组 <code>arr</code> 和一个整数 <code>k</code> 。数组 <code>arr</code> 由 <code>1</code> 和若干 <strong>质数</strong> 组成，且其中所有整数互不相同。</p>

<p>对于每对满足 <code>0 &lt;= i &lt; j &lt; arr.length</code> 的 <code>i</code> 和 <code>j</code> ，可以得到分数 <code>arr[i] / arr[j]</code> 。</p>

<p>那么第&nbsp;<code>k</code>&nbsp;个最小的分数是多少呢?&nbsp; 以长度为 <code>2</code> 的整数数组返回你的答案, 这里&nbsp;<code>answer[0] == arr[i]</code>&nbsp;且&nbsp;<code>answer[1] == arr[j]</code> 。</p>
&nbsp;

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>arr = [1,2,3,5], k = 3
<strong>输出：</strong>[2,5]
<strong>解释：</strong>已构造好的分数,排序后如下所示: 
1/5, 1/3, 2/5, 1/2, 3/5, 2/3
很明显第三个最小的分数是 2/5
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>arr = [1,7], k = 1
<strong>输出：</strong>[1,7]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= arr.length &lt;= 1000</code></li>
	<li><code>1 &lt;= arr[i] &lt;= 3 * 10<sup>4</sup></code></li>
	<li><code>arr[0] == 1</code></li>
	<li><code>arr[i]</code> 是一个 <strong>质数</strong> ，<code>i &gt; 0</code></li>
	<li><code>arr</code> 中的所有数字 <strong>互不相同</strong> ，且按 <strong>严格递增</strong> 排序</li>
	<li><code>1 &lt;= k &lt;= arr.length * (arr.length - 1) / 2</code></li>
</ul>

<p>&nbsp;</p>

<p><strong>进阶：</strong>你可以设计并实现时间复杂度小于 <code>O(n<sup>2</sup>)</code> 的算法解决此问题吗？</p>

## 解题思路（中文）

### 方法一

> **思考**
>
> 有序质数数组中第 $k$ 小的真分数 $\textit{arr}[i]/\textit{arr}[j]$（ $i<j$）。 $n\le 1000$，枚举全部 $O(n^2)$ 对再排序偏慢。
>
> 固定分母 $\textit{arr}[j]$ 时分子增大分数增大，全体分数构成 $n-1$ 条有序链。多路归并用小根堆每次弹出当前最小，把同一 $j$ 的下一个分子推入。
>
> 初态放入每条链的最小元 $\textit{arr}[0]/\textit{arr}[j]$，弹出 $k-1$ 次后堆顶即答案。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> The $k$-th smallest proper fraction $\textit{arr}[i]/\textit{arr}[j]$ over a sorted prime list. $n\le 1000$; listing all pairs is $O(n^2 \log n)$.
>
> For fixed $j$ the fractions increase with $i$. A min-heap merges these $n-1$ chains.
>
> Start with $1/\textit{arr}[j]$ for each $j$, pop $k-1$ times while pushing the next numerator. The heap top is the answer.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入有序质数数组 arr 与 k"]) --> A["将各分母最小分数 arr[0]/arr[j] 入小根堆"]
    A --> B["重复弹出堆顶最小分数 (i, j) 共 k - 1 次"]
    B --> C{"i + 1 小于 j?"}
    C -->|"是"| D["将同分母下一项 arr[i+1]/arr[j] 压入堆"]
    C -->|"否"| E["直接进入下一轮弹出"]
    D --> B
    E --> B
    B --> Z(["第 k 次弹出的堆顶 [arr[i], arr[j]] 即答案"])
```

## 代码实现 / Implementation

> 源码：[786 K-th Smallest Prime Fraction.js](./786%20K-th%20Smallest%20Prime%20Fraction.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/k-th-smallest-prime-fraction/description/
 */

/**
 * @param {number[]} arr
 * @param {number} k
 * @return {number[]}
 */
var kthSmallestPrimeFraction = function(arr, k) {
  const n = arr.length;
  let left = 0;
  let right = 1;

  while (left < right) {
    const mid = (left + right) / 2;
    let count = 0;
    let maxFraction = [0, 1];
    let j = 1;

    for (let i = 0; i < n - 1; i++) {
      while (j < n && arr[i] > mid * arr[j]) {
        j++;
      }

      count += n - j;

      if (j < n && arr[i] * maxFraction[1] > maxFraction[0] * arr[j]) {
        maxFraction = [arr[i], arr[j]];
      }
    }

    if (count === k) {
      return maxFraction;
    } else if (count < k) {
      left = mid;
    } else {
      right = mid;
    }
  }

  return [];
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- 题目来源：[力扣中文 #786](https://leetcode.cn/problems/k-th-smallest-prime-fraction/description/) · [LeetCode #786](https://leetcode.com/problems/k-th-smallest-prime-fraction/description/)。
