# [2862. 完全子集的最大元素和 (Maximum Element-Sum of a Complete Subset of Indices)](https://leetcode.cn/problems/maximum-element-sum-of-a-complete-subset-of-indices/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`、`数论`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-element-sum-of-a-complete-subset-of-indices/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-element-sum-of-a-complete-subset-of-indices/description/) | 源码：[JavaScript](./2862%20Maximum%20Element-Sum%20of%20a%20Complete%20Subset%20of%20Indices.js) · [Go](./2862%20Maximum%20Element-Sum%20of%20a%20Complete%20Subset%20of%20Indices.go) · [Rust](./2862%20Maximum%20Element-Sum%20of%20a%20Complete%20Subset%20of%20Indices.rs)

## 题目描述

<p>给你一个下标从 <strong>1</strong> 开始、由 <code>n</code> 个整数组成的数组。你需要从&nbsp;<code>nums</code>&nbsp;选择一个&nbsp;<strong>完全集</strong>，其中每对元素下标的乘积都是一个 <span data-keyword="perfect-square">完全平方数</span>，例如选择&nbsp;<code>a<sub>i</sub></code>&nbsp;和&nbsp;<code>a<sub>j</sub></code>&nbsp;，<code>i * j</code>&nbsp;一定是完全平方数。</p>

<p>返回&nbsp;<strong>完全子集</strong> 所能取到的 <strong>最大元素和</strong> 。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">nums = [8,7,3,5,7,2,4,9]</span></p>

<p><strong>输出：</strong><span class="example-io">16</span></p>

<p><strong>解释：</strong></p>

<p>我们选择下标为 2 和 8 的元素，并且&nbsp;<code>2 * 8</code>&nbsp;是一个完全平方数。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [8,10,3,8,1,13,7,9,4]</span></p>

<p><span class="example-io"><b>输出：</b>20</span></p>

<p><strong>解释：</strong></p>

<p>我们选择下标为 1, 4, 9 的元素。<code>1 * 4</code>, <code>1 * 9</code>, <code>4 * 9</code>&nbsp;是完全平方数。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n == nums.length &lt;= 10<sup>4</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：枚举

> **思考**
>
> 下标集合完全当且仅当任意两下标之积为完全平方数，即它们除去平方因子后的核相同。枚举核 $k$，累加所有形如 $k\cdot j^2$ 的下标对应的值，取最大和。

我们注意到，如果一个数字可以表示成 $k \times j^2$ 的形式，那么所有该形式的数字的 $k$ 是相同的。

因此，我们可以在 $[1,..n]$ 范围内枚举 $k$，然后从 $1$ 开始枚举 $j$，每一次累加 $\textit{nums}[k \times j^2 - 1]$ 的值到 $t$ 中，直到 $k \times j^2 > n$。此时更新答案为 $\textit{ans} = \max(\textit{ans}, t)$。

最后返回答案 $\textit{ans}$ 即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组的长度。

## Solution Explanation (English)

### Solution 1: Enumeration

> **Thinking**
>
> A set of indices is complete iff every pairwise product is a square, i.e. they share the same square-free kernel. Enumerate kernel $k$ and sum $\textit{nums}[k\cdot j^2-1]$ over admissible $j$.

We note that if a number can be expressed in the form of $k \times j^2$, then all numbers of this form have the same $k$.

Therefore, we can enumerate $k$ in the range $[1,..n]$, and then start enumerating $j$ from $1$, each time adding the value of $\textit{nums}[k \times j^2 - 1]$ to $t$, until $k \times j^2 > n$. At this point, update the answer to $\textit{ans} = \max(\textit{ans}, t)$.

Finally, return the answer $\textit{ans}$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["初始化最大和 ans = 0"]
    A --> B["枚举无平方因子核 k = 1..n"]
    B --> C["令 j 从 1 递增，遍历下标 k × j × j ≤ n"]
    C --> D["累加 nums[k × j × j - 1] 到当前和 t"]
    D --> E["用 t 更新全局最大和 ans"]
    E --> B
    B -->|"枚举结束"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2862 Maximum Element-Sum of a Complete Subset of Indices.js](./2862%20Maximum%20Element-Sum%20of%20a%20Complete%20Subset%20of%20Indices.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-element-sum-of-a-complete-subset-of-indices/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function maximumSum(nums) {
    let ans = 0;
    const n = nums.length;
    for(let k = 1; k <= n; ++k){
        let t = 0;
        for(let j = 1; k * j * j <= n; ++j){
            t += nums[k * j * j - 1];
        }
        ans = Math.max(ans, t);
    }
    return ans;
}
```

### Go

> 源码：[2862 Maximum Element-Sum of a Complete Subset of Indices.go](./2862%20Maximum%20Element-Sum%20of%20a%20Complete%20Subset%20of%20Indices.go)

```go
// @desc see:https://leetcode.com/problems/maximum-element-sum-of-a-complete-subset-of-indices/description/

func maximumSum(nums []int) (ans int64) {
	n := len(nums)
	for k := 1; k <= n; k++ {
		var t int64
		for j := 1; k*j*j <= n; j++ {
			t += int64(nums[k*j*j-1])
		}
		ans = max(ans, t)
	}
	return
}
```

### Rust

> 源码：[2862 Maximum Element-Sum of a Complete Subset of Indices.rs](./2862%20Maximum%20Element-Sum%20of%20a%20Complete%20Subset%20of%20Indices.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-element-sum-of-a-complete-subset-of-indices/description/

impl Solution {
    pub fn maximum_sum(nums: Vec<i32>) -> i64 {
        0i64
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [tan-wei/leetcode-rust](https://github.com/tan-wei/leetcode-rust)。
- 题目来源：[力扣中文 #2862](https://leetcode.cn/problems/maximum-element-sum-of-a-complete-subset-of-indices/description/) · [LeetCode #2862](https://leetcode.com/problems/maximum-element-sum-of-a-complete-subset-of-indices/description/)。
