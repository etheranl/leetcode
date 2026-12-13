# [509. 斐波那契数 (Fibonacci Number)](https://leetcode.cn/problems/fibonacci-number/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`递归`、`记忆化`、`数学`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/fibonacci-number/description/) · [LeetCode 英文题面](https://leetcode.com/problems/fibonacci-number/description/) | 源码：[JavaScript](./509%20Fibonacci%20Number.js) · [Go](./509%20Fibonacci%20Number.go) · [Rust](./509%20Fibonacci%20Number.rs)

## 题目描述

<p><strong>斐波那契数</strong>&nbsp;（通常用&nbsp;<code>F(n)</code> 表示）形成的序列称为 <strong>斐波那契数列</strong> 。该数列由&nbsp;<code>0</code> 和 <code>1</code> 开始，后面的每一项数字都是前面两项数字的和。也就是：</p>

<pre>
F(0) = 0，F(1)&nbsp;= 1
F(n) = F(n - 1) + F(n - 2)，其中 n &gt; 1
</pre>

<p>给定&nbsp;<code>n</code> ，请计算 <code>F(n)</code> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>n = 2
<strong>输出：</strong>1
<strong>解释：</strong>F(2) = F(1) + F(0) = 1 + 0 = 1
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>n = 3
<strong>输出：</strong>2
<strong>解释：</strong>F(3) = F(2) + F(1) = 1 + 1 = 2
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>n = 4
<strong>输出：</strong>3
<strong>解释：</strong>F(4) = F(3) + F(2) = 2 + 1 = 3
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>0 &lt;= n &lt;= 30</code></li>
</ul>

## 解题思路（中文）

### 方法一：递推

> **思考**
>
> 斐波那契满足 $F_n = F_{n-1} + F_{n-2}$。直接递归会重复计算同一子问题； $n \le 30$ 虽小，仍宜改成递推。
>
> 用两个变量滚动保存相邻两项，迭代 $n$ 次即可得到 $F_n$，时间和空间均为线性与常数。

我们定义两个变量 $a$ 和 $b$，初始时 $a = 0$, $b = 1$。

接下来，我们进行 $n$ 次循环，每次循环中，我们将 $a$ 和 $b$ 的值分别更新为 $b$ 和 $a + b$。

最后，返回 $a$ 即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为题目给定的整数 $n$。

## Solution Explanation (English)

### Solution 1: Recurrence

> **Thinking**
>
> Fibonacci obeys $F_n = F_{n-1} + F_{n-2}$. Naive recursion recomputes the same subproblems. Even though $n \le 30$, an iterative recurrence is enough.
>
> Roll two variables for consecutive terms and iterate $n$ times. Time is linear and extra space is constant.

We define two variables $a$ and $b$, initially $a = 0$ and $b = 1$.

Next, we perform $n$ iterations. In each iteration, we update the values of $a$ and $b$ to $b$ and $a + b$, respectively.

Finally, we return $a$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the given integer.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入非负整数 n"]) --> A["初始化相邻两项 a = 0, b = 1"]
    A --> B["循环执行 n 次滚动递推"]
    B --> C["同步更新 (a, b) = (b, a + b)"]
    C --> D{"循环是否结束?"}
    D -->|"否"| B
    D -->|"是"| Z(["返回第 n 项值 a"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[509 Fibonacci Number.js](./509%20Fibonacci%20Number.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/fibonacci-number/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
var fib = function (n) {
  let a = 0, b = 1;
  for (let i = 0; i < n; i++) [a, b] = [b, a + b];
  return a;
};
```

### Go

> 源码：[509 Fibonacci Number.go](./509%20Fibonacci%20Number.go)

```go
// @desc see:https://leetcode.com/problems/fibonacci-number/description/

func fib(n int) int {
	a, b := 0, 1
	for i := 0; i < n; i++ {
		a, b = b, a+b
	}
	return a
}
```

### Rust

> 源码：[509 Fibonacci Number.rs](./509%20Fibonacci%20Number.rs)

```rust
// @desc see:https://leetcode.com/problems/fibonacci-number/description/

impl Solution {
    pub fn fib(n: i32) -> i32 {
        let mut a = 0;
        let mut b = 1;
        for _ in 0..n {
            let t = b;
            b = a + b;
            a = t;
        }
        a
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #509](https://leetcode.cn/problems/fibonacci-number/description/) · [LeetCode #509](https://leetcode.com/problems/fibonacci-number/description/)。
