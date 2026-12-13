# [275. H 指数 II (H-Index II)](https://leetcode.cn/problems/h-index-ii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`二分查找`
>
> [力扣中文题面](https://leetcode.cn/problems/h-index-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/h-index-ii/description/) | 源码：[JavaScript](./275%20H-Index%20II.js) · [Go](./275%20H-Index%20II.go) · [Rust](./275%20H-Index%20II.rs)

## 题目描述

<p>给你一个整数数组 <code>citations</code> ，其中 <code>citations[i]</code> 表示研究者的第 <code>i</code> 篇论文被引用的次数，<code>citations</code> 已经按照&nbsp;<strong>非降序排列&nbsp;</strong>。计算并返回该研究者的 h<strong><em>&nbsp;</em></strong>指数。</p>

<p><a href="https://baike.baidu.com/item/h-index/3991452?fr=aladdin" target="_blank">h 指数的定义</a>：h 代表“高引用次数”（high citations），给定研究者至少发表了 <code>h</code> 篇论文，且每篇论文至少被引用了 <code>h</code> 次的最大的&nbsp;<code>h</code> 值。</p>

<p>请你设计并实现对数时间复杂度的算法解决此问题。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong><code>citations = [0,1,3,5,6]</code>
<strong>输出：</strong><code>3</code>
<strong>解释：</strong>给定数组表示研究者总共有 <code>5</code> 篇论文，每篇论文相应的被引用了 <code>0, 1, 3, 5, 6</code> 次。
&nbsp;    由于研究者有<code>3</code>篇论文每篇<strong> 至少 </strong>被引用了 <code>3</code> 次，其余两篇论文每篇被引用<strong> 不多于</strong> <code>3</code> 次，所以她的<em> h </em>指数是 <code>3</code> 。</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong><code>citations = [1,2,100]</code>
<strong>输出：</strong><code>2</code>
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == citations.length</code></li>
	<li><code>1 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= citations[i] &lt;= 1000</code></li>
	<li><code>citations</code> 按 <strong>升序排列</strong></li>
</ul>

## 解题思路（中文）

### 方法一：二分查找

> **思考**
>
> 数组已升序，上一题的排序可以省去。 $\textit{citations}[n-h]\ge h$ 当且仅当 $h$ 可行，对 $h$ 二分即可在对数时间内得到最大 $h$。

我们注意到，如果有至少 $x$ 篇论文的引用次数大于等于 $x$，那么对于任意 $y \lt x$，其引用次数也一定大于等于 $y$。这存在着单调性。

因此，我们二分枚举 $h$，获取满足条件的最大 $h$。由于要满足 $h$ 篇论文至少被引用 $h$ 次，因此 $\textit{citations}[n - \textit{mid}] \ge \textit{mid}$。

时间复杂度 $O(\log n)$，空间复杂度 $O(1)$。其中 $n$ 是数组 $\textit{citations}$ 的长度。

## Solution Explanation (English)

### Solution 1: Binary Search

> **Thinking**
>
> The array is already sorted, so the previous sort disappears. $\textit{citations}[n-h]\ge h$ iff $h$ is feasible; binary search yields the largest such $h$ in logarithmic time.

We notice that if there are at least $x$ papers with citation counts greater than or equal to $x$, then for any $y \lt x$, its citation count must also be greater than or equal to $y$. This exhibits monotonicity.

Therefore, we use binary search to enumerate $h$ and obtain the maximum $h$ that satisfies the condition. Since we need to satisfy that $h$ papers are cited at least $h$ times, we have $\textit{citations}[n - \textit{mid}] \ge \textit{mid}$.

The time complexity is $O(\log n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{citations}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入升序引用数组 citations"]) --> A["设二分边界 lo = 0, hi = n"]
    A --> B{"lo 小于 hi ?"}
    B -->|"是"| C["取中点 mid, 检查 citations[mid] ≥ n - mid"]
    C -->|"成立"| D["尝试更大 h (更小下标), 令 hi = mid"]
    C -->|"不成立"| E["引用偏少, 令 lo = mid + 1"]
    D --> B
    E --> B
    B --> Z(["循环结束返回 n - lo"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[275 H-Index II.js](./275%20H-Index%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/h-index-ii/description/
 */

/**
 * @param {number[]} citations
 * @return {number}
 */
var hIndex = function (citations) {
  const n = citations.length;
  let lo = 0, hi = n;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (citations[mid] >= n - mid) hi = mid; else lo = mid + 1;
  }
  return n - lo;
};
```

### Go

> 源码：[275 H-Index II.go](./275%20H-Index%20II.go)

```go
// @desc see:https://leetcode.com/problems/h-index-ii/description/

func hIndex(citations []int) int {
	n := len(citations)
	left, right := 0, n
	for left < right {
		mid := (left + right + 1) >> 1
		if citations[n-mid] >= mid {
			left = mid
		} else {
			right = mid - 1
		}
	}
	return left
}
```

### Rust

> 源码：[275 H-Index II.rs](./275%20H-Index%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/h-index-ii/description/

impl Solution {
    pub fn h_index(citations: Vec<i32>) -> i32 {
        let n = citations.len();
        let (mut left, mut right) = (0, n);
        while left < right {
            let mid = ((left + right + 1) >> 1) as usize;
            if citations[n - mid] >= (mid as i32) {
                left = mid;
            } else {
                right = mid - 1;
            }
        }
        left as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #275](https://leetcode.cn/problems/h-index-ii/description/) · [LeetCode #275](https://leetcode.com/problems/h-index-ii/description/)。
