# [3513. 不同 XOR 三元组的数目 I (Number of Unique XOR Triplets I)](https://leetcode.cn/problems/number-of-unique-xor-triplets-i/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`位运算`、`数组`、`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-unique-xor-triplets-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-unique-xor-triplets-i/description/) | 源码：[JavaScript](./3513%20Number%20of%20Unique%20XOR%20Triplets%20I.js) · [Go](./3513%20Number%20of%20Unique%20XOR%20Triplets%20I.go) · [Rust](./3513%20Number%20of%20Unique%20XOR%20Triplets%20I.rs)

## 题目描述

<p>给你一个长度为 <code>n</code> 的整数数组 <code>nums</code>，其中 <code>nums</code> 是范围 <code>[1, n]</code> 内所有数的&nbsp;<strong>排列&nbsp;</strong>。</p>

<p><strong>XOR 三元组</strong> 定义为三个元素的异或值 <code>nums[i] XOR nums[j] XOR nums[k]</code>，其中 <code>i &lt;= j &lt;= k</code>。</p>

<p>返回所有可能三元组 <code>(i, j, k)</code> 中&nbsp;<strong>不同&nbsp;</strong>的 XOR 值的数量。</p>

<p><strong>排列</strong> 是一个集合中所有元素的重新排列。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,2]</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<p>所有可能的 XOR 三元组值为：</p>

<ul>
	<li><code>(0, 0, 0) → 1 XOR 1 XOR 1 = 1</code></li>
	<li><code>(0, 0, 1) → 1 XOR 1 XOR 2 = 2</code></li>
	<li><code>(0, 1, 1) → 1 XOR 2 XOR 2 = 1</code></li>
	<li><code>(1, 1, 1) → 2 XOR 2 XOR 2 = 2</code></li>
</ul>

<p>不同的 XOR 值为 <code>{1, 2}</code>，因此输出为 2。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [3,1,2]</span></p>

<p><strong>输出：</strong> <span class="example-io">4</span></p>

<p><strong>解释：</strong></p>

<p>可能的 XOR 三元组值包括：</p>

<ul>
	<li><code>(0, 0, 0) → 3 XOR 3 XOR 3 = 3</code></li>
	<li><code>(0, 0, 1) → 3 XOR 3 XOR 1 = 1</code></li>
	<li><code>(0, 0, 2) → 3 XOR 3 XOR 2 = 2</code></li>
	<li><code>(0, 1, 2) → 3 XOR 1 XOR 2 = 0</code></li>
</ul>

<p>不同的 XOR 值为 <code>{0, 1, 2, 3}</code>，因此输出为 4。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n == nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= n</code></li>
	<li><code>nums</code> 是从 <code>1</code> 到 <code>n</code> 的整数的一个排列。</li>
</ul>

## 解题思路（中文）

### 方法一：位运算

> **思考**
>
> $\textit{nums}$ 是 $[1,n]$ 的排列，下标可重复，三元组异或的取值集合固定。暴力枚举为 $O(n^3)$，与 $n$ 的规模不符。
>
> $n \le 2$ 时结果即为 $n$。 $n \ge 3$ 时三个数的异或恰好铺满 $[0, 2^{\lfloor \log_2 n \rfloor + 1} - 1]$，因此答案为 $1 \ll \textit{bitLength}(n)$。

由于 $\textit{nums}$ 是 $[1, n]$ 的排列，可取的元素集合固定为 $\{1, 2, \ldots, n\}$。下标满足 $i \le j \le k$，同一下标可重复选取，因此三元组的异或值等价于从该集合中（可重复）选取三个数做异或。

当 $n \le 2$ 时，直接枚举即可：答案分别为 $1$（ $n = 1$）和 $2$（ $n = 2$），即答案等于 $n$。

当 $n \ge 3$ 时，可以证明：所有可能的异或结果恰好填满区间 $[0, 2^{k} - 1]$，其中 $2^{k}$ 是严格大于 $n$ 的最小 $2$ 的幂。该值也等于 $2^{\lfloor \log_2 n \rfloor + 1}$，在实现中可用各语言求整数位宽的函数得到：

$$
\textit{ans} = 1 \ll \textit{bitLength}(n)
$$

例如 $n = 3$ 时 $\textit{bitLength}(3) = 2$，答案为 $4$；与示例中 $\{0, 1, 2, 3\}$ 一致。

时间复杂度 $O(1)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Bit Manipulation

> **Thinking**
>
> $\textit{nums}$ is a permutation of $[1,n]$ and indices may repeat, so the set of triple XORs is determined by $n$. A cubic enumeration does not match the scale.
>
> For $n \le 2$ the answer equals $n$. For $n \ge 3$ the possible XORs fill $[0, 2^{\lfloor \log_2 n \rfloor + 1} - 1]$, which is $1 \ll \textit{bitLength}(n)$.

Since $\textit{nums}$ is a permutation of $[1, n]$, the available values are fixed as $\{1, 2, \ldots, n\}$. With indices satisfying $i \le j \le k$, the same index may be chosen more than once, so a XOR triplet is equivalent to picking three numbers (with replacement) from this set and taking their XOR.

When $n \le 2$, enumeration shows the answers are $1$ ($n = 1$) and $2$ ($n = 2$), i.e., the answer equals $n$.

When $n \ge 3$, it can be shown that all possible XOR results exactly fill the interval $[0, 2^{k} - 1]$, where $2^{k}$ is the smallest power of $2$ strictly greater than $n$. This value also equals $2^{\lfloor \log_2 n \rfloor + 1}$, which can be obtained via each language's bit-length function:

$$
\textit{ans} = 1 \ll \textit{bitLength}(n)
$$

For example, when $n = 3$, $\textit{bitLength}(3) = 2$, so the answer is $4$, matching the example set $\{0, 1, 2, 3\}$.

The time complexity is $O(1)$, and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入排列 nums，长度 n"]) --> A{"n ≤ 2?"}
    A -->|"是"| Z(["直接返回 n"])
    A -->|"否"| B["计算 n 的二进制有效位长 L"]
    B --> C["计算 2 的 L 次方即 1 左移 L"]
    C --> D(["返回不同异或三元组总数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3513 Number of Unique XOR Triplets I.js](./3513%20Number%20of%20Unique%20XOR%20Triplets%20I.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-unique-xor-triplets-i/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function uniqueXorTriplets(nums) {
    const n = nums.length;
    if (n <= 2) {
        return n;
    }
    return 1 << 32 - Math.clz32(n);
}
```

### Go

> 源码：[3513 Number of Unique XOR Triplets I.go](./3513%20Number%20of%20Unique%20XOR%20Triplets%20I.go)

```go
// @desc see:https://leetcode.com/problems/number-of-unique-xor-triplets-i/description/

func uniqueXorTriplets(nums []int) int {
	n := len(nums)
	if n <= 2 {
		return n
	}
	return 1 << bits.Len(uint(n))
}
```

### Rust

> 源码：[3513 Number of Unique XOR Triplets I.rs](./3513%20Number%20of%20Unique%20XOR%20Triplets%20I.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-unique-xor-triplets-i/description/

impl Solution {
    pub fn unique_xor_triplets(nums: Vec<i32>) -> i32 {
        let length = nums.len() as i32;
        if length < 3 {
            return length;
        }
        1 << (length.ilog2() + 1)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3513](https://leetcode.cn/problems/number-of-unique-xor-triplets-i/description/) · [LeetCode #3513](https://leetcode.com/problems/number-of-unique-xor-triplets-i/description/)。
