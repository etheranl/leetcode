# [1137. 第 N 个泰波那契数 (N-th Tribonacci Number)](https://leetcode.cn/problems/n-th-tribonacci-number/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`记忆化`、`数学`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/n-th-tribonacci-number/description/) · [LeetCode 英文题面](https://leetcode.com/problems/n-th-tribonacci-number/description/) | 源码：[JavaScript](./1137%20N-th%20Tribonacci%20Number.js) · [Go](./1137%20N-th%20Tribonacci%20Number.go) · [Rust](./1137%20N-th%20Tribonacci%20Number.rs)

## 题目描述

<p>泰波那契序列&nbsp;T<sub>n</sub>&nbsp;定义如下：&nbsp;</p>

<p>T<sub>0</sub> = 0, T<sub>1</sub> = 1, T<sub>2</sub> = 1, 且在 n &gt;= 0&nbsp;的条件下 T<sub>n+3</sub> = T<sub>n</sub> + T<sub>n+1</sub> + T<sub>n+2</sub></p>

<p>给你整数&nbsp;<code>n</code>，请返回第 n 个泰波那契数&nbsp;T<sub>n </sub>的值。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>n = 4
<strong>输出：</strong>4
<strong>解释：</strong>
T_3 = 0 + 1 + 1 = 2
T_4 = 1 + 1 + 2 = 4
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>n = 25
<strong>输出：</strong>1389537
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>0 &lt;= n &lt;= 37</code></li>
	<li>答案保证是一个 32 位整数，即&nbsp;<code>answer &lt;= 2^31 - 1</code>。</li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 泰波那契由三项递推定义， $n\le 37$ 时线性递推足够。用三个变量滚动保存最近三项，循环 $n$ 次后返回第一项，空间为常数。

根据题目中给出的递推式，我们可以使用动态规划求解。

我们定义三个变量 $a$, $b$, $c$，分别表示 $T_{n-3}$, $T_{n-2}$, $T_{n-1}$，初始值分别为 $0$, $1$, $1$。

然后从 $n$ 减小到 $0$，每次更新 $a$, $b$, $c$ 的值，直到 $n$ 为 $0$ 时，答案即为 $a$。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为给定的整数。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> Tribonacci is a three-term recurrence. With $n\le 37$, a linear scan is enough. Three rolling variables hold the last terms; after $n$ updates the first variable is $T_n$, using constant extra space.

According to the recurrence relation given in the problem, we can use dynamic programming to solve it.

We define three variables $a$, $b$, $c$ to represent $T_{n-3}$, $T_{n-2}$, $T_{n-1}$, respectively, with initial values of $0$, $1$, $1$.

Then we decrease $n$ to $0$, updating the values of $a$, $b$, $c$ each time, until $n$ is $0$, at which point the answer is $a$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the given integer.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数 n"]) --> A["初始化三连变量 a=0, b=1, c=1"]
    A --> B{"n 大于 0?"}
    B -->|"是"| C["计算 d = a + b + c 并 n 减 1"]
    C --> D["滚动更新 a=b, b=c, c=d"]
    D --> B
    B -->|"否"| Z(["返回第 n 项 a"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1137 N-th Tribonacci Number.js](./1137%20N-th%20Tribonacci%20Number.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/n-th-tribonacci-number/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
var tribonacci = function (n) {
    let a = 0;
    let b = 1;
    let c = 1;
    while (n--) {
        let d = a + b + c;
        a = b;
        b = c;
        c = d;
    }
    return a;
};
```

### Go

> 源码：[1137 N-th Tribonacci Number.go](./1137%20N-th%20Tribonacci%20Number.go)

```go
// @desc see:https://leetcode.com/problems/n-th-tribonacci-number/description/

func tribonacci(n int) int {
	a, b, c := 0, 1, 1
	for i := 0; i < n; i++ {
		a, b, c = b, c, a+b+c
	}
	return a
}
```

### Rust

> 源码：[1137 N-th Tribonacci Number.rs](./1137%20N-th%20Tribonacci%20Number.rs)

```rust
// @desc see:https://leetcode.com/problems/n-th-tribonacci-number/description/

type Matrix = ((u32, u32, u32), (u32, u32, u32), (u32, u32, u32));

impl Solution {
    fn matrix_multiply(lhs: Matrix, rhs: Matrix) -> Matrix {
        (
            (
                (lhs.0.0 * rhs.0.0 + lhs.0.1 * rhs.1.0 + lhs.0.2 * rhs.2.0),
                (lhs.0.0 * rhs.0.1 + lhs.0.1 * rhs.1.1 + lhs.0.2 * rhs.2.1),
                (lhs.0.0 * rhs.0.2 + lhs.0.1 * rhs.1.2 + lhs.0.2 * rhs.2.2),
            ),
            (
                (lhs.1.0 * rhs.0.0 + lhs.1.1 * rhs.1.0 + lhs.1.2 * rhs.2.0),
                (lhs.1.0 * rhs.0.1 + lhs.1.1 * rhs.1.1 + lhs.1.2 * rhs.2.1),
                (lhs.1.0 * rhs.0.2 + lhs.1.1 * rhs.1.2 + lhs.1.2 * rhs.2.2),
            ),
            (
                (lhs.2.0 * rhs.0.0 + lhs.2.1 * rhs.1.0 + lhs.2.2 * rhs.2.0),
                (lhs.2.0 * rhs.0.1 + lhs.2.1 * rhs.1.1 + lhs.2.2 * rhs.2.1),
                (lhs.2.0 * rhs.0.2 + lhs.2.1 * rhs.1.2 + lhs.2.2 * rhs.2.2),
            ),
        )
    }

    fn get_matrix(n: u32) -> Matrix {
        let matrix = ((0, 1, 0), (0, 0, 1), (1, 1, 1));

        match n {
            0 => ((1, 0, 0), (0, 1, 0), (0, 1, 0)),
            1 => matrix,
            n => {
                let mut result = matrix;
                let mut probe = 1 << (30 - n.leading_zeros());

                loop {
                    result = Self::matrix_multiply(result, result);

                    if n & probe != 0 {
                        result = Self::matrix_multiply(result, matrix);
                    }

                    probe >>= 1;

                    if probe == 0 {
                        break;
                    }
                }

                result
            }
        }
    }

    pub fn tribonacci(n: i32) -> i32 {
        let matrix = Self::get_matrix(n.cast_unsigned());

        (matrix.0.1 + matrix.0.2) as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1137](https://leetcode.cn/problems/n-th-tribonacci-number/description/) · [LeetCode #1137](https://leetcode.com/problems/n-th-tribonacci-number/description/)。
