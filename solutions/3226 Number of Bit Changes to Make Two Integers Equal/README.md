# [3226. 使两个整数相等的位更改次数 (Number of Bit Changes to Make Two Integers Equal)](https://leetcode.cn/problems/number-of-bit-changes-to-make-two-integers-equal/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`位运算`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-bit-changes-to-make-two-integers-equal/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-bit-changes-to-make-two-integers-equal/description/) | 源码：[JavaScript](./3226%20Number%20of%20Bit%20Changes%20to%20Make%20Two%20Integers%20Equal.js) · [Go](./3226%20Number%20of%20Bit%20Changes%20to%20Make%20Two%20Integers%20Equal.go) · [Rust](./3226%20Number%20of%20Bit%20Changes%20to%20Make%20Two%20Integers%20Equal.rs)

## 题目描述

<p>给你两个正整数 <code>n</code> 和 <code>k</code>。</p>

<p>你可以选择 <code>n</code> 的 <strong>二进制表示</strong> 中任意一个值为 1 的位，并将其改为 0。</p>

<p>返回使得 <code>n</code> 等于 <code>k</code> 所需要的更改次数。如果无法实现，返回 -1。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 13, k = 4</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong><br />
最初，<code>n</code> 和 <code>k</code> 的二进制表示分别为 <code>n = (1101)<sub>2</sub></code> 和 <code>k = (0100)<sub>2</sub></code>，</p>

<p>我们可以改变 <code>n</code> 的第一位和第四位。结果整数为 <code>n = (<u><strong>0</strong></u>10<u><strong>0</strong></u>)<sub>2</sub> = k</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 21, k = 21</span></p>

<p><strong>输出：</strong> <span class="example-io">0</span></p>

<p><strong>解释：</strong><br />
<code>n</code> 和 <code>k</code> 已经相等，因此不需要更改。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 14, k = 13</span></p>

<p><strong>输出：</strong> <span class="example-io">-1</span></p>

<p><strong>解释：</strong><br />
无法使 <code>n</code> 等于 <code>k</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n, k &lt;= 10<sup>6</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：位运算

> **思考**
>
> 只允许把 $n$ 的 $1$ 改成 $0$。若 $k$ 在 $n$ 为 $0$ 的某一比特上为 $1$，则不可达。 $n,k$ 在 $10^6$ 内，逐位比较即可。
>
> 先判断 $n\land k=k$，不成立则返回 $-1$；成立时需改掉的位恰好是 $n\oplus k$ 中的 $1$。弹出数即为答案。

如果 $n$ 和 $k$ 的按位与结果不等于 $k$，说明 $k$ 存在某一位为 $1$，而 $n$ 对应的位为 $0$，此时无法通过改变 $n$ 的某一位使得 $n$ 等于 $k$，返回 $-1$；否则，我们统计 $n \oplus k$ 的二进制表示中 $1$ 的个数即可。

时间复杂度 $O(\log n)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Bit Manipulation

> **Thinking**
>
> We may only turn $1$-bits of $n$ into $0$. If $k$ has a $1$ where $n$ is $0$, the target is impossible. $n,k\le 10^6$, so a bit scan is enough.
>
> Test $n\land k=k$; if it fails, return $-1$. The bits that must flip are exactly the $1$s of $n\oplus k$, so the popcount is the answer.

If the bitwise AND result of $n$ and $k$ is not equal to $k$, it indicates that there exists at least one bit where $k$ is $1$ and the corresponding bit in $n$ is $0$. In this case, it is impossible to modify a bit in $n$ to make $n$ equal to $k$, and we return $-1$. Otherwise, we count the number of $1$s in the binary representation of $n \oplus k$.

The time complexity is $O(\log n)$, and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数 n 与目标 k"]) --> A{"按位与 (n & k) == k?"}
    A -->|"否"| B(["k 含 n 为 0 的比特位，返回 -1"])
    A -->|"是"| C["计算异或结果 n ^ k"]
    C --> D["统计异或结果中二进制 1 的个数"]
    D --> Z(["返回需将 1 改为 0 的位数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3226 Number of Bit Changes to Make Two Integers Equal.js](./3226%20Number%20of%20Bit%20Changes%20to%20Make%20Two%20Integers%20Equal.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-bit-changes-to-make-two-integers-equal/description/
 */

/**
 * @param {number} n
 * @param {number} k
 * @return {number}
 */
function minChanges(n, k) {
    return (n & k) !== k ? -1 : bitCount(n ^ k);
}
function bitCount(i) {
    i = i - (i >>> 1 & 0x55555555);
    i = (i & 0x33333333) + (i >>> 2 & 0x33333333);
    i = i + (i >>> 4) & 0x0f0f0f0f;
    i = i + (i >>> 8);
    i = i + (i >>> 16);
    return i & 0x3f;
}
```

### Go

> 源码：[3226 Number of Bit Changes to Make Two Integers Equal.go](./3226%20Number%20of%20Bit%20Changes%20to%20Make%20Two%20Integers%20Equal.go)

```go
// @desc see:https://leetcode.com/problems/number-of-bit-changes-to-make-two-integers-equal/description/

func minChanges(n int, k int) int {
	if n&k != k {
		return -1
	}
	return bits.OnesCount(uint(n ^ k))
}
```

### Rust

> 源码：[3226 Number of Bit Changes to Make Two Integers Equal.rs](./3226%20Number%20of%20Bit%20Changes%20to%20Make%20Two%20Integers%20Equal.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-bit-changes-to-make-two-integers-equal/description/

impl Solution {
    pub fn min_changes(n: i32, k: i32) -> i32 {
        if (n & k) != k {
            -1
        } else {
            (n ^ k).count_ones() as i32
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3226](https://leetcode.cn/problems/number-of-bit-changes-to-make-two-integers-equal/description/) · [LeetCode #3226](https://leetcode.com/problems/number-of-bit-changes-to-make-two-integers-equal/description/)。
