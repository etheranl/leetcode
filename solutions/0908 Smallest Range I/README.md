# [908. 最小差值 I (Smallest Range I)](https://leetcode.cn/problems/smallest-range-i/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/smallest-range-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/smallest-range-i/description/) | 源码：[JavaScript](./908%20Smallest%20Range%20I.js) · [Go](./908%20Smallest%20Range%20I.go) · [Rust](./908%20Smallest%20Range%20I.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code>，和一个整数 <code>k</code> 。</p>

<p>在一个操作中，您可以选择 <code>0 &lt;= i &lt; nums.length</code> 的任何索引 <code>i</code> 。将 <code>nums[i]</code> 改为 <code>nums[i] + x</code> ，其中 <code>x</code> 是一个范围为 <code>[-k, k]</code> 的任意整数。对于每个索引 <code>i</code> ，最多 <strong>只能 </strong>应用 <strong>一次</strong> 此操作。</p>

<p><code>nums</code>&nbsp;的&nbsp;<strong>分数&nbsp;</strong>是&nbsp;<code>nums</code>&nbsp;中最大和最小元素的差值。&nbsp;</p>

<p><em>在对&nbsp; <code>nums</code> 中的每个索引最多应用一次上述操作后，返回&nbsp;<code>nums</code> 的最低 <strong>分数</strong></em> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [1], k = 0
<strong>输出：</strong>0
<strong>解释：</strong>分数是 max(nums) - min(nums) = 1 - 1 = 0。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [0,10], k = 2
<strong>输出：</strong>6
<strong>解释：</strong>将 nums 改为 [2,8]。分数是 max(nums) - min(nums) = 8 - 2 = 6。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,3,6], k = 3
<strong>输出：</strong>0
<strong>解释：</strong>将 nums 改为 [4,4,4]。分数是 max(nums) - min(nums) = 4 - 4 = 0。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>4</sup></code></li>
	<li><code>0 &lt;= nums[i] &lt;= 10<sup>4</sup></code></li>
	<li><code>0 &lt;= k &lt;= 10<sup>4</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：数学

> **思考**
>
> 每个数可加减不超过 $k$ 的整数，最终极差由变换后的最大、最小决定。全体加上同一偏移不改变极差；最优是把最大值尽量减小、最小值尽量增大，即 $\max(0,\max(\textit{nums})-\min(\textit{nums})-2k)$。

根据题目描述，我们可以将数组中的最大值减去 $k$，最小值加上 $k$，这样可以使得数组中的最大值和最小值之差变小。

因此，最终的答案就是 $\max(\textit{nums}) - \min(\textit{nums}) - 2 \times k$ 和 $0$ 之间的较大值。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Mathematics

> **Thinking**
>
> Each value may move by at most $k$, and the final score is the gap between the new maximum and minimum. A uniform shift does not change the gap. The best we can do is decrease the max and increase the min, which yields $\max(0,\max(\textit{nums})-\min(\textit{nums})-2k)$.

According to the problem description, we can subtract $k$ from the maximum value in the array and add $k$ to the minimum value in the array, which can reduce the difference between the maximum and minimum values in the array.

Therefore, the final answer is the larger value between $\max(\textit{nums}) - \min(\textit{nums}) - 2 \times k$ and $0$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums 与偏移上限 k"]) --> A["扫描求数组最大值 mx 与最小值 mi"]
    A --> B["最大值减 k、最小值加 k 后差值为 mx - mi - 2k"]
    B --> C{"差值 小于 0?"}
    C -->|"是"| D(["两极可重合，返回 0"])
    C -->|"否"| Z(["返回最小差值 mx - mi - 2k"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[908 Smallest Range I.js](./908%20Smallest%20Range%20I.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/smallest-range-i/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
function smallestRangeI(nums, k) {
    const mx = Math.max(...nums);
    const mi = Math.min(...nums);
    return Math.max(mx - mi - k * 2, 0);
}
```

### Go

> 源码：[908 Smallest Range I.go](./908%20Smallest%20Range%20I.go)

```go
// @desc see:https://leetcode.com/problems/smallest-range-i/description/

func smallestRangeI(nums []int, k int) int {
	mi, mx := slices.Min(nums), slices.Max(nums)
	return max(0, mx-mi-k*2)
}
```

### Rust

> 源码：[908 Smallest Range I.rs](./908%20Smallest%20Range%20I.rs)

```rust
// @desc see:https://leetcode.com/problems/smallest-range-i/description/

impl Solution {
    pub fn smallest_range_i(nums: Vec<i32>, k: i32) -> i32 {
        let max = nums.iter().max().unwrap();
        let min = nums.iter().min().unwrap();
        (0).max(max - min - k * 2)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #908](https://leetcode.cn/problems/smallest-range-i/description/) · [LeetCode #908](https://leetcode.com/problems/smallest-range-i/description/)。
