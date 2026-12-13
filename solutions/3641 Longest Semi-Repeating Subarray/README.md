# [3641. 最长半重复子数组 (Longest Semi-Repeating Subarray) 🔒](https://leetcode.cn/problems/longest-semi-repeating-subarray/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/longest-semi-repeating-subarray/description/) · [LeetCode 英文题面](https://leetcode.com/problems/longest-semi-repeating-subarray/description/) | 源码：[JavaScript](./3641%20Longest%20Semi-Repeating%20Subarray.js) · [Go](./3641%20Longest%20Semi-Repeating%20Subarray.go) · [Rust](./3641%20Longest%20Semi-Repeating%20Subarray.rs)

## 题目描述

<p>给定一个长度为  <code>n</code>&nbsp;的整数数组&nbsp;<code>nums</code>&nbsp;和一个整数 <code>k</code>。</p>

<p><strong>半重复&nbsp;</strong>子数组是指最多有 <code>k</code> 个元素重复（即出现超过一次）的连续子数组。</p>

<p>返回&nbsp;<code>nums</code>&nbsp;中最长 <strong>半重复</strong>&nbsp;子数组的长度。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [1,2,3,1,2,3,4], k = 2</span></p>

<p><strong>输出：</strong><span class="example-io">6</span></p>

<p><strong>解释：</strong></p>

<p>最长的半重复子数组是&nbsp;<code>[2, 3, 1, 2, 3, 4]</code>，其中有 2 个重复元素（2 和 3）。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [1,1,1,1,1], k = 4</span></p>

<p><span class="example-io"><b>输出：</b>5</span></p>

<p><strong>解释：</strong></p>

<p>最长的半重复子数组是&nbsp;<code>[1, 1, 1, 1, 1]</code>，其中只有 1 个重复元素（1）。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [1,1,1,1,1], k = 0</span></p>

<p><span class="example-io"><b>输出：</b>1</span></p>

<p><strong>解释：</strong></p>

<p>最长的半重复子数组是&nbsp;<code>[1]</code>，其中没有重复元素。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= k &lt;= nums.length</code></li>
</ul>

## 解题思路（中文）

### 方法一：滑动窗口

> **思考**
>
> 半重复指窗口内「出现次数不少于 $2$ 的不同值」不超过 $k$ 个。窗口越长越容易超标，右端前进时左端只需右移，可用滑动窗口。
>
> 哈希表记频次。某值从 $1$ 变为 $2$ 时重复种类加一，从 $2$ 变为 $1$ 时减一。当重复种类大于 $k$ 时收缩左端。
>
> 每个位置进出窗口一次，维护最长合法长度。

我们使用双指针 $l$ 和 $r$ 维护一个滑动窗口，右指针不断向右移动，并使用哈希表 $\textit{cnt}$ 记录每个元素在当前窗口内出现的次数。

当某个元素的出现次数从 $1$ 变为 $2$ 时，表示当前有一个新的重复元素，我们将重复元素的计数器 $\textit{cur}$ 加 $1$。当重复元素的计数器大于 $k$ 时，说明当前窗口不满足条件，我们需要移动左指针，直到重复元素的计数器不大于 $k$ 为止。在移动左指针的过程中，如果某个元素的出现次数从 $2$ 变为 $1$，表示当前少了一个重复元素，我们将重复元素的计数器减 $1$。然后，我们更新答案，即 $\textit{ans} = \max(\textit{ans}, r - l + 1)$。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Sliding Window

> **Thinking**
>
> A window is semi-repeating when the number of values that occur at least twice is at most $k$. Longer windows are stricter, so the left end only moves right as the right end advances.
>
> A frequency map updates a counter of repeated values: increment when a count rises from $1$ to $2$, decrement when it falls from $2$ to $1$. Shrink the left side while that counter exceeds $k$.
>
> Each index enters and leaves once; the answer is the longest legal window.

