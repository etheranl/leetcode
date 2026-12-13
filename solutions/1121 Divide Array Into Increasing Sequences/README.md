# [1121. 将数组分成几个递增序列 (Divide Array Into Increasing Sequences) 🔒](https://leetcode.cn/problems/divide-array-into-increasing-sequences/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`计数`
>
> [力扣中文题面](https://leetcode.cn/problems/divide-array-into-increasing-sequences/description/) · [LeetCode 英文题面](https://leetcode.com/problems/divide-array-into-increasing-sequences/description/) | 源码：[JavaScript](./1121%20Divide%20Array%20Into%20Increasing%20Sequences.js) · [Go](./1121%20Divide%20Array%20Into%20Increasing%20Sequences.go) · [Rust](./1121%20Divide%20Array%20Into%20Increasing%20Sequences.rs)

## 题目描述

<p>给你一个 <strong>非递减</strong> 的正整数数组&nbsp;<code>nums</code>&nbsp;和整数&nbsp;<code>K</code>，判断该数组是否可以被分成一个或几个&nbsp;<strong>长度至少&nbsp;为 </strong><code>K</code><strong> 的 不相交的递增子序列</strong>。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>nums = [1,2,2,3,3,4,4], K = 3
<strong>输出：</strong>true
<strong>解释：</strong>
该数组可以分成两个子序列 [1,2,3,4] 和 [2,3,4]，每个子序列的长度都至少是 3。
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>nums = [5,6,6,7,8], K = 3
<strong>输出：</strong>false
<strong>解释：</strong>
没有办法根据条件来划分数组。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ol>
	<li><code>1 &lt;= nums.length&nbsp;&lt;= 10^5</code></li>
	<li><code>1 &lt;= K &lt;= nums.length</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10^5</code></li>
</ol>

## 解题思路（中文）

### 方法一：脑筋急转弯

> **思考**
>
> 数组已非递减，严格递增子序列不能含重复值，故出现次数最多的值必须分到不同子序列。若最多出现 $\textit{cnt}$ 次，则至少需要 $\textit{cnt}$ 条长度不小于 $k$ 的子序列，因而 $\textit{cnt}\times k\le n$ 是充要条件。
>
> 非递减数组中相同值连续，用 `groupby` 即可得到最大段长，不必再开哈希表。

我们假设可以将数组分成 $m$ 个长度至少为 $k$ 的严格递增子序列，如果数组中出现次数最多的数字的个数为 $\textit{cnt}$，那么这 $\textit{cnt}$ 个数字必须在不同的子序列中，所以 $m \geq \textit{cnt}$，又因为 $m$ 个子序列的长度至少为 $k$，因此，子序列的个数越少越好，所以 $m = \textit{cnt}$。那么 $\textit{cnt} \times k \leq n$，才能满足题意。因此，我们只需要统计数组中出现次数最多的数字的个数 $\textit{cnt}$，然后判断 $\textit{cnt} \times k \leq n$ 即可。如果是，返回 `true`，否则返回 `false`。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Quick Thinking

> **Thinking**
>
> The array is non-decreasing. A strictly increasing subsequence cannot repeat a value, so the most frequent value must occupy distinct subsequences. If it appears $\textit{cnt}$ times, at least $\textit{cnt}$ subsequences of length at least $k$ are required, i.e. $\textit{cnt}\times k\le n$.
>
> Equal values already form contiguous runs, so `groupby` yields the longest run without a hash table.

We assume that the array can be divided into $m$ strictly increasing subsequences of length at least $k$. If the number of the most frequent number in the array is $\textit{cnt}$, then these $\textit{cnt}$ numbers must be in different subsequences, so $m \geq \textit{cnt}$. Also, since the length of $m$ subsequences is at least $k$, the fewer the number of subsequences, the better, so $m = \textit{cnt}$. Therefore, $\textit{cnt} \times k \leq n$ must be satisfied. Hence, we only need to count the number of the most frequent number $\textit{cnt}$ in the array, and then judge whether $\textit{cnt} \times k \leq n$. If it is, return `true`, otherwise return `false`.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入非递减数组 nums 与 k"]) --> A["遍历统计连续相同数字频次 cur"]
    A --> B["维护最大频次 maxFreq"]
    B --> C{"是否遍历完数组?"}
    C -->|"否"| A
    C -->|"是"| D{"maxFreq × k ≤ nums.length?"}
    D -->|"是"| E(["返回 true"])
    D -->|"否"| F(["返回 false"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1121 Divide Array Into Increasing Sequences.js](./1121%20Divide%20Array%20Into%20Increasing%20Sequences.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/divide-array-into-increasing-sequences/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {boolean}
 */
var canDivideIntoSubsequences = function(nums, k) {
  let maxFrequency = 0;
  let currentFrequency = 1;

  for (let i = 1; i < nums.length; i++) {
    currentFrequency = nums[i] === nums[i - 1] ? currentFrequency + 1 : 1;
    maxFrequency = Math.max(maxFrequency, currentFrequency);
  }

  return k * maxFrequency <= nums.length;
};
```

### Go

> 源码：[1121 Divide Array Into Increasing Sequences.go](./1121%20Divide%20Array%20Into%20Increasing%20Sequences.go)

```go
// @desc see:https://leetcode.com/problems/divide-array-into-increasing-sequences/description/

func canDivideIntoSubsequences(nums []int, k int) bool {
	cnt, a := 0, 0
	for _, b := range nums {
		cnt++
		if a != b {
			cnt = 1
		}
		if cnt*k > len(nums) {
			return false
		}
		a = b
	}
	return true
}
```

### Rust

> 源码：[1121 Divide Array Into Increasing Sequences.rs](./1121%20Divide%20Array%20Into%20Increasing%20Sequences.rs)

```rust
// @desc see:https://leetcode.com/problems/divide-array-into-increasing-sequences/description/

impl Solution {
    pub fn can_divide_into_subsequences(nums: Vec<i32>, k: i32) -> bool {
        let n = nums.len();
        let mut cur = 1;
        let mut groups = 1;
        for i in 1..n {
            if nums[i] == nums[i - 1] {
                cur += 1;
            } else {
                cur = 1;
            }
            groups = groups.max(cur);
        }
        n >= k as usize * groups
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #1121](https://leetcode.cn/problems/divide-array-into-increasing-sequences/description/) · [LeetCode #1121](https://leetcode.com/problems/divide-array-into-increasing-sequences/description/)。
