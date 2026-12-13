# [3064. 使用按位查询猜测数字 I (Guess the Number Using Bitwise Questions I) 🔒](https://leetcode.cn/problems/guess-the-number-using-bitwise-questions-i/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`位运算`、`交互`
>
> [力扣中文题面](https://leetcode.cn/problems/guess-the-number-using-bitwise-questions-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/guess-the-number-using-bitwise-questions-i/description/) | 源码：[JavaScript](./3064%20Guess%20the%20Number%20Using%20Bitwise%20Questions%20I.js) · [Go](./3064%20Guess%20the%20Number%20Using%20Bitwise%20Questions%20I.go) · [Rust](./3064%20Guess%20the%20Number%20Using%20Bitwise%20Questions%20I.rs)

## 题目描述

<p>你需要找到一个数字&nbsp;<code>n</code>。</p>

<p>这里有一个预定义的 API&nbsp;<code>int commonSetBits(int num)</code>，它返回&nbsp;<code>n</code> 和 <code>num</code> 在二进制表示的同一位置上都是 1 的位数。换句话说，它返回&nbsp;<code>n &amp; num</code>&nbsp;的 <span data-keyword="set-bit">设置位</span> 数量，其中&nbsp;<code>&amp;</code>&nbsp;是按位&nbsp;<code>AND</code>&nbsp;运算符。</p>

<p>返回数字&nbsp;<code>n</code>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>n = 31

<strong>输出：</strong>31

<strong>解释：</strong>能够证明使用给定的 API 找到 31 是可能的。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>n = 33

<strong>输出：</strong>33

<strong>解释：</strong>能够证明使用给定的 API 找到 33 是可能的。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 2<sup>30</sup> - 1</code></li>
	<li><code>0 &lt;= num &lt;= 2<sup>30</sup> - 1</code></li>
	<li>如果你查询的&nbsp;<code>num</code>&nbsp;超出了给定的范围，输出就不可靠。</li>
</ul>

## 解题思路（中文）

### 方法一：枚举

> **思考**
>
> $\texttt{commonSetBits}(x)$ 返回 $n$ 与 $x$ 的公共 $1$ 位数。 $n < 2^{30}$，可逐位询问。
>
> 对 $x=2^i$，返回值非零当且仅当 $n$ 的第 $i$ 位为 $1$。
>
> 枚举 $32$ 位，把询问为真的位或进答案。

我们可以枚举 $2$ 的幂次方，然后调用 `commonSetBits` 方法，如果返回值大于 $0$，则说明 $n$ 的二进制表示中的对应位是 $1$。

时间复杂度 $O(\log n)$，空间复杂度 $O(1)$。本题中 $n \le 2^{30}$。

## Solution Explanation (English)

### Solution 1: Enumeration

> **Thinking**
>
> $\texttt{commonSetBits}(x)$ is the number of $1$-bits shared by $n$ and $x$. $n < 2^{30}$, so we may query bit by bit.
>
> For $x=2^i$ the result is nonzero iff bit $i$ of $n$ is set.
>
> We try $32$ powers of two and OR in every bit that answers true.

We can enumerate the powers of 2, and then call the `commonSetBits` method. If the return value is greater than 0, it means that the corresponding bit in the binary representation of `n` is 1.

The time complexity is $O(\log n)$, and the space complexity is $O(1)$, where $n \le 2^{30}$ in this problem.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["开始猜测隐藏数字"]) --> A["初始化 n = 0, 比特位 i = 0"]
    A --> B["调用交互接口 commonSetBits(1 左移 i)"]
    B --> C{"返回值大于 0?"}
    C -->|"是"| D["将第 i 位置 1: n = n 按位或 (1 左移 i)"]
    C -->|"否"| E["保持第 i 位为 0"]
    D --> F["i 加 1, 检查是否小于 32"]
    E --> F
    F -->|"是"| B
    F -->|"否"| Z(["返回还原后的 n"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3064 Guess the Number Using Bitwise Questions I.js](./3064%20Guess%20the%20Number%20Using%20Bitwise%20Questions%20I.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/guess-the-number-using-bitwise-questions-i/description/
 */

function findNumber() {
    let n = 0;
    for(let i = 0; i < 32; ++i){
        if (commonSetBits(1 << i)) {
            n |= 1 << i;
        }
    }
    return n;
}
```

### Go

> 源码：[3064 Guess the Number Using Bitwise Questions I.go](./3064%20Guess%20the%20Number%20Using%20Bitwise%20Questions%20I.go)

```go
// @desc see:https://leetcode.com/problems/guess-the-number-using-bitwise-questions-i/description/

/**
 * Definition of commonSetBits API.
 * func commonSetBits(num int) int;
 */

func findNumber() (n int) {
	for i := 0; i < 32; i++ {
		if commonSetBits(1<<i) > 0 {
			n |= 1 << i
		}
	}
	return
}
```

### Rust

> 源码：[3064 Guess the Number Using Bitwise Questions I.rs](./3064%20Guess%20the%20Number%20Using%20Bitwise%20Questions%20I.rs)

```rust
// @desc see:https://leetcode.com/problems/guess-the-number-using-bitwise-questions-i/description/

fn common_set_bits(_num: i32) -> i32 {
    0
}

impl Solution {
    pub fn find_number() -> i32 {
        let mut n = 0i32;
        for i in 0..31 {
            if common_set_bits(1 << i) > 0 {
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
- 题目来源：[力扣中文 #3064](https://leetcode.cn/problems/guess-the-number-using-bitwise-questions-i/description/) · [LeetCode #3064](https://leetcode.com/problems/guess-the-number-using-bitwise-questions-i/description/)。
