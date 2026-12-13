# [374. 猜数字大小 (Guess Number Higher or Lower)](https://leetcode.cn/problems/guess-number-higher-or-lower/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`二分查找`、`交互`
>
> [力扣中文题面](https://leetcode.cn/problems/guess-number-higher-or-lower/description/) · [LeetCode 英文题面](https://leetcode.com/problems/guess-number-higher-or-lower/description/) | 源码：[JavaScript](./374%20Guess%20Number%20Higher%20or%20Lower.js) · [Go](./374%20Guess%20Number%20Higher%20or%20Lower.go) · [Rust](./374%20Guess%20Number%20Higher%20or%20Lower.rs)

## 题目描述

<p>我们正在玩猜数字游戏。猜数字游戏的规则如下：</p>

<p>我会从&nbsp;<code>1</code>&nbsp;到&nbsp;<code>n</code> 随机选择一个数字。 请你猜选出的是哪个数字。（我选的数字在整个游戏中保持不变）。</p>

<p>如果你猜错了，我会告诉你，我选出的数字比你猜测的数字大了还是小了。</p>

<p>你可以通过调用一个预先定义好的接口 <code>int guess(int num)</code> 来获取猜测结果，返回值一共有三种可能的情况：</p>

<ul>
	<li><code>-1</code>：你猜的数字比我选出的数字大 （即&nbsp;<code>num &gt; pick</code>）。</li>
	<li><code>1</code>：你猜的数字比我选出的数字小&nbsp;（即&nbsp;<code>num &lt;&nbsp;pick</code>）。</li>
	<li><code>0</code>：你猜的数字与我选出的数字相等。（即&nbsp;<code>num&nbsp;== pick</code>）。</li>
</ul>

<p>返回我选出的数字。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>n = 10, pick = 6
<strong>输出：</strong>6
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>n = 1, pick = 1
<strong>输出：</strong>1
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>n = 2, pick = 1
<strong>输出：</strong>1
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 2<sup>31</sup> - 1</code></li>
	<li><code>1 &lt;= pick &lt;= n</code></li>
</ul>

## 解题思路（中文）

### 方法一：二分查找

> **思考**
>
> 在 $[1,n]$ 中猜数， $\textit{guess}$ 告诉偏大或偏小。线性试探最坏 $n$ 次。有序区间上标准二分。
>
> 找第一个使 $\textit{guess}(x)\le 0$ 的 $x$，即所猜之数。代码把比较键写成 $-\textit{guess}(x)$，用 `bisect` 一次完成。

我们在区间 $[1,..n]$ 进行二分查找，找到第一个满足 $\textit{guess}(x)\le 0$ 的数，即为答案。

时间复杂度 $O(\log n)$，空间复杂度 $O(1)$。其中 $n$ 为题目给定的上限。

## Solution Explanation (English)

### Solution 1: Binary Search

> **Thinking**
>
> Guess a number in $[1,n]$; $\textit{guess}$ says higher or lower. Linear probes take $n$ tries. The range is sorted, so binary search.
>
> Find the first $x$ with $\textit{guess}(x)\le 0$. The code uses key $-\textit{guess}(x)$ and a single `bisect`.

We perform a binary search in the interval $[1,..n]$, and find the first number that satisfies $\textit{guess}(x)\le 0$, which is the answer.

The time complexity is $O(\log n)$, and the space complexity is $O(1)$, where $n$ is the upper limit given in the problem.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数字范围上界 n"]) --> A["初始化二分边界 lo = 1, hi = n"]
    A --> B{"lo 小于 hi?"}
    B -->|"否"| Z(["返回所猜数字 lo"])
    B -->|"是"| C["取中点 mid 并调用 guess(mid)"]
    C --> D{"guess(mid) ≤ 0?"}
    D -->|"是"| E["令 hi = mid 收缩右界"]
    D -->|"否"| F["令 lo = mid + 1 收缩左界"]
    E --> B
    F --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[374 Guess Number Higher or Lower.js](./374%20Guess%20Number%20Higher%20or%20Lower.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/guess-number-higher-or-lower/description/
 */

/** 
 * Forward declaration of guess API.
 * @param {number} num   your guess
 * @return 	     -1 if num is higher than the picked number
 *			      1 if num is lower than the picked number
 *               otherwise return 0
 * var guess = function(num) {}
 */
var guessNumber = function (n) {
  let lo = 1, hi = n;
  while (lo < hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    if (guess(mid) <= 0) hi = mid; else lo = mid + 1;
  }
  return lo;
};
```

### Go

> 源码：[374 Guess Number Higher or Lower.go](./374%20Guess%20Number%20Higher%20or%20Lower.go)

```go
// @desc see:https://leetcode.com/problems/guess-number-higher-or-lower/description/

/**
 * Forward declaration of guess API.
 * @param  num   your guess
 * @return 	     -1 if num is higher than the picked number
 *			      1 if num is lower than the picked number
 *               otherwise return 0
 * func guess(num int) int;
 */

func guessNumber(n int) int {
	return sort.Search(n, func(i int) bool {
		i++
		return guess(i) <= 0
	}) + 1
}
```

### Rust

> 源码：[374 Guess Number Higher or Lower.rs](./374%20Guess%20Number%20Higher%20or%20Lower.rs)

```rust
// @desc see:https://leetcode.com/problems/guess-number-higher-or-lower/description/

/**
 * Forward declaration of guess API.
 * @param  num   your guess
 * @return 	     -1 if num is lower than the guess number
 *			      1 if num is higher than the guess number
 *               otherwise return 0
 * unsafe fn guess(num: i32) -> i32 {}
 */

impl Solution {
    unsafe fn guessNumber(n: i32) -> i32 {
        let mut l = 1;
        let mut r = n;
        loop {
            let mid = l + (r - l) / 2;
            match guess(mid) {
                -1 => {
                    r = mid - 1;
                }
                1 => {
                    l = mid + 1;
                }
                _ => {
                    break mid;
                }
            }
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #374](https://leetcode.cn/problems/guess-number-higher-or-lower/description/) · [LeetCode #374](https://leetcode.com/problems/guess-number-higher-or-lower/description/)。
