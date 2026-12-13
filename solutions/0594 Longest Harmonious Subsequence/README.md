# [594. 最长和谐子序列 (Longest Harmonious Subsequence)](https://leetcode.cn/problems/longest-harmonious-subsequence/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`计数`、`排序`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/longest-harmonious-subsequence/description/) · [LeetCode 英文题面](https://leetcode.com/problems/longest-harmonious-subsequence/description/) | 源码：[JavaScript](./594%20Longest%20Harmonious%20Subsequence.js) · [Go](./594%20Longest%20Harmonious%20Subsequence.go) · [Rust](./594%20Longest%20Harmonious%20Subsequence.rs)

## 题目描述

<p>和谐数组是指一个数组里元素的最大值和最小值之间的差别 <strong>正好是 <code>1</code></strong> 。</p>

<p>给你一个整数数组 <code>nums</code> ，请你在所有可能的 <span data-keyword="subsequence-array">子序列</span> 中找到最长的和谐子序列的长度。</p>

<p>数组的 <strong>子序列</strong> 是一个由数组派生出来的序列，它可以通过删除一些元素或不删除元素、且不改变其余元素的顺序而得到。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">nums = [1,3,2,2,5,2,3,7]</span></p>

<p><span class="example-io"><b>输出：</b>5</span></p>

<p><strong>解释：</strong></p>

<p>最长和谐子序列是&nbsp;<code>[3,2,2,2,3]</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [1,2,3,4]</span></p>

<p><span class="example-io"><b>输出：</b>2</span></p>

<p><strong>解释：</strong></p>

<p>最长和谐子序列是&nbsp;<code>[1,2]</code>，<code>[2,3]</code>&nbsp;和&nbsp;<code>[3,4]</code>，长度都为 2。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">nums = [1,1,1,1]</span></p>

<p><span class="example-io"><b>输出：</b>0</span></p>

<p><strong>解释：</strong></p>

<p>不存在和谐子序列。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 2 * 10<sup>4</sup></code></li>
	<li><code>-10<sup>9</sup> &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：哈希表

> **思考**
>
> 和谐子序列的最大值与最小值之差恰为 $1$。子序列可打乱顺序，因此只关心取值。枚举所有子序列不现实。
>
> 计数每个值的出现次数。对每个 $x$，若 $x+1$ 也出现，则 $\textit{cnt}[x]+\textit{cnt}[x+1]$ 就是以这两值为元素的最长和谐子序列。取这些长度的最大。

我们可以用一个哈希表 $\textit{cnt}$ 记录数组 $\textit{nums}$ 中每个元素出现的次数，然后遍历哈希表中的每个键值对 $(x, c)$，如果哈希表中存在键 $x + 1$，那么 $\textit{nums}$ 中元素 $x$ 和 $x + 1$ 出现的次数之和 $c + \textit{cnt}[x + 1]$ 就是一个和谐子序列，我们只需要在所有和谐子序列中找到最大的长度即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Hash Table

> **Thinking**
>
> A harmonious subsequence has max and min differing by exactly $1$. Order does not matter, only the values. Listing subsequences is unrealistic.
>
> Count frequencies. For each $x$ that has a neighbor $x+1$, $\textit{cnt}[x]+\textit{cnt}[x+1]$ is the longest subsequence using just those two values. Take the maximum.

We can use a hash table $\textit{cnt}$ to record the occurrence count of each element in the array $\textit{nums}$. Then, we iterate through each key-value pair $(x, c)$ in the hash table. If the key $x + 1$ exists in the hash table, then the sum of occurrences of elements $x$ and $x + 1$, $c + \textit{cnt}[x + 1]$, forms a harmonious subsequence. We just need to find the maximum length among all harmonious subsequences.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数数组 nums"]) --> A["用哈希表 count 统计各数字出现频次"]
    A --> B["初始化 best = 0, 遍历哈希表键 num"]
    B --> C{"哈希表中存在 num + 1?"}
    C -->|"是"| D["best = max(best, count[num] + count[num+1])"]
    C -->|"否"| B
    D --> B
    B --> Z(["返回最长和谐子序列长度 best"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[594 Longest Harmonious Subsequence.js](./594%20Longest%20Harmonious%20Subsequence.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/longest-harmonious-subsequence/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var findLHS = function (nums) {
  const count = new Map();
  for (const num of nums) count.set(num, (count.get(num) || 0) + 1);
  let best = 0;
  for (const [num, freq] of count) if (count.has(num + 1)) best = Math.max(best, freq + count.get(num + 1));
  return best;
};
```

### Go

> 源码：[594 Longest Harmonious Subsequence.go](./594%20Longest%20Harmonious%20Subsequence.go)

```go
// @desc see:https://leetcode.com/problems/longest-harmonious-subsequence/description/

func findLHS(nums []int) (ans int) {
	cnt := map[int]int{}
	for _, x := range nums {
		cnt[x]++
	}
	for x, c := range cnt {
		if c1, ok := cnt[x+1]; ok {
			ans = max(ans, c+c1)
		}
	}
	return
}
```

### Rust

> 源码：[594 Longest Harmonious Subsequence.rs](./594%20Longest%20Harmonious%20Subsequence.rs)

```rust
// @desc see:https://leetcode.com/problems/longest-harmonious-subsequence/description/

use std::collections::HashMap;

impl Solution {
    pub fn find_lhs(nums: Vec<i32>) -> i32 {
        let mut cnt = HashMap::new();
        for &x in &nums {
            *cnt.entry(x).or_insert(0) += 1;
        }
        let mut ans = 0;
        for (&x, &c) in &cnt {
            if let Some(&y) = cnt.get(&(x + 1)) {
                ans = ans.max(c + y);
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #594](https://leetcode.cn/problems/longest-harmonious-subsequence/description/) · [LeetCode #594](https://leetcode.com/problems/longest-harmonious-subsequence/description/)。
