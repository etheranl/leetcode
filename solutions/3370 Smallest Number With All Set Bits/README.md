# [3370. 仅含置位位的最小整数 (Smallest Number With All Set Bits)](https://leetcode.cn/problems/smallest-number-with-all-set-bits/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`位运算`、`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/smallest-number-with-all-set-bits/description/) · [LeetCode 英文题面](https://leetcode.com/problems/smallest-number-with-all-set-bits/description/) | 源码：[JavaScript](./3370%20Smallest%20Number%20With%20All%20Set%20Bits.js) · [Go](./3370%20Smallest%20Number%20With%20All%20Set%20Bits.go) · [Rust](./3370%20Smallest%20Number%20With%20All%20Set%20Bits.rs)

## 题目描述

<p>给你一个正整数 <code>n</code>。</p>

<p>返回&nbsp;<strong>大于等于</strong> <code>n</code>&nbsp;且二进制表示仅包含&nbsp;<strong>置位&nbsp;</strong>位的&nbsp;<strong>最小&nbsp;</strong>整数 <code>x</code>&nbsp;。</p>

<p><strong>置位&nbsp;</strong>位指的是二进制表示中值为 <code>1</code> 的位。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 5</span></p>

<p><strong>输出：</strong> <span class="example-io">7</span></p>

<p><strong>解释：</strong></p>

<p>7 的二进制表示是 <code>"111"</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 10</span></p>

<p><strong>输出：</strong> <span class="example-io">15</span></p>

<p><strong>解释：</strong></p>

<p>15 的二进制表示是 <code>"1111"</code>。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 3</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<p>3 的二进制表示是 <code>"11"</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一：位运算

> **思考**
>
> 求不小于 $n$ 的最小「全 $1$」二进制数，即形如 $2^p-1$。 $n \le 1000$，左移找最小的 $2^p>n$ 即可。
>
> 从 $x=1$ 不断左移，直到 $x-1 \ge n$，此时 $x-1$ 的每一位都是 $1$。

我们从 $x = 1$ 开始，不断将 $x$ 左移，直到 $x - 1 \geq n$，此时 $x - 1$ 就是我们要找的答案。

时间复杂度 $O(\log n)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Bit Manipulation

> **Thinking**
>
> We want the smallest number of the form $2^p-1$ that is at least $n$. With $n \le 1000$ we shift until $2^p>n$.
>
> Start from $x=1$ and left-shift while $x-1<n$; then $x-1$ is all ones.

We start with $x = 1$ and continuously left shift $x$ until $x - 1 \geq n$. At this point, $x - 1$ is the answer we are looking for.

The time complexity is $O(\log n)$, and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入正整数 n"]) --> A["初始化 x = 1"]
    A --> B{"x - 1 小于 n?"}
    B -->|"是"| C["x 左移一位 (x = x * 2)"]
    C --> B
    B -->|"否"| Z(["返回全 1 二进制数 x - 1"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3370 Smallest Number With All Set Bits.js](./3370%20Smallest%20Number%20With%20All%20Set%20Bits.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/smallest-number-with-all-set-bits/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
function smallestNumber(n) {
    let x = 1;
    while(x - 1 < n){
        x <<= 1;
    }
    return x - 1;
}
```

### Go

> 源码：[3370 Smallest Number With All Set Bits.go](./3370%20Smallest%20Number%20With%20All%20Set%20Bits.go)

```go
// @desc see:https://leetcode.com/problems/smallest-number-with-all-set-bits/description/

func smallestNumber(n int) int {
	x := 1
	for x-1 < n {
		x <<= 1
	}
	return x - 1
}
```

### Rust

> 源码：[3370 Smallest Number With All Set Bits.rs](./3370%20Smallest%20Number%20With%20All%20Set%20Bits.rs)

```rust
// @desc see:https://leetcode.com/problems/smallest-number-with-all-set-bits/description/

impl Solution {
    pub fn smallest_number(n: i32) -> i32 {
        let mut x = 1;
        while x - 1 < n {
            x <<= 1;
        }
        x - 1
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3370](https://leetcode.cn/problems/smallest-number-with-all-set-bits/description/) · [LeetCode #3370](https://leetcode.com/problems/smallest-number-with-all-set-bits/description/)。