We use two pointers $l$ and $r$ to maintain a sliding window, where the right pointer continuously moves to the right, and we use a hash table $\textit{cnt}$ to record the number of occurrences of each element within the current window.

When the occurrence count of an element changes from $1$ to $2$, it indicates that there is a new repeating element, so we increment the repeating element counter $\textit{cur}$ by $1$. When the repeating element counter exceeds $k$, it means the current window does not satisfy the condition, and we need to move the left pointer until the repeating element counter is no greater than $k$. During the process of moving the left pointer, if the occurrence count of an element changes from $2$ to $1$, it indicates that there is one less repeating element, so we decrement the repeating element counter by $1$. Then, we update the answer, i.e., $\textit{ans} = \max(\textit{ans}, r - l + 1)$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums 与 k"]) --> A["初始化频次表 cnt, l=0, cur=0"]
    A --> B["右移 r, cnt[nums[r]] 加一"]
    B --> C{"cnt[nums[r]] 等于 2?"}
    C -->|"是"| D["重复种类 cur 加一"]
    C -->|"否"| E{"cur 大于 k?"}
    D --> E
    E -->|"是"| F["左移 l 减频次, 降到 1 则 cur 减一"]
    F --> E
    E -->|"否"| G["更新最大长度 r - l + 1 并继续"]
    G --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3641 Longest Semi-Repeating Subarray.js](./3641%20Longest%20Semi-Repeating%20Subarray.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/longest-semi-repeating-subarray/description/
 */

function longestSubarray(nums, k) {
    const cnt = new Map();
    let [ans, cur, l] = [
        0,
        0,
        0
    ];
    for(let r = 0; r < nums.length; r++){
        cnt.set(nums[r], (cnt.get(nums[r]) || 0) + 1);
        if (cnt.get(nums[r]) === 2) {
            cur++;
        }
        while(cur > k){
            cnt.set(nums[l], cnt.get(nums[l]) - 1);
            if (cnt.get(nums[l]) === 1) {
                cur--;
            }
            l++;
        }
        ans = Math.max(ans, r - l + 1);
    }
    return ans;
}
```

### Go

> 源码：[3641 Longest Semi-Repeating Subarray.go](./3641%20Longest%20Semi-Repeating%20Subarray.go)

```go
// @desc see:https://leetcode.com/problems/longest-semi-repeating-subarray/description/

func longestSubarray(nums []int, k int) (ans int) {
	cnt := make(map[int]int)
	cur, l := 0, 0
	for r := 0; r < len(nums); r++ {
		if cnt[nums[r]]++; cnt[nums[r]] == 2 {
			cur++
		}
		for cur > k {
			if cnt[nums[l]]--; cnt[nums[l]] == 1 {
				cur--
			}
			l++
		}
		ans = max(ans, r-l+1)
	}
	return
}
```

### Rust

> 源码：[3641 Longest Semi-Repeating Subarray.rs](./3641%20Longest%20Semi-Repeating%20Subarray.rs)

```rust
// @desc see:https://leetcode.com/problems/longest-semi-repeating-subarray/description/

use std::collections::HashMap;

impl Solution {
    pub fn longest_subarray(nums: Vec<i32>, k: i32) -> i32 {
        let mut cnt = HashMap::new();
        let mut ans = 0;
        let mut cur = 0;
        let mut l = 0;

        for r in 0..nums.len() {
            let entry = cnt.entry(nums[r]).or_insert(0);
            *entry += 1;
            if *entry == 2 {
                cur += 1;
            }

            while cur > k {
                let entry = cnt.entry(nums[l]).or_insert(0);
                *entry -= 1;
                if *entry == 1 {
                    cur -= 1;
                }
                l += 1;
            }

            ans = ans.max(r - l + 1);
        }

        ans as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3641](https://leetcode.cn/problems/longest-semi-repeating-subarray/description/) · [LeetCode #3641](https://leetcode.com/problems/longest-semi-repeating-subarray/description/)。
