# [3940. 限制有序数组中的元素出现次数 (Limit Occurrences in Sorted Array)](https://leetcode.cn/problems/limit-occurrences-in-sorted-array/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`双指针`
>
> [力扣中文题面](https://leetcode.cn/problems/limit-occurrences-in-sorted-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/limit-occurrences-in-sorted-array/description/) | 源码：[JavaScript](./3940%20Limit%20Occurrences%20in%20Sorted%20Array.js) · [Go](./3940%20Limit%20Occurrences%20in%20Sorted%20Array.go) · [Rust](./3940%20Limit%20Occurrences%20in%20Sorted%20Array.rs)

## 题目描述

<p>给你一个&nbsp;<strong>按升序排序&nbsp;</strong>的整数数组 <code>nums</code> 和一个整数 <code>k</code>。</p>

<p>返回一个数组，使得每个<strong>&nbsp;不同</strong>&nbsp;元素最多出现 <code>k</code> 次，同时保持 <code>nums</code> 中元素的相对顺序不变。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,1,1,2,2,3], k = 2</span></p>

<p><strong>输出：</strong> <span class="example-io">[1,1,2,2,3]</span></p>

<p><strong>解释：</strong></p>

<p>每个元素最多可以出现 2 次。</p>

<ul>
	<li>元素 1 出现了 3 次，因此只保留其中 2 次。</li>
	<li>元素 2 出现了 2 次，因此全部保留。</li>
	<li>元素 3 出现了 1 次，因此保留。</li>
</ul>

<p>因此，结果数组为 <code>[1, 1, 2, 2, 3]</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,2,3], k = 1</span></p>

<p><strong>输出：</strong> <span class="example-io">[1,2,3]</span></p>

<p><strong>解释：</strong></p>

<p>所有元素都互不相同，且已经最多只出现一次，因此数组保持不变。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 100</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 100</code></li>
	<li><code>nums</code> 按非递减顺序排序。</li>
	<li><code>1 &lt;= k &lt;= nums.length</code></li>
</ul>

<p>&nbsp;</p>

<p><strong>进阶：</strong></p>

<ul>
	<li>你能使用原地算法，并仅使用 <code>O(1)</code> 额外空间解决该问题吗？</li>
	<li>注意：用于返回结果或调整结果大小所占用的空间不计入上述空间复杂度，因为有些语言不支持原地调整数组大小。</li>
</ul>

## 解题思路（中文）

### 方法一：双指针

> **思考**
>
> 数组已有序，相同值连成一段。需要把每段长度截到至多 $k$，并原地写出前缀。
>
> 快慢指针即可：慢指针 $l$ 指向下一个写入位，快指针 $r$ 扫描；值变化则计数归 $1$，否则加一，仅当计数 $\le k$ 时写入并推进 $l$。
>
> $n\le 100$，线性扫描足够。

我们定义两个指针 $l$ 和 $r$，分别表示当前处理的元素和下一个要处理的元素。我们还定义一个计数器 $\textit{cnt}$ 来记录当前元素出现的次数。初始时 $l$ 和 $\textit{cnt}$ 都为 1。

然后，我们从 $r = 1$ 开始遍历数组：

1. 如果当前元素 $\textit{nums}[r]$ 与前一个元素 $\textit{nums}[r - 1]$ 不同，则说明我们遇到了一个新的元素，我们将计数器 $\textit{cnt}$ 重置为 1。
2. 如果当前元素 $\textit{nums}[r]$ 与前一个元素 $\textit{nums}[r - 1]$ 相同，则说明我们遇到了一个重复的元素，我们将计数器 $\textit{cnt}$ 加 1。

如果计数器 $\textit{cnt}$ 小于或等于 $k$，则说明当前元素出现的次数没有超过限制，我们将其保留在数组中，即将 $\textit{nums}[l]$ 设置为 $\textit{nums}[r]$，并将指针 $l$ 向右移动一位。

最后，我们返回数组的前 $l$ 个元素，即 $\textit{nums}[:l]$。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组的长度。

