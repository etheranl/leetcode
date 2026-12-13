# [910. 最小差值 II (Smallest Range II)](https://leetcode.cn/problems/smallest-range-ii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`数学`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/smallest-range-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/smallest-range-ii/description/) | 源码：[JavaScript](./910%20Smallest%20Range%20II.js) · [Go](./910%20Smallest%20Range%20II.go) · [Rust](./910%20Smallest%20Range%20II.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code>，和一个整数&nbsp;<code>k</code> 。</p>

<p>对于每个下标 <code>i</code>（<code>0 &lt;= i &lt; nums.length</code>），将 <code>nums[i]</code> 变成<strong> </strong> <code>nums[i] + k</code> 或 <code>nums[i] - k</code> 。</p>

<p><code>nums</code> 的 <strong>分数</strong> 是 <code>nums</code> 中最大元素和最小元素的差值。</p>

<p>在更改每个下标对应的值之后，返回 <code>nums</code> 的最小 <strong>分数</strong> 。</p>

<p>&nbsp;</p>

<ol>
</ol>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [1], k = 0
<strong>输出：</strong>0
<strong>解释：</strong>分数 = max(nums) - min(nums) = 1 - 1 = 0 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [0,10], k = 2
<strong>输出：</strong>6
<strong>解释：</strong>将数组变为 [2, 8] 。分数 = max(nums) - min(nums) = 8 - 2 = 6 。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,3,6], k = 3
<strong>输出：</strong>3
<strong>解释：</strong>将数组变为 [4, 6, 3] 。分数 = max(nums) - min(nums) = 6 - 3 = 3 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>4</sup></code></li>
	<li><code>0 &lt;= nums[i] &lt;= 10<sup>4</sup></code></li>
	<li><code>0 &lt;= k &lt;= 10<sup>4</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心 + 枚举

> **思考**
>
> 每个数只能 $+k$ 或 $-k$，枚举 $2^n$ 种分配不可行。排序后，较小的应倾向 $+k$，较大的倾向 $-k$，最优划分是某个前缀加 $k$、后缀减 $k$。
>
> 枚举分界 $i$，新的最小值为 $\min(\textit{nums}[0]+k,\,\textit{nums}[i]-k)$，最大值为 $\max(\textit{nums}[i-1]+k,\,\textit{nums}[-1]-k)$，取所有极差与原极差的最小值。

根据题目要求，我们需要求数组中的元素最大值与最小值差值的最小值。每个元素可以加上或者减去 $k$，因此我们可以将数组中的元素分为两部分，一部分加上 $k$，一部分减去 $k$。那么，我们应该将数组中的较大值减去 $k$，较小值加上 $k$，这样才能保证最大值与最小值的差值最小。

因此，我们可以先将数组排序，然后枚举数组中的每个元素，将其分为两部分，一部分加上 $k$，一部分减去 $k$，并计算最大值与最小值的差值。最后，取所有差值中的最小值即可。

时间复杂度 $O(n \log n)$，空间复杂度 $O(\log n)$。其中 $n$ 为数组的长度。

## Solution Explanation (English)

### Solution 1: Greedy + Enumeration

> **Thinking**
>
> Each value becomes $+k$ or $-k$; $2^n$ assignments are impossible. After sorting, smaller numbers should take $+k$ and larger ones $-k$, so an optimal split is a prefix of $+k$ and a suffix of $-k$.
>
> For each cut $i$, the new minimum is $\min(\textit{nums}[0]+k,\,\textit{nums}[i]-k)$ and the new maximum is $\max(\textit{nums}[i-1]+k,\,\textit{nums}[-1]-k)$. Keep the smallest gap, including the original one.

According to the problem requirements, we need to find the minimum difference between the maximum and minimum values in the array. Each element can be increased or decreased by $k$, so we can divide the elements in the array into two parts, one part increased by $k$ and the other part decreased by $k$. Therefore, we should decrease the larger values in the array by $k$ and increase the smaller values by $k$ to ensure the minimum difference between the maximum and minimum values.

Therefore, we can first sort the array, then enumerate each element in the array, divide it into two parts, one part increased by $k$ and the other part decreased by $k$, and calculate the difference between the maximum and minimum values. Finally, take the minimum value among all differences.

The time complexity is $O(n \log n)$, and the space complexity is $O(\log n)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums 与整数 k"]) --> A["升序排序 nums，初始化 ans = nums[-1] - nums[0]"]
    A --> B["枚举分界点 i ∈ [1, n-1]：前缀加 k、后缀减 k"]
    B --> C["计算新最小值 mi = min(nums[0] + k, nums[i] - k)"]
    C --> D["计算新最大值 mx = max(nums[-1] - k, nums[i-1] + k)"]
    D --> E["更新最小极差 ans = min(ans, mx - mi)"]
    E --> Z(["枚举完成，返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[910 Smallest Range II.js](./910%20Smallest%20Range%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/smallest-range-ii/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
function smallestRangeII(nums, k) {
    nums.sort((a, b)=>a - b);
    let ans = nums.at(-1) - nums[0];
    for(let i = 1; i < nums.length; ++i){
        const mi = Math.min(nums[0] + k, nums[i] - k);
        const mx = Math.max(nums.at(-1) - k, nums[i - 1] + k);
        ans = Math.min(ans, mx - mi);
    }
    return ans;
}
```

### Go

> 源码：[910 Smallest Range II.go](./910%20Smallest%20Range%20II.go)

```go
// @desc see:https://leetcode.com/problems/smallest-range-ii/description/

func smallestRangeII(nums []int, k int) int {
	sort.Ints(nums)
	n := len(nums)
	ans := nums[n-1] - nums[0]
	for i := 1; i < n; i++ {
		mi := min(nums[0]+k, nums[i]-k)
		mx := max(nums[i-1]+k, nums[n-1]-k)
		ans = min(ans, mx-mi)
	}
	return ans
}
```

### Rust

> 源码：[910 Smallest Range II.rs](./910%20Smallest%20Range%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/smallest-range-ii/description/

impl Solution {
    pub fn smallest_range_ii(nums: Vec<i32>, k: i32) -> i32 {
        let mut nums = nums;

        nums.sort_unstable();

        let first = *nums.first().unwrap();
        let last = *nums.last().unwrap();
        let mut result = last - first;

        for (&left, &right) in nums.iter().zip(&nums[1..]) {
            result = result.min((last - k).max(left + k) - (first + k).min(right - k));
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #910](https://leetcode.cn/problems/smallest-range-ii/description/) · [LeetCode #910](https://leetcode.com/problems/smallest-range-ii/description/)。
