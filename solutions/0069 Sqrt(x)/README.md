# [69. x 的平方根 (Sqrt(x))](https://leetcode.cn/problems/sqrtx/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数学`、`二分查找`、`牛顿迭代法`
>
> [力扣中文题面](https://leetcode.cn/problems/sqrtx/description/) · [LeetCode 英文题面](https://leetcode.com/problems/sqrtx/description/) | 源码：[JavaScript](./69%20Sqrt%28x%29.js) · [Go](./69%20Sqrt%28x%29.go) · [Rust](./69%20Sqrt%28x%29.rs)

## 题目描述

<p>给你一个非负整数 <code>x</code> ，计算并返回&nbsp;<code>x</code>&nbsp;的 <strong>算术平方根</strong> 。</p>

<p>由于返回类型是整数，结果只保留 <strong>整数部分 </strong>，小数部分将被 <strong>舍去 。</strong></p>

<p><strong>注意：</strong>不允许使用任何内置指数函数和算符，例如 <code>pow(x, 0.5)</code> 或者 <code>x ** 0.5</code> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>x = 4
<strong>输出：</strong>2
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>x = 8
<strong>输出：</strong>2
<strong>解释：</strong>8 的算术平方根是 2.82842..., 由于返回类型是整数，小数部分将被舍去。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>0 &lt;= x &lt;= 2<sup>31</sup> - 1</code></li>
</ul>

## 解题思路（中文）

### 方法一：二分查找

> **思考**
>
> 题目要求不使用内置开方运算，求出不超过 $x$ 的最大整数平方根。若从 $0$ 线性枚举直至 $i^2 > x$，则 $x$ 最大约为 $2^{31}-1$，扫描过慢，且 $i^2$ 容易溢出。
>
> 答案具有单调性：若 $\textit{mid}^2 \le x$，则更大的候选仍可能合法，否则只能缩小上界。因此可以在 $[0, x]$ 上二分。比较时写成 $\textit{mid} > x / \textit{mid}$，避免乘法溢出；取上中位数并将区间收缩为「最大的可行值」，结束时左端点即为整数平方根。

我们定义二分查找的左边界 $l = 0$，右边界 $r = x$，然后在 $[l, r]$ 范围内查找平方根。

在每一步查找中，我们找出中间值 $\textit{mid} = (l + r + 1) / 2$，如果 $\textit{mid} > x / \textit{mid}$，说明平方根在 $[l, \textit{mid} - 1]$ 范围内，我们令 $r = \textit{mid} - 1$；否则说明平方根在 $[\textit{mid}, r]$ 范围内，我们令 $l = \textit{mid}$。

查找结束后，返回 $l$ 即可。

时间复杂度 $O(\log x)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Binary Search

> **Thinking**
>
> The first idea is to scan $i$ from $0$ to $x$ and keep the largest $i$ with $i^2 \le x$. $x$ can be $2^{31}-1$, so a linear scan is too slow, $i^2$ overflows easily, and `pow` is forbidden.
>
> The answer is monotone: if $\textit{mid}^2 \le x$, a larger candidate might still work; otherwise we must go left. So we binary-search $[0, x]$.
>
> Compare with $\textit{mid} > x / \textit{mid}$ to avoid overflow. Use the upper mid and shrink toward the largest feasible value; the left endpoint is the integer square root.

We define the left boundary of the binary search as $l = 0$ and the right boundary as $r = x$, then we search for the square root within the range $[l, r]$.

In each step of the search, we find the middle value $\textit{mid} = (l + r + 1) / 2$. If $\textit{mid} > x / \textit{mid}$, it means the square root is within the range $[l, \textit{mid} - 1]$, so we set $r = \textit{mid} - 1$. Otherwise, it means the square root is within the range $[\textit{mid}, r]$, so we set $l = \textit{mid}$.

After the search ends, we return $l$.

The time complexity is $O(\log x)$, and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入非负整数 x"]) --> A["初始化二分边界 lo = 0, hi = x"]
    A --> B{"lo 小于 hi?"}
    B -->|"否"| Z(["返回整数平方根 lo"])
    B -->|"是"| C["取上中位数 mid = (lo + hi + 1) / 2 取整"]
    C --> D{"mid ≤ x / mid (防乘法溢出)?"}
    D -->|"是"| E["收缩左界 lo = mid"]
    D -->|"否"| F["收缩右界 hi = mid - 1"]
    E --> B
    F --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[69 Sqrt(x).js](./69%20Sqrt%28x%29.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/sqrtx/description/
 */

/**
 * @param {number} x
 * @return {number}
 */
var mySqrt = function (x) {
  let lo = 0, hi = x;
  while (lo < hi) {
    const mid = Math.ceil((lo + hi) / 2);
    if (mid * mid <= x) lo = mid; else hi = mid - 1;
  }
  return lo;
};
```

### Go

> 源码：[69 Sqrt(x).go](./69%20Sqrt%28x%29.go)

```go
// @desc see:https://leetcode.com/problems/sqrtx/description/

func mySqrt(x int) int {
	return sort.Search(x+1, func(i int) bool { return i*i > x }) - 1
}
```

### Rust

> 源码：[69 Sqrt(x).rs](./69%20Sqrt%28x%29.rs)

```rust
// @desc see:https://leetcode.com/problems/sqrtx/description/

impl Solution {
    pub fn my_sqrt(x: i32) -> i32 {
        let mut l = 0;
        let mut r = x;

        while l < r {
            let mid = (l + r + 1) / 2;

            if mid > x / mid {
                r = mid - 1;
            } else {
                l = mid;
            }
        }

        l
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #69](https://leetcode.cn/problems/sqrtx/description/) · [LeetCode #69](https://leetcode.com/problems/sqrtx/description/)。
