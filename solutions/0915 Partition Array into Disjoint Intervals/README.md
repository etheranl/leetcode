# [915. 分割数组 (Partition Array into Disjoint Intervals)](https://leetcode.cn/problems/partition-array-into-disjoint-intervals/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/partition-array-into-disjoint-intervals/description/) · [LeetCode 英文题面](https://leetcode.com/problems/partition-array-into-disjoint-intervals/description/) | 源码：[JavaScript](./915%20Partition%20Array%20into%20Disjoint%20Intervals.js) · [Go](./915%20Partition%20Array%20into%20Disjoint%20Intervals.go) · [Rust](./915%20Partition%20Array%20into%20Disjoint%20Intervals.rs)

## 题目描述

<p>给定一个数组&nbsp;<code>nums</code>&nbsp;，将其划分为两个连续子数组&nbsp;<code>left</code>&nbsp;和&nbsp;<code>right</code>，&nbsp;使得：</p>

<ul>
	<li><code>left</code>&nbsp;中的每个元素都小于或等于&nbsp;<code>right</code>&nbsp;中的每个元素。</li>
	<li><code>left</code> 和&nbsp;<code>right</code>&nbsp;都是非空的。</li>
	<li><code>left</code> 的长度要尽可能小。</li>
</ul>

<p><em>在完成这样的分组后返回&nbsp;<code>left</code>&nbsp;的&nbsp;<strong>长度&nbsp;</strong></em>。</p>

<p>用例可以保证存在这样的划分方法。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [5,0,3,8,6]
<strong>输出：</strong>3
<strong>解释：</strong>left = [5,0,3]，right = [8,6]
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,1,1,0,6,12]
<strong>输出：</strong>4
<strong>解释：</strong>left = [1,1,1,0]，right = [6,12]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= nums[i] &lt;= 10<sup>6</sup></code></li>
	<li>可以保证至少有一种方法能够按题目所描述的那样对 <code>nums</code> 进行划分。</li>
</ul>

## 解题思路（中文）

### 方法一：前缀最大值 + 后缀最小值

> **思考**
>
> 划分点 $i$ 需满足左侧最大不超过右侧最小。 $n\le 10^5$，不能对每个 $i$ 再扫两边。预处理后缀最小值，再从左维护前缀最大，第一次满足 $mx\le mi[i]$ 即为最短左段（题目保证存在）。

划分后的两个子数组要满足题目要求，需要保证“数组前缀最大值”小于等于“数组后缀最小值”。

因此，我们可以先预处理出数组的后缀最小值，记录在 `mi` 数组中。

然后从前往后遍历数组，维护数组前缀的最大值 `mx`，当遍历到某个位置时，如果数组前缀最大值小于等于数组后缀最小值，那么当前位置就是划分的分界点，直接返回即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Prefix Maximum + Suffix Minimum

> **Thinking**
>
> A cut $i$ is valid when the maximum on the left is at most the minimum on the right. $n\le 10^5$, so we cannot rescan both sides for every $i$. Precompute suffix minima, then scan from the left while tracking the prefix maximum; the first index with $mx\le mi[i]$ is the shortest left part (a cut is guaranteed).

To satisfy the requirements of the problem after partitioning into two subarrays, we need to ensure that the "maximum value of the array prefix" is less than or equal to the "minimum value of the array suffix".

Therefore, we can first preprocess the minimum value of the array suffix and record it in the `mi` array.

Then, we traverse the array from front to back, maintaining the maximum value `mx` of the array prefix. When we traverse to a certain position, if the maximum value of the array prefix is less than or equal to the minimum value of the array suffix, then the current position is the dividing point of the partition, and we can return it directly.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["预处理后缀最小值数组 mi"]
    A --> B["从左遍历维护前缀最大值 mx"]
    B --> C{"mx ≤ mi[i+1]?"}
    C -->|"是"| Z(["返回最短左段长度 i+1"])
    C -->|"否"| B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[915 Partition Array into Disjoint Intervals.js](./915%20Partition%20Array%20into%20Disjoint%20Intervals.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/partition-array-into-disjoint-intervals/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var partitionDisjoint = function(nums) {
  let leftMax = nums[0];
  let currentMax = nums[0];
  let partitionIndex = 0;

  for (let i = 1; i < nums.length; i++) {
    if (nums[i] < leftMax) {
      partitionIndex = i;
      leftMax = currentMax;
    }
    currentMax = Math.max(currentMax, nums[i]);
  }

  return partitionIndex + 1;
};
```

### Go

> 源码：[915 Partition Array into Disjoint Intervals.go](./915%20Partition%20Array%20into%20Disjoint%20Intervals.go)

```go
// @desc see:https://leetcode.com/problems/partition-array-into-disjoint-intervals/description/

func partitionDisjoint(nums []int) int {
	n := len(nums)
	mi := make([]int, n+1)
	mi[n] = nums[n-1]
	for i := n - 1; i >= 0; i-- {
		mi[i] = min(nums[i], mi[i+1])
	}
	mx := 0
	for i := 1; ; i++ {
		v := nums[i-1]
		mx = max(mx, v)
		if mx <= mi[i] {
			return i
		}
	}
}
```

### Rust

> 源码：[915 Partition Array into Disjoint Intervals.rs](./915%20Partition%20Array%20into%20Disjoint%20Intervals.rs)

```rust
// @desc see:https://leetcode.com/problems/partition-array-into-disjoint-intervals/description/

impl Solution {
    pub fn partition_disjoint(nums: Vec<i32>) -> i32 {
        let (&first, rest) = nums.split_first().unwrap();
        let mut result = 1;
        let mut result_max = first;
        let mut max = first;

        for (i, &num) in (2..).zip(rest) {
            if num < result_max {
                result = i;
                result_max = max;
            } else {
                max = max.max(num);
            }
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #915](https://leetcode.cn/problems/partition-array-into-disjoint-intervals/description/) · [LeetCode #915](https://leetcode.com/problems/partition-array-into-disjoint-intervals/description/)。
