# [2485. 找出中枢整数 (Find the Pivot Integer)](https://leetcode.cn/problems/find-the-pivot-integer/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数学`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/find-the-pivot-integer/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-the-pivot-integer/description/) | 源码：[JavaScript](./2485%20Find%20the%20Pivot%20Integer.js) · [Go](./2485%20Find%20the%20Pivot%20Integer.go) · [Rust](./2485%20Find%20the%20Pivot%20Integer.rs)

## 题目描述

<p>给你一个正整数 <code>n</code> ，找出满足下述条件的<strong> 中枢整数</strong> <code>x</code> ：</p>

<ul>
	<li><code>1</code> 和 <code>x</code> 之间的所有元素之和等于 <code>x</code> 和 <code>n</code> 之间所有元素之和。</li>
</ul>

<p>返回中枢整数<em> </em><code>x</code> 。如果不存在中枢整数，则返回 <code>-1</code> 。题目保证对于给定的输入，至多存在一个中枢整数。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>n = 8
<strong>输出：</strong>6
<strong>解释：</strong>6 是中枢整数，因为 1 + 2 + 3 + 4 + 5 + 6 = 6 + 7 + 8 = 21 。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>n = 1
<strong>输出：</strong>1
<strong>解释：</strong>1 是中枢整数，因为 1 = 1 。
</pre>

<p><strong class="example">示例 3：</strong></p>

<pre>
<strong>输入：</strong>n = 4
<strong>输出：</strong>-1
<strong>解释：</strong>可以证明不存在满足题目要求的整数。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一：枚举

> **思考**
>
> $n \le 1000$，中枢 $x$ 满足 $1+\cdots+x=x+\cdots+n$。枚举 $x$ 比较两边乘积形式 $(1+x)x$ 与 $(x+n)(n-x+1)$ 即可。

我们可以直接在 $[1,..n]$ 的范围内枚举 $x$，判断以下等式是否成立。若成立，则 $x$ 为中枢整数，直接返回 $x$ 即可。

$$
(1 + x) \times x = (x + n) \times (n - x + 1)
$$

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为给定的正整数 $n$。

## Solution Explanation (English)

### Solution 1: Enumeration

> **Thinking**
>
> With $n\le 1000$, a pivot $x$ satisfies $1+\cdots+x=x+\cdots+n$. Try each $x$ and compare $(1+x)x$ with $(x+n)(n-x+1)$.

We can directly enumerate $x$ in the range of $[1,..n]$, and check whether the following equation holds. If it holds, then $x$ is the pivot integer, and we can directly return $x$.

$$
(1 + x) \times x = (x + n) \times (n - x + 1)
$$

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the given positive integer $n$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入正整数 n"]) --> A["从 x = 1 枚举至 n"]
    A --> B{"(1 + x) × x 等于 (x + n) × (n - x + 1)?"}
    B -->|"是"| C(["返回中枢整数 x"])
    B -->|"否"| A
    A -->|"枚举结束"| Z(["未找到返回 -1"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2485 Find the Pivot Integer.js](./2485%20Find%20the%20Pivot%20Integer.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-the-pivot-integer/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
function pivotInteger(n) {
    for(let x = 1; x <= n; ++x){
        if ((1 + x) * x === (x + n) * (n - x + 1)) {
            return x;
        }
    }
    return -1;
}
```

### Go

> 源码：[2485 Find the Pivot Integer.go](./2485%20Find%20the%20Pivot%20Integer.go)

```go
// @desc see:https://leetcode.com/problems/find-the-pivot-integer/description/

func pivotInteger(n int) int {
	for x := 1; x <= n; x++ {
		if (1+x)*x == (x+n)*(n-x+1) {
			return x
		}
	}
	return -1
}
```

### Rust

> 源码：[2485 Find the Pivot Integer.rs](./2485%20Find%20the%20Pivot%20Integer.rs)

```rust
// @desc see:https://leetcode.com/problems/find-the-pivot-integer/description/

impl Solution {
    pub fn pivot_integer(n: i32) -> i32 {
        let y = (n * (n + 1)) / 2;
        let x = (y as f64).sqrt() as i32;

        if x * x == y {
            return x;
        }

        -1
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2485](https://leetcode.cn/problems/find-the-pivot-integer/description/) · [LeetCode #2485](https://leetcode.com/problems/find-the-pivot-integer/description/)。
