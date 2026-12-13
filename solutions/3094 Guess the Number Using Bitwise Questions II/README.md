# [3094. 使用按位查询猜测数字 II (Guess the Number Using Bitwise Questions II) 🔒](https://leetcode.cn/problems/guess-the-number-using-bitwise-questions-ii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`位运算`、`交互`
>
> [力扣中文题面](https://leetcode.cn/problems/guess-the-number-using-bitwise-questions-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/guess-the-number-using-bitwise-questions-ii/description/) | 源码：[JavaScript](./3094%20Guess%20the%20Number%20Using%20Bitwise%20Questions%20II.js) · [Go](./3094%20Guess%20the%20Number%20Using%20Bitwise%20Questions%20II.go) · [Rust](./3094%20Guess%20the%20Number%20Using%20Bitwise%20Questions%20II.rs)

## 题目描述

<p>你需要找到一个在 <code>0</code> 和&nbsp;<code>2<sup>30</sup> - 1</code>&nbsp;（均包含）之间的数字 <code>n</code>。</p>

<p>有一个预定义的 API <code>int commonBits(int num)</code>&nbsp;能帮助你完成任务。但挑战是每次你调用这个函数，<code>n</code>&nbsp;都会以某种方式改变。但是记住，你需要找到的是<strong>&nbsp;</strong><code>n</code>&nbsp;的 <strong>初始值</strong>。</p>

<p><code>commonBits(int num)</code> 的操作如下：</p>

<ul>
	<li>计算&nbsp;<code>n</code>&nbsp;和&nbsp;<code>num</code>&nbsp;的二进制表示中值相同的二进制位的位的数量&nbsp;<code>count</code>。</li>
	<li><code>n = n XOR num</code></li>
	<li>返回&nbsp;<code>count</code>。</li>
</ul>

<p>返回数字&nbsp;<code>n</code>。</p>

<p><strong>注意：</strong>在这个世界中，所有数字都在&nbsp;<code>0</code>&nbsp;和&nbsp;<code>2<sup>30</sup> - 1</code>&nbsp;之间（均包含），因此在计算公共二进制位时，我们只看那些数字的前 30 个二进制位。</p>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>0 &lt;= n &lt;= 2<sup>30</sup> - 1</code></li>
	<li><code>0 &lt;= num &lt;= 2<sup>30</sup> - 1</code></li>
	<li>如果你查询的&nbsp;<code>num</code>&nbsp;超出了给定的范围，输出将会是不可靠的。</li>
</ul>

## 解题思路（中文）

### 方法一：位运算

> **思考**
>
> $\texttt{commonBits}(x)$ 先把 $n$ 异或上 $x$，再返回与 $n$ 的公共 $1$ 个数。每次询问会永久改写 $n$。
>
> 对同一 $x$ 询问两次，第二次把 $n$ 变回原值。比较两次返回值可知该位在异或前是否为 $1$：先变大说明原来是 $1$。
>
> 对每一位询问 $1\ll i$ 两次，按两次计数的大小关系置位。

根据题目描述，我们观察到：

- 如果我们对同一个数调用两次 `commonBits` 函数，那么 $n$ 的值将不会发生变化。
- 如果我们调用 `commonBits(1 << i)`，那么 $n$ 的第 $i$ 位将会被翻转，即 $n$ 的第 $i$ 位为 $1$ 时，调用后变为 $0$，反之亦然。

因此，对于每一位 $i$，我们可以调用 `commonBits(1 << i)` 两次，分别记为 `count1` 和 `count2`，如果 `count1 > count2`，那么说明 $n$ 的第 $i$ 位为 $1$，否则为 $0$。

时间复杂度 $O(\log n)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Bit Manipulation

> **Thinking**
>
> $\texttt{commonBits}(x)$ XORs $n$ with $x$ and then returns the number of shared $1$-bits. Each query permanently changes $n$.
>
> Querying the same $x$ twice restores $n$. Comparing the two answers tells whether that bit was originally $1$: a decrease on the second call means it started as $1$.
>
> For every bit we query $1\ll i$ twice and set the bit when the first count is larger.

Based on the problem description, we observe that:

- If we call the `commonBits` function twice with the same number, the value of $n$ will not change.
- If we call `commonBits(1 << i)`, the $i$-th bit of $n$ will be flipped, i.e., if the $i$-th bit of $n$ is $1$, it will become $0$ after the call, and vice versa.

Therefore, for each bit $i$, we can call `commonBits(1 << i)` twice, denoted as `count1` and `count2` respectively. If `count1 > count2`, it means the $i$-th bit of $n$ is $1$, otherwise it is $0$.

The time complexity is $O(\log n)$, and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["交互接口 commonBits"]) --> A["初始化结果 result = 0 与 bitMask = 1"]
    A --> B["循环枚举第 0 到 29 位"]
    B --> C["连续两次调用 commonBits(bitMask)"]
    C --> D{"首次返回值 大于 第二次?"}
    D -->|"是"| E["说明原位为 1, result 按位或 bitMask"]
    D -->|"否"| F["说明原位为 0, 保持不变"]
    E --> G["bitMask 左移一位"]
    F --> G
    G --> Z(["返回还原数字 result"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3094 Guess the Number Using Bitwise Questions II.js](./3094%20Guess%20the%20Number%20Using%20Bitwise%20Questions%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/guess-the-number-using-bitwise-questions-ii/description/
 */

/**
 * Definition of commonBits API.
 * @param {number} num
 * @return {integer}
 * var commonBits = function(num) {}
 */
var findNumber = function() {
  let result = 0;

  for (let bitMask = 1; bitMask < 1073741824; bitMask <<= 1) {
    if (commonBits(bitMask) > commonBits(bitMask)) {
      result |= bitMask;
    }
  }

  return result;
};
```

### Go

> 源码：[3094 Guess the Number Using Bitwise Questions II.go](./3094%20Guess%20the%20Number%20Using%20Bitwise%20Questions%20II.go)

```go
// @desc see:https://leetcode.com/problems/guess-the-number-using-bitwise-questions-ii/description/

/**
 * Definition of commonBits API.
 * func commonBits(num int) int;
 */

func findNumber() (n int) {
	for i := 0; i < 32; i++ {
		count1 := commonBits(1 << i)
		count2 := commonBits(1 << i)
		if count1 > count2 {
			n |= 1 << i
		}
	}
	return
}
```

### Rust

> 源码：[3094 Guess the Number Using Bitwise Questions II.rs](./3094%20Guess%20the%20Number%20Using%20Bitwise%20Questions%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/guess-the-number-using-bitwise-questions-ii/description/

// Interactive API provided by the LeetCode judge.
fn common_bits(_num: i32) -> i32 {
    0
}

impl Solution {
    pub fn find_number() -> i32 {
        let mut n = 0;
        for i in 0..30 {
            let count1 = common_bits(1 << i);
            let count2 = common_bits(1 << i);
            if count1 > count2 {
                n |= 1 << i;
            }
        }
        n
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- 题目来源：[力扣中文 #3094](https://leetcode.cn/problems/guess-the-number-using-bitwise-questions-ii/description/) · [LeetCode #3094](https://leetcode.com/problems/guess-the-number-using-bitwise-questions-ii/description/)。
