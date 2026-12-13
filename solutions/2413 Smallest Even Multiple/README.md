# [2413. 最小偶倍数 (Smallest Even Multiple)](https://leetcode.cn/problems/smallest-even-multiple/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数学`、`数论`
>
> [力扣中文题面](https://leetcode.cn/problems/smallest-even-multiple/description/) · [LeetCode 英文题面](https://leetcode.com/problems/smallest-even-multiple/description/) | 源码：[JavaScript](./2413%20Smallest%20Even%20Multiple.js) · [Go](./2413%20Smallest%20Even%20Multiple.go) · [Rust](./2413%20Smallest%20Even%20Multiple.rs)

## 题目描述

给你一个正整数 <code>n</code> ，返回 <code>2</code><em> </em>和<em> </em><code>n</code> 的最小公倍数（正整数）。
<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>n = 5
<strong>输出：</strong>10
<strong>解释：</strong>5 和 2 的最小公倍数是 10 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>n = 6
<strong>输出：</strong>6
<strong>解释：</strong>6 和 2 的最小公倍数是 6 。注意数字会是它自身的倍数。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 150</code></li>
</ul>

## 解题思路（中文）

### 方法一：数学

> **思考**
>
> $n \le 150$，求 $2$ 与 $n$ 的最小公倍数。若 $n$ 为偶数，则自身已是 $2$ 的倍数；否则乘 $2$。常数时间即可。

如果 $n$ 为偶数，那么 $2$ 和 $n$ 的最小公倍数就是 $n$ 本身。否则， $2$ 和 $n$ 的最小公倍数就是 $n \times 2$。

时间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Mathematics

> **Thinking**
>
> With $n\le 150$ we need $\textit{lcm}(2,n)$. An even $n$ is already a multiple of $2$; otherwise multiply by $2$. The result is $O(1)$.

If $n$ is even, then the least common multiple (LCM) of $2$ and $n$ is $n$ itself. Otherwise, the LCM of $2$ and $n$ is $n \times 2$.

The time complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入正整数 n"]) --> A{"n 模 2 是否等于 0?"}
    A -->|"是"| B["n 本身已是 2 的倍数"]
    B --> Z(["返回 n 作为最小偶倍数"])
    A -->|"否"| C["n 为奇数，乘 2 后为最小偶倍数"]
    C --> D(["返回 2 × n"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2413 Smallest Even Multiple.js](./2413%20Smallest%20Even%20Multiple.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/smallest-even-multiple/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
function smallestEvenMultiple(n) {
    return n % 2 === 0 ? n : n * 2;
}
```

### Go

> 源码：[2413 Smallest Even Multiple.go](./2413%20Smallest%20Even%20Multiple.go)

```go
// @desc see:https://leetcode.com/problems/smallest-even-multiple/description/

func smallestEvenMultiple(n int) int {
	if n%2 == 0 {
		return n
	}
	return n * 2
}
```

### Rust

> 源码：[2413 Smallest Even Multiple.rs](./2413%20Smallest%20Even%20Multiple.rs)

```rust
// @desc see:https://leetcode.com/problems/smallest-even-multiple/description/

impl Solution {
    pub fn smallest_even_multiple(n: i32) -> i32 {
        if n % 2 == 0 {
            return n;
        }
        n * 2
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2413](https://leetcode.cn/problems/smallest-even-multiple/description/) · [LeetCode #2413](https://leetcode.com/problems/smallest-even-multiple/description/)。
