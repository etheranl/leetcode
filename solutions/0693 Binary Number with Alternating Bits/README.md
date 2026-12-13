# [693. 交替位二进制数 (Binary Number with Alternating Bits)](https://leetcode.cn/problems/binary-number-with-alternating-bits/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`位运算`
>
> [力扣中文题面](https://leetcode.cn/problems/binary-number-with-alternating-bits/description/) · [LeetCode 英文题面](https://leetcode.com/problems/binary-number-with-alternating-bits/description/) | 源码：[JavaScript](./693%20Binary%20Number%20with%20Alternating%20Bits.js) · [Go](./693%20Binary%20Number%20with%20Alternating%20Bits.go) · [Rust](./693%20Binary%20Number%20with%20Alternating%20Bits.rs)

## 题目描述

<p>给定一个正整数，检查它的二进制表示是否总是 0、1 交替出现：换句话说，就是二进制表示中相邻两位的数字永不相同。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>n = 5
<strong>输出：</strong>true
<strong>解释：</strong>5 的二进制表示是：101
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>n = 7
<strong>输出：</strong>false
<strong>解释：</strong>7 的二进制表示是：111.</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>n = 11
<strong>输出：</strong>false
<strong>解释：</strong>11 的二进制表示是：1011.</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 2<sup>31</sup> - 1</code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 判断相邻二进制位是否严格交替。逐位比较即可。
>
> 反复取最低位并右移，与上一比特相同则失败，扫完为真。

我们将 $n$ 循环右移直至为 $0$，依次检测 $n$ 的二进制位是否交替出现。若循环过程中发现 $0$, $1$ 没有交替出现，直接返回 $\textit{false}$。否则循环结束返回 $\textit{true}$。

时间复杂度 $O(\log n)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> Check that neighboring bits strictly alternate. A bit-by-bit scan is enough.
>
> Read the lowest bit, shift, and fail if it equals the previous bit.

We cyclically right-shift $n$ until it becomes $0$, checking whether the binary bits of $n$ appear alternately. If during the loop we find that $0$ and $1$ do not appear alternately, we directly return $\textit{false}$. Otherwise, when the loop ends, we return $\textit{true}$.

The time complexity is $O(\log n)$, and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入正整数 n"]) --> A["初始化上一位 prev = -1"]
    A --> B{"n ≠ 0?"}
    B -->|"否"| T(["所有位严格交替，返回 true"])
    B -->|"是"| C["取当前最低位 curr = n & 1"]
    C --> D{"curr == prev?"}
    D -->|"是"| F(["相邻位相同，返回 false"])
    D -->|"否"| E["更新 prev = curr 且 n 右移 1 位"]
    E --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[693 Binary Number with Alternating Bits.js](./693%20Binary%20Number%20with%20Alternating%20Bits.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/binary-number-with-alternating-bits/description/
 */

/**
 * @param {number} n
 * @return {boolean}
 */
function hasAlternatingBits(n) {
    let prev = -1;
    while(n !== 0){
        const curr = n & 1;
        if (prev === curr) {
            return false;
        }
        prev = curr;
        n >>= 1;
    }
    return true;
}
```

### Go

> 源码：[693 Binary Number with Alternating Bits.go](./693%20Binary%20Number%20with%20Alternating%20Bits.go)

```go
// @desc see:https://leetcode.com/problems/binary-number-with-alternating-bits/description/

func hasAlternatingBits(n int) bool {
	prev := -1
	for n != 0 {
		curr := n & 1
		if prev == curr {
			return false
		}
		prev = curr
		n >>= 1
	}
	return true
}
```

### Rust

> 源码：[693 Binary Number with Alternating Bits.rs](./693%20Binary%20Number%20with%20Alternating%20Bits.rs)

```rust
// @desc see:https://leetcode.com/problems/binary-number-with-alternating-bits/description/

impl Solution {
    pub fn has_alternating_bits(mut n: i32) -> bool {
        let mut prev: i32 = -1;

        while n != 0 {
            let curr = n & 1;
            if prev == curr {
                return false;
            }
            prev = curr;
            n >>= 1;
        }

        true
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #693](https://leetcode.cn/problems/binary-number-with-alternating-bits/description/) · [LeetCode #693](https://leetcode.com/problems/binary-number-with-alternating-bits/description/)。
