# [3247. 奇数和子序列的数量 (Number of Subsequences with Odd Sum) 🔒](https://leetcode.cn/problems/number-of-subsequences-with-odd-sum/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`、`动态规划`、`组合数学`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-subsequences-with-odd-sum/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-subsequences-with-odd-sum/description/) | 源码：[JavaScript](./3247%20Number%20of%20Subsequences%20with%20Odd%20Sum.js) · [Go](./3247%20Number%20of%20Subsequences%20with%20Odd%20Sum.go) · [Rust](./3247%20Number%20of%20Subsequences%20with%20Odd%20Sum.rs)

## 题目描述

<p>给定一个数组&nbsp;<code>nums</code>，返回元素和为奇数的 <span data-keyword="subsequence-array">子序列</span> 的数量。</p>

<p>由于答案可能很大，返回答案对&nbsp;<code>10<sup>9</sup> + 7</code>&nbsp;<strong>取模</strong>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b></span><span class="example-io">nums = [1,1,1]</span></p>

<p><span class="example-io"><b>输出：</b></span><span class="example-io">4</span></p>

<p><strong>解释：</strong></p>

<p>奇数和子序列为：<code>[<u><strong>1</strong></u>, 1, 1]</code>, <code>[1, <u><strong>1</strong></u>, 1],</code> <code>[1, 1, <u><strong>1</strong></u>]</code>, <code>[<u><strong>1, 1, 1</strong></u>]</code>.</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [1,2,2]</span></p>

<p><span class="example-io"><b>输出：</b>4</span></p>

<p><strong>解释：</strong></p>

<p>奇数和子序列为：<code>[<u><strong>1</strong></u>, 2, 2]</code>, <code>[<u><strong>1, 2</strong></u>, 2],</code> <code>[<u><strong>1</strong></u>, 2, <b><u>2</u></b>]</code>, <code>[<u><strong>1, 2, 2</strong></u>]</code>.</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 统计子序列和为奇数的个数。 $n\le 10^5$，枚举子序列不可行。和的奇偶只依赖已选奇数的个数，可用两个状态滚动。
>
> $f[0],f[1]$ 分别为当前偶/奇和子序列数。遇奇数则新旧奇偶互换并加上单元素；遇偶数则每类都可以选择「拼上或不拼」，偶类再加单元素。只要奇和一类的最终值。

我们定义 $f[0]$ 表示目前为止的子序列中，和为偶数的子序列个数，而 $f[1]$ 表示目前为止的子序列中，和为奇数的子序列个数。初始时 $f[0] = 0$, $f[1] = 0$。

遍历数组 $\textit{nums}$，对于每个数 $x$：

如果 $x$ 为奇数，那么 $f[0]$ 和 $f[1]$ 的更新方式为：

$$
\begin{aligned}
f[0] & = (f[0] + f[1]) \bmod 10^9 + 7, \\
f[1] & = (f[0] + f[1] + 1) \bmod 10^9 + 7.
\end{aligned}
$$

即，当前的和为偶数的子序列个数等于之前的和为偶数的子序列个数，加上之前的和为奇数的子序列拼上当前数 $x$ 的子序列个数；当前的和为奇数的子序列个数等于之前的和为偶数的子序列拼上当前数 $x$ 的子序列个数，加上之前的和为奇数的子序列个数，再加上一个只包含当前数 $x$ 的子序列。

如果 $x$ 为偶数，那么 $f[0]$ 和 $f[1]$ 的更新方式为：

$$
\begin{aligned}
f[0] & = (f[0] + f[0] + 1) \bmod 10^9 + 7, \\
f[1] & = (f[1] + f[1]) \bmod 10^9 + 7.
\end{aligned}
$$

即，当前的和为偶数的子序列个数等于之前的和为偶数的子序列个数，加上之前的和为偶数的子序列拼上当前数 $x$ 的子序列个数，再加上一个只包含当前数 $x$ 的子序列；当前的和为奇数的子序列个数等于之前的和为奇数的子序列拼上当前数 $x$ 的子序列个数，加上之前的和为奇数的子序列个数。

最终，返回 $f[1]$ 即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> Count subsequences whose sum is odd. $n\le 10^5$ forbids enumeration. Parity of the sum depends only on how many odds were taken, so two rolling states suffice.
>
> $f[0],f[1]$ are even-sum and odd-sum counts so far. An odd swaps the two classes and adds the singleton; an even lets each class keep or append, and the even class also gains the singleton. The answer is the final odd class.

