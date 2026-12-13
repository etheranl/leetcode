# [3719. 最长平衡子数组 I (Longest Balanced Subarray I)](https://leetcode.cn/problems/longest-balanced-subarray-i/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`线段树`、`数组`、`哈希表`、`分治`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/longest-balanced-subarray-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/longest-balanced-subarray-i/description/) | 源码：[JavaScript](./3719%20Longest%20Balanced%20Subarray%20I.js) · [Go](./3719%20Longest%20Balanced%20Subarray%20I.go) · [Rust](./3719%20Longest%20Balanced%20Subarray%20I.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code>。</p>

<p>如果子数组中&nbsp;<strong class="something">不同偶数&nbsp;</strong>的数量等于&nbsp;<strong class="something">不同奇数&nbsp;</strong>的数量，则称该&nbsp;<strong class="something">子数组&nbsp;</strong>是&nbsp;<strong class="something">平衡的&nbsp;</strong>。</p>

<p>返回&nbsp;<strong class="something">最长&nbsp;</strong>平衡子数组的长度。</p>

<p><strong class="something">子数组&nbsp;</strong>是数组中连续且&nbsp;<strong class="something">非空&nbsp;</strong>的一段元素序列。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">nums = [2,5,4,3]</span></p>

<p><strong>输出:</strong> <span class="example-io">4</span></p>

<p><strong>解释:</strong></p>

<ul>
	<li>最长平衡子数组是 <code>[2, 5, 4, 3]</code>。</li>
	<li>它有 2 个不同的偶数 <code>[2, 4]</code> 和 2 个不同的奇数 <code>[5, 3]</code>。因此，答案是 4 。</li>
</ul>
</div>

<p><strong class="example">示例 2:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">nums = [3,2,2,5,4]</span></p>

<p><strong>输出:</strong> <span class="example-io">5</span></p>

<p><strong>解释:</strong></p>

<ul>
	<li>最长平衡子数组是 <code>[3, 2, 2, 5, 4]</code>&nbsp;。</li>
	<li>它有 2 个不同的偶数 <code>[2, 4]</code> 和 2 个不同的奇数 <code>[3, 5]</code>。因此，答案是 5。</li>
</ul>
</div>

<p><strong class="example">示例 3:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">nums = [1,2,3,2]</span></p>

<p><strong>输出:</strong> <span class="example-io">3</span></p>

<p><strong>解释:</strong></p>

<ul>
	<li>最长平衡子数组是 <code>[2, 3, 2]</code>。</li>
	<li>它有 1 个不同的偶数 <code>[2]</code> 和 1 个不同的奇数 <code>[3]</code>。因此，答案是 3。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong class="something">提示:</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 1500</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：哈希表 + 枚举

> **思考**
>
> 平衡只统计不同偶数与不同奇数的个数，重复值不应重复计数。约束允许 $O(n^2)$：固定左端点向右扫描，用集合记录已出现值，仅在首次出现时更新奇偶计数。

我们可以枚举子数组的左端点 $i$，然后从左端点开始向右枚举右端点 $j$，在枚举的过程中使用一个哈希表 $\textit{vis}$ 来记录子数组中出现过的数字，同时使用一个长度为 $2$ 的数组 $\textit{cnt}$ 来分别记录子数组中不同偶数和不同奇数的数量。当 $\textit{cnt}[0] = \textit{cnt}[1]$ 时，更新答案 $\textit{ans} = \max(\textit{ans}, j - i + 1)$。

时间复杂度 $O(n^2)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Hash Table + Enumeration

> **Thinking**
>
> Balance counts distinct even values against distinct odd values, so duplicates must not be counted twice. The limits allow $O(n^2)$: fix the left end, scan right, and update the even/odd counters only when a value first appears.

We can enumerate the left endpoint $i$ of the subarray, and then enumerate the right endpoint $j$ from the left endpoint. During the enumeration process, we use a hash table $\textit{vis}$ to record the numbers that have appeared in the subarray, and use an array $\textit{cnt}$ of length $2$ to record the count of distinct even numbers and distinct odd numbers in the subarray respectively. When $\textit{cnt}[0] = \textit{cnt}[1]$, we update the answer $\textit{ans} = \max(\textit{ans}, j - i + 1)$.

The time complexity is $O(n^2)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A{"枚举子数组左端点 i?"}
    A -->|"继续"| B["清空集合 vis 与奇偶计数 cnt[2]"]
    B --> C["向右扫描 j，若 nums[j] 首次出现则更新奇偶计数"]
    C --> D{"不同偶数数 == 不同奇数数?"}
    D -->|"是"| E["更新 ans = max(ans, j - i + 1)"]
    E --> C
    D -->|"否"| C
    C -->|"j 越界"| A
    A -->|"结束"| Z(["返回最长平衡长度 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3719 Longest Balanced Subarray I.js](./3719%20Longest%20Balanced%20Subarray%20I.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/longest-balanced-subarray-i/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function longestBalanced(nums) {
    const n = nums.length;
    let ans = 0;
    for(let i = 0; i < n; ++i){
        const vis = new Set();
        const cnt = Array(2).fill(0);
        for(let j = i; j < n; ++j){
            if (!vis.has(nums[j])) {
                vis.add(nums[j]);
                ++cnt[nums[j] & 1];
            }
            if (cnt[0] === cnt[1]) {
                ans = Math.max(ans, j - i + 1);
            }
        }
    }
    return ans;
}
```

### Go

> 源码：[3719 Longest Balanced Subarray I.go](./3719%20Longest%20Balanced%20Subarray%20I.go)

```go
// @desc see:https://leetcode.com/problems/longest-balanced-subarray-i/description/

func longestBalanced(nums []int) (ans int) {
	n := len(nums)
	for i := 0; i < n; i++ {
		vis := map[int]bool{}
		cnt := [2]int{}
		for j := i; j < n; j++ {
			if !vis[nums[j]] {
				vis[nums[j]] = true
				cnt[nums[j]&1]++
			}
			if cnt[0] == cnt[1] {
				ans = max(ans, j-i+1)
			}
		}
	}
	return
}
```

### Rust

> 源码：[3719 Longest Balanced Subarray I.rs](./3719%20Longest%20Balanced%20Subarray%20I.rs)

```rust
// @desc see:https://leetcode.com/problems/longest-balanced-subarray-i/description/

use std::collections::HashSet;

impl Solution {
    pub fn longest_balanced(nums: Vec<i32>) -> i32 {
        let n = nums.len();
        let mut ans: i32 = 0;

        for i in 0..n {
            let mut vis: HashSet<i32> = HashSet::new();
            let mut cnt = [0i32; 2];

            for j in i..n {
                if !vis.contains(&nums[j]) {
                    vis.insert(nums[j]);
                    let idx = (nums[j] & 1) as usize;
                    cnt[idx] += 1;
                }
                if cnt[0] == cnt[1] {
                    ans = ans.max((j - i + 1) as i32);
                }
            }
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3719](https://leetcode.cn/problems/longest-balanced-subarray-i/description/) · [LeetCode #3719](https://leetcode.com/problems/longest-balanced-subarray-i/description/)。
