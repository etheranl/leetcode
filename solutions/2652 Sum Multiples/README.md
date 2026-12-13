# [2652. 倍数求和 (Sum Multiples)](https://leetcode.cn/problems/sum-multiples/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/sum-multiples/description/) · [LeetCode 英文题面](https://leetcode.com/problems/sum-multiples/description/) | 源码：[JavaScript](./2652%20Sum%20Multiples.js) · [Go](./2652%20Sum%20Multiples.go) · [Rust](./2652%20Sum%20Multiples.rs)

## 题目描述

<p>给你一个正整数 <code>n</code> ，请你计算在 <code>[1，n]</code> 范围内能被 <code>3</code>、<code>5</code>、<code>7</code> 整除的所有整数之和。</p>

<p>返回一个整数，用于表示给定范围内所有满足约束条件的数字之和。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>n = 7
<strong>输出：</strong>21
<strong>解释：</strong>在 <code>[1, 7]</code> 范围内能被 <code>3</code>、<code>5</code>、<code>7</code> 整除的所有整数分别是 <code>3</code>、<code>5</code>、<code>6</code>、<code>7</code> 。数字之和为 <code>21</code>。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>n = 10
<strong>输出：</strong>40
<strong>解释：</strong>在 <code>[1, 10]</code> 范围内能被 <code>3</code>、<code>5</code>、<code>7</code> 整除的所有整数分别是 <code>3</code>、<code>5</code>、<code>6</code>、<code>7</code>、<code>9</code>、<code>10</code> 。数字之和为 <code>40</code>。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>n = 9
<strong>输出：</strong>30
<strong>解释：</strong>在 <code>[1, 9]</code> 范围内能被 <code>3</code>、<code>5</code>、<code>7</code> 整除的所有整数分别是 <code>3</code>、<code>5</code>、<code>6</code>、<code>7</code>、<code>9</code> 。数字之和为 <code>30</code>。
</pre>

<p><strong>提示：</strong></p>

<ul>
	<li>1 &lt;= n &lt;= 10<sup>3</sup></li>
</ul>

## 解题思路（中文）

### 方法一：枚举

> **思考**
>
> 求和 $[1,n]$ 中能被 $3$、 $5$ 或 $7$ 整除的数。 $n \le 1000$，枚举每个 $x$ 判断整除即可，实现最直接。

我们直接枚举 $[1,..n]$ 中的每一个数 $x$，如果 $x$ 能被 $3$, $5$, $7$ 整除，那么就将 $x$ 累加到答案中。

枚举结束后，返回答案即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为题目给定的整数。

## Solution Explanation (English)

### Solution 1: Enumeration

> **Thinking**
>
> Sum integers in $[1,n]$ divisible by $3$, $5$, or $7$. $n \le 1000$ allows scanning every $x$ and testing those moduli.

We directly enumerate every number $x$ in $[1,..n]$, and if $x$ is divisible by $3$, $5$, and $7$, we add $x$ to the answer.

After the enumeration, we return the answer.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the given integer.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入正整数 n"]) --> A["初始化累加和 ans = 0, x = 1"]
    A --> B{"x ≤ n?"}
    B -->|"否"| Z(["返回倍数总和 ans"])
    B -->|"是"| C{"x 能被 3、5 或 7 整除?"}
    C -->|"是"| D["累加 ans += x"]
    C -->|"否"| E["递增 x += 1"]
    D --> E
    E --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2652 Sum Multiples.js](./2652%20Sum%20Multiples.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/sum-multiples/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
function sumOfMultiples(n) {
    let ans = 0;
    for(let x = 1; x <= n; ++x){
        if (x % 3 === 0 || x % 5 === 0 || x % 7 === 0) {
            ans += x;
        }
    }
    return ans;
}
```

### Go

> 源码：[2652 Sum Multiples.go](./2652%20Sum%20Multiples.go)

```go
// @desc see:https://leetcode.com/problems/sum-multiples/description/

func sumOfMultiples(n int) (ans int) {
	for x := 1; x <= n; x++ {
		if x%3 == 0 || x%5 == 0 || x%7 == 0 {
			ans += x
		}
	}
	return
}
```

### Rust

> 源码：[2652 Sum Multiples.rs](./2652%20Sum%20Multiples.rs)

```rust
// @desc see:https://leetcode.com/problems/sum-multiples/description/

impl Solution {
    pub fn sum_of_multiples(n: i32) -> i32 {
        let mut ans = 0;

        for x in 1..=n {
            if x % 3 == 0 || x % 5 == 0 || x % 7 == 0 {
                ans += x;
            }
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2652](https://leetcode.cn/problems/sum-multiples/description/) · [LeetCode #2652](https://leetcode.com/problems/sum-multiples/description/)。
