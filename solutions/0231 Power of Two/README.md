# [231. 2 的幂 (Power of Two)](https://leetcode.cn/problems/power-of-two/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`位运算`、`递归`、`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/power-of-two/description/) · [LeetCode 英文题面](https://leetcode.com/problems/power-of-two/description/) | 源码：[JavaScript](./231%20Power%20of%20Two.js) · [Go](./231%20Power%20of%20Two.go) · [Rust](./231%20Power%20of%20Two.rs)

## 题目描述

<p>给你一个整数 <code>n</code>，请你判断该整数是否是 2 的幂次方。如果是，返回 <code>true</code> ；否则，返回 <code>false</code> 。</p>

<p>如果存在一个整数 <code>x</code> 使得&nbsp;<code>n == 2<sup>x</sup></code> ，则认为 <code>n</code> 是 2 的幂次方。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>n = 1
<strong>输出：</strong>true
<strong>解释：</strong>2<sup>0</sup> = 1
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>n = 16
<strong>输出：</strong>true
<strong>解释：</strong>2<sup>4</sup> = 16
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>n = 3
<strong>输出：</strong>false
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>-2<sup>31</sup> &lt;= n &lt;= 2<sup>31</sup> - 1</code></li>
</ul>

<p>&nbsp;</p>

<p><strong>进阶：</strong>你能够不使用循环/递归解决此问题吗？</p>

## 解题思路（中文）

### 方法一：位运算

> **思考**
>
> 循环除以 $2$ 可判定，但位运算一步即可。2 的幂在二进制中恰有一个 $1$，因此 $n>0$ 且 $n\mathrel{\&}(n-1)=0$。

根据位运算的性质，执行 $\texttt{n\&(n-1)}$ 可以消去二进制形式的 $n$ 的最后一位 $1$。因此，如果 $n \gt 0$，并且满足 $\texttt{n\&(n-1)}$ 结果为 $0$，则说明 $n$ 是 $2$ 的幂。

时间复杂度 $O(1)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Bit Manipulation

> **Thinking**
>
> Repeated division by $2$ works, but one bit test is enough. A power of two has a single $1$ bit, i.e. $n>0$ and $n\mathrel{\&}(n-1)=0$.

According to the properties of bit manipulation, executing $\texttt{n\&(n-1)}$ can eliminate the last bit $1$ in the binary form of $n$. Therefore, if $n > 0$ and $\texttt{n\&(n-1)}$ results in $0$, then $n$ is a power of $2$.

The time complexity is $O(1)$, and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数 n"]) --> A{"n 大于 0 ?"}
    A -->|"否"| F(["返回 false"])
    A -->|"是"| B["计算位运算 n & (n - 1) 消去最低位 1"]
    B --> C{"结果等于 0 ?"}
    C -->|"是"| Z(["仅含一个 1, 返回 true"])
    C -->|"否"| F
```

## 代码实现 / Implementation

### JavaScript

> 源码：[231 Power of Two.js](./231%20Power%20of%20Two.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/power-of-two/description/
 */

/**
 * @param {number} n
 * @return {boolean}
 */
var isPowerOfTwo = function (n) {
  return n > 0 && (n & (n - 1)) === 0;
};
```

### Go

> 源码：[231 Power of Two.go](./231%20Power%20of%20Two.go)

```go
// @desc see:https://leetcode.com/problems/power-of-two/description/

func isPowerOfTwo(n int) bool {
	return n > 0 && (n&(n-1)) == 0
}
```

### Rust

> 源码：[231 Power of Two.rs](./231%20Power%20of%20Two.rs)

```rust
// @desc see:https://leetcode.com/problems/power-of-two/description/

impl Solution {
    pub fn is_power_of_two(n: i32) -> bool {
        n > 0 && (n & (n - 1)) == 0
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #231](https://leetcode.cn/problems/power-of-two/description/) · [LeetCode #231](https://leetcode.com/problems/power-of-two/description/)。