We define $f[0]$ to represent the number of subsequences with an even sum so far, and $f[1]$ to represent the number of subsequences with an odd sum so far. Initially, $f[0] = 0$ and $f[1] = 0$.

Traverse the array $\textit{nums}$, for each number $x$:

If $x$ is odd, the update rules for $f[0]$ and $f[1]$ are:

$$
\begin{aligned}
f[0] & = (f[0] + f[1]) \bmod 10^9 + 7, \\
f[1] & = (f[0] + f[1] + 1) \bmod 10^9 + 7.
\end{aligned}
$$

That is, the current number of subsequences with an even sum is equal to the previous number of subsequences with an even sum plus the number of subsequences with an odd sum concatenated with the current number $x$; the current number of subsequences with an odd sum is equal to the previous number of subsequences with an even sum concatenated with the current number $x$ plus the previous number of subsequences with an odd sum, plus one subsequence containing only the current number $x$.

If $x$ is even, the update rules for $f[0]$ and $f[1]$ are:

$$
\begin{aligned}
f[0] & = (f[0] + f[0] + 1) \bmod 10^9 + 7, \\
f[1] & = (f[1] + f[1]) \bmod 10^9 + 7.
\end{aligned}
$$

That is, the current number of subsequences with an even sum is equal to the previous number of subsequences with an even sum plus the number of subsequences with an even sum concatenated with the current number $x$, plus one subsequence containing only the current number $x$; the current number of subsequences with an odd sum is equal to the previous number of subsequences with an odd sum concatenated with the current number $x$ plus the previous number of subsequences with an odd sum.

Finally, return $f[1]$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["初始化状态 f = [0, 0] (偶和/奇和子序列数)"]
    A --> B["遍历元素 x"]
    B --> C{"x % 2 == 1 (奇数)?"}
    C -->|"是"| D["g[0] = f[0]+f[1], g[1] = f[0]+f[1]+1 (mod)"]
    C -->|"否"| E["g[0] = 2×f[0]+1, g[1] = 2×f[1] (mod)"]
    D --> F["更新滚动数组 f = g"]
    E --> F
    F --> B
    B -->|"遍历结束"| Z(["返回奇数和子序列数 f[1]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3247 Number of Subsequences with Odd Sum.js](./3247%20Number%20of%20Subsequences%20with%20Odd%20Sum.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-subsequences-with-odd-sum/description/
 */

function subsequenceCount(nums) {
    const mod = 1e9 + 7;
    let f = [
        0,
        0
    ];
    for (const x of nums){
        const g = [
            0,
            0
        ];
        if (x % 2 === 1) {
            g[0] = (f[0] + f[1]) % mod;
            g[1] = (f[0] + f[1] + 1) % mod;
        } else {
            g[0] = (f[0] + f[0] + 1) % mod;
            g[1] = (f[1] + f[1]) % mod;
        }
        f = g;
    }
    return f[1];
}
```

### Go

> 源码：[3247 Number of Subsequences with Odd Sum.go](./3247%20Number%20of%20Subsequences%20with%20Odd%20Sum.go)

```go
// @desc see:https://leetcode.com/problems/number-of-subsequences-with-odd-sum/description/

func subsequenceCount(nums []int) int {
	mod := int(1e9 + 7)
	f := [2]int{}
	for _, x := range nums {
		g := [2]int{}
		if x%2 == 1 {
			g[0] = (f[0] + f[1]) % mod
			g[1] = (f[0] + f[1] + 1) % mod
		} else {
			g[0] = (f[0] + f[0] + 1) % mod
			g[1] = (f[1] + f[1]) % mod
		}
		f = g
	}
	return f[1]
}
```

### Rust

> 源码：[3247 Number of Subsequences with Odd Sum.rs](./3247%20Number%20of%20Subsequences%20with%20Odd%20Sum.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-subsequences-with-odd-sum/description/

impl Solution {
    pub fn subsequence_count(nums: Vec<i32>) -> i32 {
        const MOD: i64 = 1_000_000_007;
        let (mut even, mut odd) = (0i64, 0i64);
        for x in nums {
            if x & 1 == 1 {
                (even, odd) = ((even + odd) % MOD, (even + odd + 1) % MOD);
            } else {
                (even, odd) = ((even + even + 1) % MOD, (odd + odd) % MOD);
            }
        }
        odd as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3247](https://leetcode.cn/problems/number-of-subsequences-with-odd-sum/description/) · [LeetCode #3247](https://leetcode.com/problems/number-of-subsequences-with-odd-sum/description/)。
