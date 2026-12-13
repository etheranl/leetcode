# [3133. 数组最后一个元素的最小值 (Minimum Array End)](https://leetcode.cn/problems/minimum-array-end/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`位运算`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-array-end/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-array-end/description/) | 源码：[JavaScript](./3133%20Minimum%20Array%20End.js) · [Go](./3133%20Minimum%20Array%20End.go) · [Rust](./3133%20Minimum%20Array%20End.rs)

## 题目描述

<p>给你两个整数 <code>n</code> 和 <code>x</code> 。你需要构造一个长度为 <code>n</code> 的 <strong>正整数 </strong>数组 <code>nums</code> ，对于所有 <code>0 &lt;= i &lt; n - 1</code> ，满足 <code>nums[i + 1]</code><strong> 大于 </strong><code>nums[i]</code> ，并且数组 <code>nums</code> 中所有元素的按位 <code>AND</code> 运算结果为 <code>x</code> 。</p>

<p>返回 <code>nums[n - 1]</code> 可能的<strong> 最小 </strong>值。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">n = 3, x = 4</span></p>

<p><strong>输出：</strong><span class="example-io">6</span></p>

<p><strong>解释：</strong></p>

<p>数组 <code>nums</code> 可以是 <code>[4,5,6]</code> ，最后一个元素为 <code>6</code> 。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">n = 2, x = 7</span></p>

<p><strong>输出：</strong><span class="example-io">15</span></p>

<p><strong>解释：</strong></p>

<p>数组 <code>nums</code> 可以是 <code>[7,15]</code> ，最后一个元素为 <code>15</code> 。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n, x &lt;= 10<sup>8</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心 + 位运算

> **思考**
>
> 构造长为 $n$ 的严格递增正整数列，使全体按位与为 $x$，并最小化末项。从 $x$ 起逐个试下一个候选会在 $n$ 很大时过慢。
>
> 第一项必须是 $x$，其后各项只能在 $x$ 的零位上填入递增二进制，才能保持与值仍为 $x$。忽略这些被占用的一位后，序列恰为 $0,1,2,\ldots,n-1$。
>
> 因此把 $n-1$ 的各位依次写入 $x$ 的空位（低位优先），更高位整体接到第 $31$ 位之上。得到的数即为最小末项。

根据题目描述，要使得数组的最后一个元素尽可能小，且数组中的元素按位与的结果为 $x$，那么数组的第一个元素必须为 $x$。

假设 $x$ 的二进制表示为 $\underline{1}00\underline{1}00$，那么数组序列为 $\underline{1}00\underline{1}00$, $\underline{1}00\underline{1}01$, $\underline{1}00\underline{1}10$, $\underline{1}00\underline{1}11$...

如果我们忽略掉下划线部分，那么数组序列为 $0000$, $0001$, $0010$, $0011$...，第一项为 $0$，那么第 $n$ 项为 $n-1$。

因此，答案就是在 $x$ 的基础上，将 $n-1$ 的二进制的每一位依次填入 $x$ 的二进制中的 $0$ 位。

时间复杂度 $O(\log x)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Greedy + Bit Manipulation

> **Thinking**
>
> Build a strictly increasing length-$n$ array whose AND is $x$ and whose last value is minimal. Trying the next candidate after $x$ one by one is too slow for large $n$.
>
> The first value must be $x$. Later values may only fill zeros of $x$, otherwise the AND would lose bits. Those free bits, read as a binary counter, are exactly $0,1,\ldots,n-1$.
>
> Write the bits of $n-1$ into $x$'s zero positions from low to high, and attach any leftover into bit $31$ and above. The result is the minimum last element.

According to the problem description, to make the last element of the array as small as possible and the bitwise AND result of the elements in the array is $x$, the first element of the array must be $x$.

Assume the binary representation of $x$ is $\underline{1}00\underline{1}00$, then the array sequence is $\underline{1}00\underline{1}00$, $\underline{1}00\underline{1}01$, $\underline{1}00\underline{1}10$, $\underline{1}00\underline{1}11$...

If we ignore the underlined part, then the array sequence is $0000$, $0001$, $0010$, $0011$..., the first item is $0$, then the $n$-th item is $n-1$.

Therefore, the answer is to fill each bit of the binary of $n-1$ into the $0$ bit of the binary of $x$ based on $x$.

The time complexity is $O(\log x)$, and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组长度 n 与按位与结果 x"]) --> A["目标末项等价于把 n-1 填入 x 的 0 位"]
    A --> B["令 n 减 1 并初始化 ans = x"]
    B --> C["从低位 i = 0 枚举至 30"]
    C --> D{"x 的第 i 位为 0?"}
    D -->|"是"| E["将 n 最低位写入 ans 第 i 位并令 n 右移 1"]
    D -->|"否"| C
    E --> F["将剩余高位 n 左移 31 位并入 ans"]
    F --> Z(["返回最小末项 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3133 Minimum Array End.js](./3133%20Minimum%20Array%20End.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-array-end/description/
 */

/**
 * @param {number} n
 * @param {number} x
 * @return {number}
 */
function minEnd(n, x) {
    --n;
    let ans = BigInt(x);
    for(let i = 0; i < 31; ++i){
        if (x >> i & 1 ^ 1) {
            ans |= BigInt(n & 1) << BigInt(i);
            n >>= 1;
        }
    }
    ans |= BigInt(n) << BigInt(31);
    return Number(ans);
}
```

### Go

> 源码：[3133 Minimum Array End.go](./3133%20Minimum%20Array%20End.go)

```go
// @desc see:https://leetcode.com/problems/minimum-array-end/description/

func minEnd(n int, x int) (ans int64) {
	n--
	ans = int64(x)
	for i := 0; i < 31; i++ {
		if x>>i&1 == 0 {
			ans |= int64((n & 1) << i)
			n >>= 1
		}
	}
	ans |= int64(n) << 31
	return
}
```

### Rust

> 源码：[3133 Minimum Array End.rs](./3133%20Minimum%20Array%20End.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-array-end/description/

impl Solution {
    pub fn min_end(n: i32, x: i32) -> i64 {
        let mut extra = u64::from(n.cast_unsigned() - 1);
        let mut result = u64::from(x.cast_unsigned());
        let mut processed = 0;

        while extra != 0 {
            processed += (result >> processed).trailing_ones();

            let zeroes = (result >> processed).trailing_zeros();

            result |= (extra & u64::unbounded_shl(1, zeroes).wrapping_sub(1)) << processed;
            extra = u64::unbounded_shr(extra, zeroes);
            processed += zeroes;
        }

        result.cast_signed()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3133](https://leetcode.cn/problems/minimum-array-end/description/) · [LeetCode #3133](https://leetcode.com/problems/minimum-array-end/description/)。
