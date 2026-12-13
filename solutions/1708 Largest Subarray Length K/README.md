# [1708. 长度为 K 的最大子数组 (Largest Subarray Length K) 🔒](https://leetcode.cn/problems/largest-subarray-length-k/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/largest-subarray-length-k/description/) · [LeetCode 英文题面](https://leetcode.com/problems/largest-subarray-length-k/description/) | 源码：[JavaScript](./1708%20Largest%20Subarray%20Length%20K.js) · [Go](./1708%20Largest%20Subarray%20Length%20K.go) · [Rust](./1708%20Largest%20Subarray%20Length%20K.rs)

## 题目描述

<p>在数组&nbsp;<code>A</code>&nbsp;和数组 <code>B</code>&nbsp;中，对于第一个满足 <code>A[i] != B[i]</code>&nbsp;的索引&nbsp;<code>i</code>&nbsp;，当 <code>A[i] &gt; B[i]</code>&nbsp;时，数组 <code>A</code> 大于数组 <code>B</code>。</p>

<p>例如，对于索引从 <code>0</code> 开始的数组：</p>

<ul>
	<li><code>[1,3,2,4] &gt; [1,2,2,4]</code>&nbsp;，因为在索引&nbsp;<code>1</code>&nbsp;上，&nbsp;<code>3 &gt; 2</code>。</li>
	<li><code>[1,4,4,4] &lt; [2,1,1,1]</code>&nbsp;，因为在索引 <code>0</code> 上，&nbsp;<code>1 &lt; 2</code>。</li>
</ul>

<p>一个数组的子数组是原数组上的一个连续子序列。</p>

<p>给定一个包含<strong>不同</strong>整数的整数类型数组&nbsp;<code>nums</code>&nbsp;，返回&nbsp;<code>nums</code>&nbsp;中长度为 <code>k</code> 的最大子数组。</p>

<p>&nbsp;</p>

<p><b>示例 1:</b></p>

<pre>
<strong>输入:</strong> nums = [1,4,5,2,3], k = 3
<strong>输出:</strong> [5,2,3]
<strong>解释:</strong> 长度为 3 的子数组有： [1,4,5]、 [4,5,2] 和 [5,2,3]。
在这些数组中， [5,2,3] 是最大的。</pre>

<p><b>示例</b><strong> 2:</strong></p>

<pre>
<strong>输入:</strong> nums = [1,4,5,2,3], k = 4
<strong>输出:</strong> [4,5,2,3]
<strong>解释:</strong> 长度为 4 的子数组有： [1,4,5,2] 和 [4,5,2,3]。
在这些数组中， [4,5,2,3] 是最大的。</pre>

<p><strong>示例 3:</strong></p>

<pre>
<strong>输入:</strong> nums = [1,4,5,2,3], k = 1
<strong>输出:</strong> [5]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= k &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>nums</code>&nbsp;中的所有整数都是<strong>不同</strong>的。</li>
</ul>

<p>&nbsp;</p>
<b>进阶：</b>如果允许&nbsp;<code>nums</code>&nbsp;中存在相同元素，你该如何解决该问题？

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 长度为 $k$ 的子数组中，字典序最大者由其第一个元素决定，因为数组元素互不相同。
>
> 合法起点落在 $[0,n-k]$。在该区间取最大值的下标 $i$，子数组即为 $\textit{nums}[i..i+k)$。一次遍历即可。

数组中所有整数都不同，我们可以先在 $[0,..n-k]$ 范围内找到最大的元素的下标，然后从该下标开始取 $k$ 个元素即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为数组的长度。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> Among subarrays of length $k$, the lexicographically largest is decided by its first element, since all values are distinct.
>
> Valid starts lie in $[0,n-k]$. Take the index $i$ of the maximum in that range; the answer is $\textit{nums}[i..i+k)$. One scan suffices.

All integers in the array are distinct, so we can first find the index of the maximum element in the range $[0,..n-k]$, and then take $k$ elements starting from this index.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入互异数组 nums 与长度 k"]) --> A["初始化最大起点下标 j = 0"]
    A --> B["在范围 [1, n - k] 内遍历候选起点 i"]
    B --> C{"nums[i] 大于 nums[j]?"}
    C -->|"是"| D["更新最佳起点 j = i"]
    C -->|"否"| B
    D --> B
    B --> Z(["截取并返回 nums[j .. j + k - 1]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1708 Largest Subarray Length K.js](./1708%20Largest%20Subarray%20Length%20K.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/largest-subarray-length-k/description/
 */

function largestSubarray(nums, k) {
    let j = 0;
    for(let i = 1; i < nums.length - k + 1; ++i){
        if (nums[j] < nums[i]) {
            j = i;
        }
    }
    return nums.slice(j, j + k);
}
```

### Go

> 源码：[1708 Largest Subarray Length K.go](./1708%20Largest%20Subarray%20Length%20K.go)

```go
// @desc see:https://leetcode.com/problems/largest-subarray-length-k/description/

func largestSubarray(nums []int, k int) []int {
	j := 0
	for i := 1; i < len(nums)-k+1; i++ {
		if nums[j] < nums[i] {
			j = i
		}
	}
	return nums[j : j+k]
}
```

### Rust

> 源码：[1708 Largest Subarray Length K.rs](./1708%20Largest%20Subarray%20Length%20K.rs)

```rust
// @desc see:https://leetcode.com/problems/largest-subarray-length-k/description/

impl Solution {
    pub fn largest_subarray(nums: Vec<i32>, k: i32) -> Vec<i32> {
        let mut j = 0;
        for i in 1..=nums.len() - (k as usize) {
            if nums[i] > nums[j] {
                j = i;
            }
        }
        nums[j..j + (k as usize)].to_vec()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1708](https://leetcode.cn/problems/largest-subarray-length-k/description/) · [LeetCode #1708](https://leetcode.com/problems/largest-subarray-length-k/description/)。
