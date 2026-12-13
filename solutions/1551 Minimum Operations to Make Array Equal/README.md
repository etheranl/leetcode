# [1551. 使数组中所有元素相等的最小操作数 (Minimum Operations to Make Array Equal)](https://leetcode.cn/problems/minimum-operations-to-make-array-equal/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-operations-to-make-array-equal/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-operations-to-make-array-equal/description/) | 源码：[JavaScript](./1551%20Minimum%20Operations%20to%20Make%20Array%20Equal.js) · [Go](./1551%20Minimum%20Operations%20to%20Make%20Array%20Equal.go) · [Rust](./1551%20Minimum%20Operations%20to%20Make%20Array%20Equal.rs)

## 题目描述

<p>存在一个长度为 <code>n</code> 的数组 <code>arr</code> ，其中 <code>arr[i] = (2 * i) + 1</code> （ <code>0 &lt;= i &lt; n</code> ）。</p>

<p>一次操作中，你可以选出两个下标，记作 <code>x</code> 和 <code>y</code> （ <code>0 &lt;= x, y &lt; n</code> ）并使 <code>arr[x]</code> 减去 <code>1</code> 、<code>arr[y]</code> 加上 <code>1</code> （即 <code>arr[x] -=1 </code>且 <code>arr[y] += 1</code> ）。最终的目标是使数组中的所有元素都 <strong>相等</strong> 。题目测试用例将会 <strong>保证</strong> ：在执行若干步操作后，数组中的所有元素最终可以全部相等。</p>

<p>给你一个整数 <code>n</code>，即数组的长度。请你返回使数组 <code>arr</code> 中所有元素相等所需的 <strong>最小操作数</strong> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>n = 3
<strong>输出：</strong>2
<strong>解释：</strong>arr = [1, 3, 5]
第一次操作选出 x = 2 和 y = 0，使数组变为 [2, 3, 4]
第二次操作继续选出 x = 2 和 y = 0，数组将会变成 [3, 3, 3]
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>n = 6
<strong>输出：</strong>9
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 10^4</code></li>
</ul>

## 解题思路（中文）

### 方法一：数学

> **思考**
>
> 数组为 $1,3,5,\ldots,2n-1$，每次把一个数加一、另一个减一，要使所有值相等。模拟每次操作在 $n\le 10^4$ 时偏慢，且总和守恒给出了目标值。
>
> 元素之和为 $n^2$，平均值为 $n$。只需把小于 $n$ 的前一半元素补到 $n$，第 $i$ 个奇数 $2i+1$ 需要 $n-(2i+1)$ 次。对这些缺口求和即得最少操作数。

根据题目描述，数组 $\textit{arr}$ 是一个首项为 $1$，公差为 $2$ 的等差数列。那么数组前 $n$ 项的和为：

$$
\begin{aligned}
S_n &= \frac{n}{2} \times (a_1 + a_n) \\
&= \frac{n}{2} \times (1 + (2n - 1)) \\
&= n^2
\end{aligned}
$$

由于一次操作中，一个数减一，另一个数加一，数组中所有元素的和不变。因此，数组中所有元素相等时，每个元素的值为 $S_n / n = n$。那么，数组中所有元素相等所需的最小操作数为：

$$
\sum_{i=0}{\frac{n}{2}} (n - (2i + 1))
$$

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为数组长度。

## Solution Explanation (English)

### Solution 1: Mathematics

> **Thinking**
>
> The array is $1,3,5,\ldots,2n-1$. Each move increments one entry and decrements another until all values are equal. Simulating moves is wasteful for $n\le 10^4$, and the sum is invariant, so the target is known.
>
> The sum is $n^2$, hence the common value is $n$. Only the smaller half needs to grow: the $i$-th odd number $2i+1$ lacks $n-(2i+1)$. Summing those gaps is the minimum number of operations.

According to the problem description, the array $\textit{arr}$ is an arithmetic sequence with the first term as $1$ and the common difference as $2$. Therefore, the sum of the first $n$ terms of the array is:

$$
\begin{aligned}
S_n &= \frac{n}{2} \times (a_1 + a_n) \\
&= \frac{n}{2} \times (1 + (2n - 1)) \\
&= n^2
\end{aligned}
$$

Since in one operation, one number is decreased by one and another number is increased by one, the sum of all elements in the array remains unchanged. Therefore, when all elements in the array are equal, the value of each element is $S_n / n = n$. Hence, the minimum number of operations required to make all elements in the array equal is:

$$
\sum_{i=0}^{\frac{n}{2}} (n - (2i + 1))
$$

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入正整数 n"]) --> A["数组为 1, 3, ..., 2n-1，目标均值为 n"]
    A --> B["初始化操作数 ans = 0，i 从 0 遍历至 n/2 - 1"]
    B --> C["累加前一半元素差值 ans += n - (2i + 1)"]
    C -->|"下一项"| B
    B -->|"遍历完成"| Z(["返回最少操作数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1551 Minimum Operations to Make Array Equal.js](./1551%20Minimum%20Operations%20to%20Make%20Array%20Equal.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-operations-to-make-array-equal/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
function minOperations(n) {
    let ans = 0;
    for(let i = 0; i < n >> 1; ++i){
        ans += n - (i << 1 | 1);
    }
    return ans;
}
```

### Go

> 源码：[1551 Minimum Operations to Make Array Equal.go](./1551%20Minimum%20Operations%20to%20Make%20Array%20Equal.go)

```go
// @desc see:https://leetcode.com/problems/minimum-operations-to-make-array-equal/description/

func minOperations(n int) (ans int) {
	for i := 0; i < n>>1; i++ {
		ans += n - (i<<1 | 1)
	}
	return
}
```

### Rust

> 源码：[1551 Minimum Operations to Make Array Equal.rs](./1551%20Minimum%20Operations%20to%20Make%20Array%20Equal.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-operations-to-make-array-equal/description/

impl Solution {
    pub fn min_operations(n: i32) -> i32 {
        let n = n.cast_unsigned();
        let half = n / 2;

        ((n - half) * half) as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1551](https://leetcode.cn/problems/minimum-operations-to-make-array-equal/description/) · [LeetCode #1551](https://leetcode.com/problems/minimum-operations-to-make-array-equal/description/)。