## Solution Explanation (English)

### Solution 1: Two Pointers

> **Thinking**
>
> The array is already sorted, so equal values form runs. Each run must be clipped to length $k$ and written back as a prefix.
>
> A slow pointer $l$ marks the next write, a fast pointer $r$ scans. A value change resets the counter to $1$, otherwise it grows; a write happens only while the counter is at most $k$.
>
> $n\le 100$, so one linear scan is enough.

We define two pointers, $l$ and $r$, where $l$ is the write position and $r$ is the current read position. We also use a counter $\textit{cnt}$ to record how many times the current value has appeared. Initially, both $l$ and $\textit{cnt}$ are set to 1.

Then we traverse the array starting from $r = 1$:

1. If $\textit{nums}[r] \ne \textit{nums}[r - 1]$, we meet a new value, so reset $\textit{cnt}$ to 1.
2. If $\textit{nums}[r] = \textit{nums}[r - 1]$, it is a duplicate, so increment $\textit{cnt}$ by 1.

If $\textit{cnt} \le k$, the occurrence limit is not exceeded, so we keep this element by writing $\textit{nums}[r]$ to $\textit{nums}[l]$, then move $l$ one step to the right.

Finally, return the first $l$ elements, i.e., $\textit{nums}[:l]$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入有序数组 nums 与上限 k"]) --> A["初始化写指针 l=1 与计数 cnt=1"]
    A --> B["快指针 r 从 1 向右扫描数组"]
    B --> C{"nums[r] 是否等于 nums[r-1]?"}
    C -->|"是"| D["频次 cnt 加 1"]
    C -->|"否"| E["重置频次 cnt = 1"]
    D --> F{"cnt ≤ k?"}
    E --> F
    F -->|"是"| G["原地写入 nums[l]=nums[r] 且 l++"]
    F -->|"否"| B
    G --> B
    B -->|"扫描完毕"| Z(["返回截取后的前 l 个元素"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3940 Limit Occurrences in Sorted Array.js](./3940%20Limit%20Occurrences%20in%20Sorted%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/limit-occurrences-in-sorted-array/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number[]}
 */
function limitOccurrences(nums, k) {
    const n = nums.length;
    let cnt = 1;
    let l = 1;
    for(let r = 1; r < n; r++){
        if (nums[r] !== nums[r - 1]) {
            cnt = 1;
        } else {
            cnt++;
        }
        if (cnt <= k) {
            nums[l] = nums[r];
            l++;
        }
    }
    return nums.slice(0, l);
}
```

### Go

> 源码：[3940 Limit Occurrences in Sorted Array.go](./3940%20Limit%20Occurrences%20in%20Sorted%20Array.go)

```go
// @desc see:https://leetcode.com/problems/limit-occurrences-in-sorted-array/description/

func limitOccurrences(nums []int, k int) []int {
	n := len(nums)
	cnt, l := 1, 1

	for r := 1; r < n; r++ {
		if nums[r] != nums[r-1] {
			cnt = 1
		} else {
			cnt++
		}

		if cnt <= k {
			nums[l] = nums[r]
			l++
		}
	}

	return nums[:l]
}
```

### Rust

> 源码：[3940 Limit Occurrences in Sorted Array.rs](./3940%20Limit%20Occurrences%20in%20Sorted%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/limit-occurrences-in-sorted-array/description/

impl Solution {
    pub fn limit_occurrences(nums: Vec<i32>, k: i32) -> Vec<i32> {
        let mut nums = nums;
        let mut prev = 0;
        let mut x = 0;

        nums.retain(|&num| {
            if num == prev {
                if x == 1 {
                    return false;
                }

                x -= 1;
            } else {
                prev = num;
                x = k;
            }

            true
        });

        nums
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3940](https://leetcode.cn/problems/limit-occurrences-in-sorted-array/description/) · [LeetCode #3940](https://leetcode.com/problems/limit-occurrences-in-sorted-array/description/)。
