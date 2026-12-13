# [326. 3 的幂 (Power of Three)](https://leetcode.cn/problems/power-of-three/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`递归`、`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/power-of-three/description/) · [LeetCode 英文题面](https://leetcode.com/problems/power-of-three/description/) | 源码：[JavaScript](./326%20Power%20of%20Three.js) · [Go](./326%20Power%20of%20Three.go) · [Rust](./326%20Power%20of%20Three.rs)

## 题目描述

<p>给定一个整数，写一个函数来判断它是否是 3&nbsp;的幂次方。如果是，返回 <code>true</code> ；否则，返回 <code>false</code> 。</p>

<p>整数 <code>n</code> 是 3 的幂次方需满足：存在整数 <code>x</code> 使得 <code>n == 3<sup>x</sup></code></p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>n = 27
<strong>输出：</strong>true
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>n = 0
<strong>输出：</strong>false
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>n = 9
<strong>输出：</strong>true
</pre>

<p><strong>示例 4：</strong></p>

<pre>
<strong>输入：</strong>n = 45
<strong>输出：</strong>false
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>-2<sup>31</sup> &lt;= n &lt;= 2<sup>31</sup> - 1</code></li>
</ul>

<p>&nbsp;</p>

<p><strong>进阶：</strong>你能不使用循环或者递归来完成本题吗？</p>

## 解题思路（中文）

### 方法一：试除法

> **思考**
>
> 判断 $n$ 是否为 $3$ 的幂。连乘直到溢出再比较亦可，但试除更直接：在 $n>2$ 时若不能被 $3$ 整除则否，否则除以 $3$。最终只剩 $1$ 则为是。 $n\le 1$ 的情况自然落到最后的相等判断。

如果 $n \gt 2$，我们可以不断地将 $n$ 除以 $3$，如果不能整除，说明 $n$ 不是 $3$ 的幂，否则继续除以 $3$，直到 $n$ 小于等于 $2$。如果 $n$ 等于 $1$，说明 $n$ 是 $3$ 的幂，否则不是 $3$ 的幂。

时间复杂度 $O(\log_3n)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Trial Division

> **Thinking**
>
> Decide whether $n$ is a power of three. Repeated multiplication works, but trial division is direct: while $n>2$, reject a non-multiple of $3$, otherwise divide by $3$. The last residue must be $1$.

If $n \gt 2$, we can continuously divide $n$ by $3$. If it's not divisible, it means $n$ is not a power of $3$, otherwise we continue dividing by $3$ until $n$ is less than or equal to $2$. If $n$ equals $1$, it means $n$ is a power of $3$, otherwise it's not a power of $3$.

The time complexity is $O(\log_3n)$, and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数 n"]) --> A{"n 大于 2?"}
    A -->|"否"| B{"n 等于 1?"}
    A -->|"是"| C{"n % 3 等于 0?"}
    C -->|"是"| D["令 n = n / 3"]
    D --> A
    C -->|"否"| Z(["返回 false"])
    B -->|"是"| E(["返回 true"])
    B -->|"否"| Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[326 Power of Three.js](./326%20Power%20of%20Three.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/power-of-three/description/
 */

/**
 * @param {number} n
 * @return {boolean}
 */
var isPowerOfThree = function (n) {
  return n > 0 && 1162261467 % n === 0;
};
```

### Go

> 源码：[326 Power of Three.go](./326%20Power%20of%20Three.go)

```go
// @desc see:https://leetcode.com/problems/power-of-three/description/

func isPowerOfThree(n int) bool {
	for n > 2 {
		if n%3 != 0 {
			return false
		}
		n /= 3
	}
	return n == 1
}
```

### Rust

> 源码：[326 Power of Three.rs](./326%20Power%20of%20Three.rs)

```rust
// @desc see:https://leetcode.com/problems/power-of-three/description/

impl Solution {
    pub fn is_power_of_three(mut n: i32) -> bool {
        while n > 2 {
            if n % 3 != 0 {
                return false;
            }
            n /= 3;
        }
        n == 1
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #326](https://leetcode.cn/problems/power-of-three/description/) · [LeetCode #326](https://leetcode.com/problems/power-of-three/description/)。
