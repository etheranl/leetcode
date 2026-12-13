# [2429. 最小异或 (Minimize XOR)](https://leetcode.cn/problems/minimize-xor/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`位运算`
>
> [力扣中文题面](https://leetcode.cn/problems/minimize-xor/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimize-xor/description/) | 源码：[JavaScript](./2429%20Minimize%20XOR.js) · [Go](./2429%20Minimize%20XOR.go) · [Rust](./2429%20Minimize%20XOR.rs)

## 题目描述

<p>给你两个正整数 <code>num1</code> 和 <code>num2</code> ，找出满足下述条件的正整数 <code>x</code> ：</p>

<ul>
	<li><code>x</code> 的置位数和 <code>num2</code> 相同，且</li>
	<li><code>x XOR num1</code> 的值 <strong>最小</strong></li>
</ul>

<p>注意 <code>XOR</code> 是按位异或运算。</p>

<p>返回整数<em> </em><code>x</code> 。题目保证，对于生成的测试用例， <code>x</code> 是 <strong>唯一确定</strong> 的。</p>

<p>整数的 <strong>置位数</strong> 是其二进制表示中 <code>1</code> 的数目。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>num1 = 3, num2 = 5
<strong>输出：</strong>3
<strong>解释：</strong>
num1 和 num2 的二进制表示分别是 0011 和 0101 。
整数 <strong>3</strong> 的置位数与 num2 相同，且 <code>3 XOR 3 = 0</code> 是最小的。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>num1 = 1, num2 = 12
<strong>输出：</strong>3
<strong>解释：</strong>
num1 和 num2 的二进制表示分别是 0001 和 1100 。
整数 <strong>3</strong> 的置位数与 num2 相同，且 <code>3 XOR 1 = 2</code> 是最小的。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= num1, num2 &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心 + 位运算

> **思考**
>
> $x$ 的置位数必须等于 $\textit{num2}$，并与 $\textit{num1}$ 的异或尽量小，即尽量让 $x$ 在高位上对齐 $\textit{num1}$ 的 $1$。置位数至多 $31$，可按位贪心。
>
> 先从高到低占用 $\textit{num1}$ 已有的 $1$；若名额仍剩，再从低到高填 $\textit{num1}$ 为 $0$ 的位，以免抬高异或结果。

根据题目描述，我们先求出 $\textit{nums2}$ 的置位数 $\textit{cnt}$，然后从高位到低位枚举 $\textit{num1}$ 的每一位，如果该位为 $1$，则将 $x$ 的对应位设为 $1$，并将 $\textit{cnt}$ 减 $1$，直到 $\textit{cnt}$ 为 $0$。如果此时 $\textit{cnt}$ 仍不为 $0$，则从低位开始将 $\textit{num1}$ 的每一位为 $0$ 的位置设为 $1$，并将 $\textit{cnt}$ 减 $1$，直到 $\textit{cnt}$ 为 $0$。

时间复杂度 $O(\log n)$，空间复杂度 $O(1)$。其中 $n$ 为 $\textit{num1}$ 和 $\textit{num2}$ 的最大值。

## Solution Explanation (English)

### Solution 1: Greedy + Bit Manipulation

> **Thinking**
>
> $x$ must have the same popcount as $\textit{num2}$ and minimize $x\oplus \textit{num1}$, so $x$ should reuse $\textit{num1}$'s high $1$-bits. At most $31$ bits, greedy by position works.
>
> First take $\textit{num1}$'s $1$-bits from high to low; if slots remain, fill $\textit{num1}$'s $0$-bits from low to high so the XOR does not grow in high bits.

According to the problem description, we first calculate the number of set bits in $\textit{num2}$, denoted as $\textit{cnt}$. Then, we iterate from the highest to the lowest bit of $\textit{num1}$; if the current bit is $1$, we set the corresponding bit in $x$ to $1$ and decrement $\textit{cnt}$, until $\textit{cnt}$ becomes $0$. If $\textit{cnt}$ is still not $0$, we iterate from the lowest bit upwards, setting positions where $\textit{num1}$ has $0$ to $1$ in $x$, and decrement $\textit{cnt}$ until it reaches $0$.

The time complexity is $O(\log n)$, and the space complexity is $O(1)$, where $n$ is the maximum value of $\textit{num1}$ and $\textit{num2}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数 num1 与 num2"]) --> A["用 lowbit 统计 num2 二进制中 1 的个数 cnt"]
    A --> B["初始化 x = 0，从第 30 位向第 0 位扫描"]
    B --> C{"num1 该位为 1 且 cnt 大于 0?"}
    C -->|"是"| D["置 x 该位为 1 对齐抵消，cnt 减 1"]
    C -->|"否"| E["保留该位为 0"]
    D --> F["若 cnt 仍大于 0，从第 0 位向高位扫描"]
    E --> F
    F --> G["在 num1 为 0 的位置填 1 直至 cnt 归零"]
    G --> Z(["返回最小异或整数 x"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2429 Minimize XOR.js](./2429%20Minimize%20XOR.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimize-xor/description/
 */

/**
 * @param {number} num1
 * @param {number} num2
 * @return {number}
 */
function minimizeXor(num1, num2) {
    let cnt = 0;
    while(num2){
        num2 &= num2 - 1;
        ++cnt;
    }
    let x = 0;
    for(let i = 30; i >= 0 && cnt > 0; --i){
        if (num1 >> i & 1) {
            x |= 1 << i;
            --cnt;
        }
    }
    for(let i = 0; cnt > 0; ++i){
        if (!(num1 >> i & 1)) {
            x |= 1 << i;
            --cnt;
        }
    }
    return x;
}
```

### Go

> 源码：[2429 Minimize XOR.go](./2429%20Minimize%20XOR.go)

```go
// @desc see:https://leetcode.com/problems/minimize-xor/description/

func minimizeXor(num1 int, num2 int) int {
	cnt := bits.OnesCount(uint(num2))
	x := 0
	for i := 30; i >= 0 && cnt > 0; i-- {
		if num1>>i&1 == 1 {
			x |= 1 << i
			cnt--
		}
	}
	for i := 0; cnt > 0; i++ {
		if num1>>i&1 == 0 {
			x |= 1 << i
			cnt--
		}
	}
	return x
}
```

### Rust

> 源码：[2429 Minimize XOR.rs](./2429%20Minimize%20XOR.rs)

```rust
// @desc see:https://leetcode.com/problems/minimize-xor/description/

impl Solution {
    pub fn minimize_xor(num1: i32, mut num2: i32) -> i32 {
        let mut cnt = 0;
        while num2 > 0 {
            num2 -= num2 & -num2;
            cnt += 1;
        }
        let mut x = 0;
        let mut c = cnt;
        for i in (0..=30).rev() {
            if c > 0 && (num1 >> i) & 1 == 1 {
                x |= 1 << i;
                c -= 1;
            }
        }
        for i in 0..=30 {
            if c == 0 {
                break;
            }
            if ((num1 >> i) & 1) == 0 {
                x |= 1 << i;
                c -= 1;
            }
        }
        x
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2429](https://leetcode.cn/problems/minimize-xor/description/) · [LeetCode #2429](https://leetcode.com/problems/minimize-xor/description/)。
