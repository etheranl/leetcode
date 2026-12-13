# [367. 有效的完全平方数 (Valid Perfect Square)](https://leetcode.cn/problems/valid-perfect-square/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数学`、`二分查找`
>
> [力扣中文题面](https://leetcode.cn/problems/valid-perfect-square/description/) · [LeetCode 英文题面](https://leetcode.com/problems/valid-perfect-square/description/) | 源码：[JavaScript](./367%20Valid%20Perfect%20Square.js) · [Go](./367%20Valid%20Perfect%20Square.go) · [Rust](./367%20Valid%20Perfect%20Square.rs)

## 题目描述

<p>给你一个正整数 <code>num</code> 。如果 <code>num</code> 是一个完全平方数，则返回 <code>true</code> ，否则返回 <code>false</code> 。</p>

<p><strong>完全平方数</strong> 是一个可以写成某个整数的平方的整数。换句话说，它可以写成某个整数和自身的乘积。</p>

<p>不能使用任何内置的库函数，如&nbsp; <code>sqrt</code> 。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>num = 16
<strong>输出：</strong>true
<strong>解释：</strong>返回 true ，因为 4 * 4 = 16 且 4 是一个整数。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>num = 14
<strong>输出：</strong>false
<strong>解释：</strong>返回 false ，因为 3.742 * 3.742 = 14 但 3.742 不是一个整数。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= num &lt;= 2<sup>31</sup> - 1</code></li>
</ul>

## 解题思路（中文）

### 方法一：二分查找

> **思考**
>
> 判断 $\textit{num}$ 是否完全平方。从 $1$ 扫到 $\sqrt{\textit{num}}$ 为 $O(\sqrt n)$。在值域上对 $x^2$ 二分即可。
>
> 在 $[1,\textit{num}]$ 中找最小的 $x$ 使 $x^2\ge \textit{num}$，再检查是否相等。代码用 `bisect_left` 配 $x\mapsto x^2$。

我们可以使用二分查找来解决这个问题。定义二分查找的左边界 $l = 1$，右边界 $r = \textit{num}$，然后在 $[l, r]$ 的范围内查找满足 $x^2 \geq \textit{num}$ 的最小整数 $x$。最后，如果 $x^2 = \textit{num}$，则说明 $\textit{num}$ 是一个完全平方数。

时间复杂度 $O(\log n)$，空间复杂度 $O(1)$。其中 $n$ 是给定的数字。

## Solution Explanation (English)

### Solution 1: Binary Search

> **Thinking**
>
> Is $\textit{num}$ a perfect square? Scanning to $\sqrt{\textit{num}}$ is $O(\sqrt n)$. Binary search on $x^2$ is enough.
>
> Find the least $x$ in $[1,\textit{num}]$ with $x^2\ge \textit{num}$, then test equality. The code uses `bisect_left` with $x\mapsto x^2$.

We can use binary search to solve this problem. Define the left boundary $l = 1$ and the right boundary $r = \textit{num}$ of the binary search, then find the smallest integer $x$ that satisfies $x^2 \geq \textit{num}$ in the range $[l, r]$. Finally, if $x^2 = \textit{num}$, then $\textit{num}$ is a perfect square.

The time complexity is $O(\log n)$, and the space complexity is $O(1)$, where $n$ is the given number.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入正整数 num"]) --> A["初始化二分边界 lo = 1, hi = num"]
    A --> B{"lo ≤ hi?"}
    B -->|"否"| C(["未找到整数平方根返回 false"])
    B -->|"是"| D["取中点 mid 并计算 sq = mid * mid"]
    D --> E{"比较 sq 与 num 大小?"}
    E -->|"sq == num"| F(["命中返回 true"])
    E -->|"sq 小于 num"| G["令 lo = mid + 1 继续查找"]
    E -->|"sq 大于 num"| H["令 hi = mid - 1 继续查找"]
    G --> B
    H --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[367 Valid Perfect Square.js](./367%20Valid%20Perfect%20Square.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/valid-perfect-square/description/
 */

/**
 * @param {number} num
 * @return {boolean}
 */
var isPerfectSquare = function (num) {
  let lo = 1, hi = num;
  while (lo <= hi) {
    const mid = Math.floor((lo + hi) / 2), sq = mid * mid;
    if (sq === num) return true;
    if (sq < num) lo = mid + 1; else hi = mid - 1;
  }
  return false;
};
```

### Go

> 源码：[367 Valid Perfect Square.go](./367%20Valid%20Perfect%20Square.go)

```go
// @desc see:https://leetcode.com/problems/valid-perfect-square/description/

func isPerfectSquare(num int) bool {
	l := sort.Search(num, func(i int) bool { return i*i >= num })
	return l*l == num
}
```

### Rust

> 源码：[367 Valid Perfect Square.rs](./367%20Valid%20Perfect%20Square.rs)

```rust
// @desc see:https://leetcode.com/problems/valid-perfect-square/description/

impl Solution {
    pub fn is_perfect_square(num: i32) -> bool {
        let mut l = 1;
        let mut r = num as i64;
        while l < r {
            let mid = (l + r) / 2;
            if mid * mid >= (num as i64) {
                r = mid;
            } else {
                l = mid + 1;
            }
        }
        l * l == (num as i64)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #367](https://leetcode.cn/problems/valid-perfect-square/description/) · [LeetCode #367](https://leetcode.com/problems/valid-perfect-square/description/)。
