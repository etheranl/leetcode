# [1318. 或运算的最小翻转次数 (Minimum Flips to Make a OR b Equal to c)](https://leetcode.cn/problems/minimum-flips-to-make-a-or-b-equal-to-c/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`位运算`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-flips-to-make-a-or-b-equal-to-c/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-flips-to-make-a-or-b-equal-to-c/description/) | 源码：[JavaScript](./1318%20Minimum%20Flips%20to%20Make%20a%20OR%20b%20Equal%20to%20c.js) · [Go](./1318%20Minimum%20Flips%20to%20Make%20a%20OR%20b%20Equal%20to%20c.go) · [Rust](./1318%20Minimum%20Flips%20to%20Make%20a%20OR%20b%20Equal%20to%20c.rs)

## 题目描述

<p>给你三个正整数&nbsp;<code>a</code>、<code>b</code> 和 <code>c</code>。</p>

<p>你可以对 <code>a</code> 和 <code>b</code>&nbsp;的二进制表示进行位翻转操作，返回能够使按位或运算&nbsp; &nbsp;<code>a</code> OR <code>b</code> == <code>c</code>&nbsp;&nbsp;成立的最小翻转次数。</p>

<p>「位翻转操作」是指将一个数的二进制表示任何单个位上的 1 变成 0 或者 0 变成 1 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/sample_3_1676.png" style="height: 87px; width: 260px;"></p>

<pre><strong>输入：</strong>a = 2, b = 6, c = 5
<strong>输出：</strong>3
<strong>解释：</strong>翻转后 a = 1 , b = 4 , c = 5 使得 <code>a</code> OR <code>b</code> == <code>c</code></pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>a = 4, b = 2, c = 7
<strong>输出：</strong>1
</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>a = 1, b = 2, c = 3
<strong>输出：</strong>0
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= a &lt;= 10^9</code></li>
	<li><code>1 &lt;= b&nbsp;&lt;= 10^9</code></li>
	<li><code>1 &lt;= c&nbsp;&lt;= 10^9</code></li>
</ul>

## 解题思路（中文）

### 方法一：位运算

> **思考**
>
> 按位或等于 $c$ 的最少翻转。位与位独立，不必枚举整数。对每一位：若 $c$ 该位为 $0$，则 $a$、 $b$ 中每一个 $1$ 都要翻掉；若为 $1$，则仅当 $a$、 $b$ 该位都为 $0$ 时需要翻一次。累加 $32$ 位即可。

我们可以枚举 $a$, $b$, $c$ 的二进制表示的每一位，分别记为 $x$, $y$, $z$。如果 $x$ 和 $y$ 的按位或运算结果与 $z$ 不同，此时我们判断 $x$ 和 $y$ 是否都是 $1$，如果是，则需要翻转两次，否则只需要翻转一次。我们将所有需要翻转的次数累加即可。

时间复杂度 $O(\log M)$，空间复杂度 $O(1)$。其中 $M$ 是题目中数字的最大值。

## Solution Explanation (English)

### Solution 1: Bit Manipulation

> **Thinking**
>
> We want the fewest bit flips so that $a\lor b=c$. Bits are independent, so we never search over integers. If $c$'s bit is $0$, every $1$ in $a$ or $b$ must flip; if it is $1$, we flip once only when both bits are $0$. Summing over $32$ bits is enough.

We can enumerate each bit of the binary representation of $a$, $b$, and $c$, denoted as $x$, $y$, and $z$ respectively. If the bitwise OR operation result of $x$ and $y$ is different from $z$, we then check if both $x$ and $y$ are $1$. If so, we need to flip twice, otherwise, we only need to flip once. We accumulate all the required flip times.

The time complexity is $O(\log M)$, and the space complexity is $O(1)$, where $M$ is the maximum value of the numbers in the problem.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数 a, b, c"]) --> A["初始化 ans = 0, 遍历比特位 i = 0..31"]
    A --> B["提取三数第 i 位 x, y, z"]
    B --> C{"z = 0?"}
    C -->|"是"| D["需把 x, y 中的 1 全清零, ans += x + y"]
    C -->|"否"| E{"x + y = 0?"}
    E -->|"是"| F["ans 加 1"]
    E -->|"否"| G["无需翻转"]
    D --> Z(["32 位遍历结束返回 ans"])
    F --> Z
    G --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1318 Minimum Flips to Make a OR b Equal to c.js](./1318%20Minimum%20Flips%20to%20Make%20a%20OR%20b%20Equal%20to%20c.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-flips-to-make-a-or-b-equal-to-c/description/
 */

/**
 * @param {number} a
 * @param {number} b
 * @param {number} c
 * @return {number}
 */
function minFlips(a, b, c) {
    let ans = 0;
    for(let i = 0; i < 32; ++i){
        const [x, y, z] = [
            a >> i & 1,
            b >> i & 1,
            c >> i & 1
        ];
        ans += z === 0 ? x + y : x + y === 0 ? 1 : 0;
    }
    return ans;
}
```

### Go

> 源码：[1318 Minimum Flips to Make a OR b Equal to c.go](./1318%20Minimum%20Flips%20to%20Make%20a%20OR%20b%20Equal%20to%20c.go)

```go
// @desc see:https://leetcode.com/problems/minimum-flips-to-make-a-or-b-equal-to-c/description/

func minFlips(a int, b int, c int) (ans int) {
	for i := 0; i < 32; i++ {
		x, y, z := a>>i&1, b>>i&1, c>>i&1
		if z == 0 {
			ans += x + y
		} else if x == 0 && y == 0 {
			ans++
		}
	}
	return
}
```

### Rust

> 源码：[1318 Minimum Flips to Make a OR b Equal to c.rs](./1318%20Minimum%20Flips%20to%20Make%20a%20OR%20b%20Equal%20to%20c.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-flips-to-make-a-or-b-equal-to-c/description/

impl Solution {
    pub fn min_flips(a: i32, b: i32, c: i32) -> i32 {
        let different = (a | b) ^ c;
        let one_to_zero = a & b & !c;

        (different.count_ones() + one_to_zero.count_ones()) as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1318](https://leetcode.cn/problems/minimum-flips-to-make-a-or-b-equal-to-c/description/) · [LeetCode #1318](https://leetcode.com/problems/minimum-flips-to-make-a-or-b-equal-to-c/description/)。
