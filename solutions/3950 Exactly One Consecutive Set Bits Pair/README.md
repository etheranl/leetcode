# [3950. 恰好一对连续置位 (Exactly One Consecutive Set Bits Pair)](https://leetcode.cn/problems/exactly-one-consecutive-set-bits-pair/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`位运算`
>
> [力扣中文题面](https://leetcode.cn/problems/exactly-one-consecutive-set-bits-pair/description/) · [LeetCode 英文题面](https://leetcode.com/problems/exactly-one-consecutive-set-bits-pair/description/) | 源码：[JavaScript](./3950%20Exactly%20One%20Consecutive%20Set%20Bits%20Pair.js) · [Go](./3950%20Exactly%20One%20Consecutive%20Set%20Bits%20Pair.go) · [Rust](./3950%20Exactly%20One%20Consecutive%20Set%20Bits%20Pair.rs)

## 题目描述

<p>给你一个整数 <code>n</code> 。</p>

<p>如果其二进制表示中 <strong>恰好 </strong>仅包含 <strong>一对</strong> <strong>相邻的置位</strong> ，则返回 <code>true</code> ，否则返回 <code>false</code> 。</p>
整数中的 <strong>置位</strong> 是指其 <strong>二进制</strong> 表示中的 <code>1</code> 。

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 6</span></p>

<p><strong>输出：</strong> <span class="example-io">true</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>6 的二进制表示为 <code>110</code> 。</li>
	<li>恰好存在一对相邻的置位（<code>"11"</code>）。因此，答案为 <code>true</code> 。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 5</span></p>

<p><strong>输出：</strong> <span class="example-io">false</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>5 的二进制表示为 <code>101</code> 。</li>
	<li>不存在相邻的置位。因此，答案为 <code>false</code> 。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>0 &lt;= n &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 只需判断二进制表示中相邻两个 $1$ 是否恰好出现一次。从低位向高位取出 $\textit{cur}$，与上一位 $\textit{pre}$ 比较：两者都为 $1$ 则记一次，若已记过则失败。
>
> 扫完后 $\textit{vis}$ 为真当且仅当恰好一对连续置位。 $n\le 10^5$，位数很少。

我们用一个变量 $\textit{pre}$ 记录上一个位的数字，初始时 $\textit{pre} = 0$，用另一个变量 $\textit{vis}$ 记录是否已经找到一对连续置位，初始时 $\textit{vis} = \textit{false}$。

遍历 $n$ 的每个二进制位，记当前二进制位为 $\textit{cur}$。如果 $\textit{pre} = \textit{cur} = 1$，此时如果 $\textit{vis} = \textit{true}$，说明存在多对连续置位，直接返回 $\textit{false}$，否则我们将 $\textit{vis}$ 置为 $\textit{true}$。然后我们更新 $\textit{pre} = \textit{cur}$，继续遍历下个二进制位。

遍历结束后，如果 $\textit{vis} = \textit{true}$，返回 $\textit{true}$，否则返回 $\textit{false}$。

时间复杂度 $O(\log n)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> We only need the binary representation to contain adjacent ones exactly once. Peel $\textit{cur}$ from the low bit and compare it with $\textit{pre}$: both one records a pair, and a second pair fails.
>
> After the scan $\textit{vis}$ is true iff exactly one consecutive-ones pair occurred. $n\le 10^5$, so there are few bits.

We use a variable $\textit{pre}$ to record the digit of the previous bit, initialized to $\textit{pre} = 0$, and another variable $\textit{vis}$ to record whether a pair of consecutive set bits has already been found, initialized to $\textit{vis} = \textit{false}$.

Iterate through each binary bit of $n$, and denote the current binary bit as $\textit{cur}$. If $\textit{pre} = \textit{cur} = 1$, and if $\textit{vis} = \textit{true}$ at this moment, it indicates that there are multiple pairs of consecutive set bits, so we directly return $\textit{false}$. Otherwise, we set $\textit{vis}$ to $\textit{true}$. Then, we update $\textit{pre} = \textit{cur}$ and continue to iterate through the next binary bit.

After the iteration ends, if $\textit{vis} = \textit{true}$, return $\textit{true}$; otherwise, return $\textit{false}$.

The time complexity is $O(\log n)$, and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数 n"]) --> A["初始化上一位 pre=0 与标记 vis=false"]
    A --> B{"n 是否大于 0?"}
    B -->|"是"| C["取最低位 cur = n & 1 并右移 n"]
    C --> D{"pre 与 cur 同为 1?"}
    D -->|"是且 vis 已为真"| E(["直接返回 false"])
    D -->|"是且 vis 为假"| F["置 vis=true 并令 pre=cur"]
    D -->|"否"| G["仅更新 pre=cur"]
    F --> B
    G --> B
    B -->|"循环结束"| Z(["返回 vis"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3950 Exactly One Consecutive Set Bits Pair.js](./3950%20Exactly%20One%20Consecutive%20Set%20Bits%20Pair.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/exactly-one-consecutive-set-bits-pair/description/
 */

/**
 * @param {number} n
 * @return {boolean}
 */
function consecutiveSetBits(n) {
    let vis = false;
    for(let pre = 0; n > 0; n >>= 1){
        const cur = n & 1;
        if (pre === cur && cur === 1) {
            if (vis) {
                return false;
            }
            vis = true;
        }
        pre = cur;
    }
    return vis;
}
```

### Go

> 源码：[3950 Exactly One Consecutive Set Bits Pair.go](./3950%20Exactly%20One%20Consecutive%20Set%20Bits%20Pair.go)

```go
// @desc see:https://leetcode.com/problems/exactly-one-consecutive-set-bits-pair/description/

func consecutiveSetBits(n int) bool {
	vis := false
	for pre := 0; n > 0; n >>= 1 {
		cur := n & 1
		if pre == cur && cur == 1 {
			if vis {
				return false
			}
			vis = true
		}
		pre = cur
	}
	return vis
}
```

### Rust

> 源码：[3950 Exactly One Consecutive Set Bits Pair.rs](./3950%20Exactly%20One%20Consecutive%20Set%20Bits%20Pair.rs)

```rust
// @desc see:https://leetcode.com/problems/exactly-one-consecutive-set-bits-pair/description/

impl Solution {
    pub fn consecutive_set_bits(n: i32) -> bool {
        (n & (n >> 1)).cast_unsigned().is_power_of_two()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3950](https://leetcode.cn/problems/exactly-one-consecutive-set-bits-pair/description/) · [LeetCode #3950](https://leetcode.com/problems/exactly-one-consecutive-set-bits-pair/description/)。
