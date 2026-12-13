# [371. 两整数之和 (Sum of Two Integers)](https://leetcode.cn/problems/sum-of-two-integers/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`位运算`、`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/sum-of-two-integers/description/) · [LeetCode 英文题面](https://leetcode.com/problems/sum-of-two-integers/description/) | 源码：[JavaScript](./371%20Sum%20of%20Two%20Integers.js) · [Go](./371%20Sum%20of%20Two%20Integers.go) · [Rust](./371%20Sum%20of%20Two%20Integers.rs)

## 题目描述

<p>给你两个整数 <code>a</code> 和 <code>b</code> ，<strong>不使用 </strong>运算符&nbsp;<code>+</code> 和&nbsp;<code>-</code>&nbsp;​​​​​​​，计算并返回两整数之和。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>a = 1, b = 2
<strong>输出：</strong>3
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>a = 2, b = 3
<strong>输出：</strong>5
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>-1000 &lt;= a, b &lt;= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一：位运算

> **思考**
>
> 不用加减号求两整数之和。按位：无进位和为异或，进位为与再左移。重复直到进位为零。
>
> Python 整数无限长，先与 `0xFFFFFFFF` 截到 $32$ 位；循环中同样掩码。结果若符号位为 $1$ 则按补码还原为负。

两数字的二进制形式 a,b ，求和 s = a + b ，a(i)、b(i) 分别表示 a、b 的第 i 个二进制位。一共有 4 种情况：

| a(i) | b(i) | 不进位的和 | 进位 |
| ---- | ---- | ---------- | ---- |
| 0    | 0    | 0          | 0    |
| 0    | 1    | 1          | 0    |
| 1    | 0    | 1          | 0    |
| 1    | 1    | 0          | 1    |

观察可以发现，“不进位的和”与“异或运算”有相同规律，而进位则与“与”运算规律相同，并且需要左移一位。

- 对两数进行按位 `^` 异或运算，得到不进位的和；
- 对两数进行按位 `&` 与运算，然后左移一位，得到进位；
- 问题转换为求：“不进位的数 + 进位” 之和；
- 循环，直至进位为 0，返回不进位的数即可（也可以用递归实现）。

时间复杂度 $O(\log n)$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Add without `+`/`-`. Bitwise: the sum without carry is XOR, the carry is AND shifted left. Repeat until the carry vanishes.
>
> Python ints are unbounded, so mask with `0xFFFFFFFF` to $32$ bits. If the sign bit is set, convert two’s complement back to a negative.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入两整数 a 与 b"]) --> A{"进位 b 是否不为 0?"}
    A -->|"是"| B["计算进位 carry = (a & b) 左移 1 位"]
    B --> C["计算无进位和 a = a ^ b"]
    C --> D["更新 b = carry 并继续循环"]
    D --> A
    A -->|"否"| Z(["返回结果 a"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[371 Sum of Two Integers.js](./371%20Sum%20of%20Two%20Integers.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/sum-of-two-integers/description/
 */

/**
 * @param {number} a
 * @param {number} b
 * @return {number}
 */
var getSum = function (a, b) {
  while (b !== 0) {
    const carry = (a & b) << 1;
    a ^= b;
    b = carry;
  }
  return a;
};
```

### Go

> 源码：[371 Sum of Two Integers.go](./371%20Sum%20of%20Two%20Integers.go)

```go
// @desc see:https://leetcode.com/problems/sum-of-two-integers/description/

func getSum(a int, b int) int {
	for b != 0 {
		s := a ^ b
		b = (a & b) << 1
		a = s
	}
	return a
}
```

### Rust

> 源码：[371 Sum of Two Integers.rs](./371%20Sum%20of%20Two%20Integers.rs)

```rust
// @desc see:https://leetcode.com/problems/sum-of-two-integers/description/

impl Solution {
    pub fn get_sum(a: i32, b: i32) -> i32 {
        let (mut a, mut b) = (a, b);

        while b != 0 {
            let sum = a ^ b;
            let carry = (a & b) << 1;

            a = sum;
            b = carry;
        }

        a
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #371](https://leetcode.cn/problems/sum-of-two-integers/description/) · [LeetCode #371](https://leetcode.com/problems/sum-of-two-integers/description/)。
