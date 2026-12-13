# [3795. 不同元素和至少为 K 的最短子数组长度 (Minimum Subarray Length With Distinct Sum At Least K)](https://leetcode.cn/problems/minimum-subarray-length-with-distinct-sum-at-least-k/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-subarray-length-with-distinct-sum-at-least-k/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-subarray-length-with-distinct-sum-at-least-k/description/) | 源码：[JavaScript](./3795%20Minimum%20Subarray%20Length%20With%20Distinct%20Sum%20At%20Least%20K.js) · [Go](./3795%20Minimum%20Subarray%20Length%20With%20Distinct%20Sum%20At%20Least%20K.go) · [Rust](./3795%20Minimum%20Subarray%20Length%20With%20Distinct%20Sum%20At%20Least%20K.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code> 和一个整数 <code>k</code>。</p>

<p>返回一个 <strong>子数组</strong> 的 <strong>最小</strong> 长度，使得该子数组中出现的 <strong>不同</strong> 值之和（每个值只计算一次）<strong>至少</strong> 为 <code>k</code>。如果不存在这样的子数组，则返回 -1。</p>

<p><strong>子数组</strong> 是数组中一个连续的 <b>非空</b> 元素序列。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [2,2,3,1], k = 4</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<p>子数组 <code>[2, 3]</code> 具有不同的元素 <code>{2, 3}</code>，它们的和为 <code>2 + 3 = 5</code>，这至少为 <code>k = 4</code>。因此，答案是 2。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [3,2,3,4], k = 5</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<p>子数组 <code>[3, 2]</code> 具有不同的元素 <code>{3, 2}</code>，它们的和为 <code>3 + 2 = 5</code>，这至少为 <code>k = 5</code>。因此，答案是 2。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [5,5,4], k = 5</span></p>

<p><strong>输出：</strong> <span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<p>子数组 <code>[5]</code> 具有不同的元素 <code>{5}</code>，它们的和为 <code>5</code>，这 至少 为 <code>k = 5</code>。因此，答案是 1。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= k &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：滑动窗口

> **思考**
>
> 不同值之和随窗口增大不减，可用双指针。哈希表记录窗口频次，仅当某个值从 $0$ 变为 $1$ 时把该值加入和；和达到 $k$ 后收缩左端并更新最短长度。

我们用一个哈希表 $\textit{cnt}$ 来记录当前窗口中每个元素的出现次数，以及一个变量 $s$ 来记录当前窗口中不同元素的和。我们使用两个指针 $l$ 和 $r$ 来表示当前窗口的左右边界，初始时都指向数组的开头。初始化一个变量 $\textit{ans}$ 来记录满足条件的窗口的最小长度，初始值为 $n + 1$，其中 $n$ 是数组的长度。

我们不断移动右指针 $r$，将新的元素加入窗口，并更新 $\textit{cnt}$ 和 $s$。当 $s$ 大于或等于 $k$ 时，我们尝试移动左指针 $l$ 来缩小窗口，同时更新 $\textit{cnt}$ 和 $s$，直到 $s$ 小于 $k$。在这个过程中，我们记录满足条件的窗口的最小长度。

最后，如果 $\textit{ans} \gt n$，说明没有满足条件的窗口，返回 $-1$；否则返回 $\textit{ans}$。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是数组的长度。

## Solution Explanation (English)

### Solution 1: Sliding Window

> **Thinking**
>
> The sum of distinct values is monotone in the window, so two pointers apply. A frequency map adds a value to the sum only when its count rises from $0$ to $1$; once the sum reaches $k$ we shrink the left end and record the shortest length.

We use a hash table $\textit{cnt}$ to record the occurrence count of each element in the current window, and a variable $s$ to record the sum of distinct elements in the current window. We use two pointers $l$ and $r$ to represent the left and right boundaries of the current window, both initially pointing to the beginning of the array. We initialize a variable $\textit{ans}$ to record the minimum length of a window that satisfies the condition, with an initial value of $n + 1$, where $n$ is the length of the array.

We continuously move the right pointer $r$, adding new elements into the window and updating $\textit{cnt}$ and $s$. When $s$ is greater than or equal to $k$, we try to move the left pointer $l$ to shrink the window, updating $\textit{cnt}$ and $s$ accordingly, until $s$ is less than $k$. During this process, we record the minimum length of windows that satisfy the condition.

Finally, if $\textit{ans} \gt n$, it means no valid window exists, and we return $-1$; otherwise we return $\textit{ans}$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums 与阈值 k"]) --> A["初始化左指针 l = 0 频次表 cnt 与不同元素和 s = 0"]
    A --> B["右指针 r 遍历数组将 nums[r] 频次加一"]
    B --> C{"nums[r] 频次刚变为 1?"}
    C -->|"是"| D["累加 s += nums[r]"]
    C -->|"否"| E{"当前窗口和 s ≥ k?"}
    D --> E
    E -->|"是"| F["更新最短长度并移出左端元素维护 cnt 与 s"]
    F --> E
    E -->|"否"| B
    B -->|"遍历结束"| Z(["返回最短长度或 -1"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3795 Minimum Subarray Length With Distinct Sum At Least K.js](./3795%20Minimum%20Subarray%20Length%20With%20Distinct%20Sum%20At%20Least%20K.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-subarray-length-with-distinct-sum-at-least-k/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
function minLength(nums, k) {
    const n = nums.length;
    let ans = n + 1;
    const cnt = new Map();
    let l = 0;
    let s = 0;
    for(let r = 0; r < n; ++r){
        cnt.set(nums[r], (cnt.get(nums[r]) ?? 0) + 1);
        if (cnt.get(nums[r]) === 1) {
            s += nums[r];
        }
        while(s >= k){
            ans = Math.min(ans, r - l + 1);
            cnt.set(nums[l], (cnt.get(nums[l]) ?? 0) - 1);
            if (cnt.get(nums[l]) === 0) {
                s -= nums[l];
            }
            ++l;
        }
    }
    return ans > n ? -1 : ans;
}
```

### Go

> 源码：[3795 Minimum Subarray Length With Distinct Sum At Least K.go](./3795%20Minimum%20Subarray%20Length%20With%20Distinct%20Sum%20At%20Least%20K.go)

```go
// @desc see:https://leetcode.com/problems/minimum-subarray-length-with-distinct-sum-at-least-k/description/

func minLength(nums []int, k int) int {
	n := len(nums)
	ans := n + 1
	cnt := map[int]int{}
	l := 0
	var s int64 = 0
	for r := 0; r < n; r++ {
		cnt[nums[r]]++
		if cnt[nums[r]] == 1 {
			s += int64(nums[r])
		}
		for s >= int64(k) {
			if r-l+1 < ans {
				ans = r - l + 1
			}
			if cnt[nums[l]]--; cnt[nums[l]] == 0 {
				s -= int64(nums[l])
			}
			l++
		}
	}
	if ans > n {
		return -1
	}
	return ans
}
```

### Rust

> 源码：[3795 Minimum Subarray Length With Distinct Sum At Least K.rs](./3795%20Minimum%20Subarray%20Length%20With%20Distinct%20Sum%20At%20Least%20K.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-subarray-length-with-distinct-sum-at-least-k/description/

use std::collections::HashMap;

impl Solution {
    pub fn min_length(nums: Vec<i32>, k: i32) -> i32 {
        let n = nums.len();
        let k = k as i64;
        let mut ans = n + 1;
        let mut cnt: HashMap<i32, usize> = HashMap::new();
        let mut l = 0;
        let mut s = 0i64;
        for r in 0..n {
            let entry = cnt.entry(nums[r]).or_insert(0);
            *entry += 1;
            if *entry == 1 {
                s += nums[r] as i64;
            }
            while s >= k {
                ans = ans.min(r - l + 1);
                let left_cnt = cnt.get_mut(&nums[l]).unwrap();
                *left_cnt -= 1;
                if *left_cnt == 0 {
                    s -= nums[l] as i64;
                }
                l += 1;
            }
        }
        if ans > n { -1 } else { ans as i32 }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3795](https://leetcode.cn/problems/minimum-subarray-length-with-distinct-sum-at-least-k/description/) · [LeetCode #3795](https://leetcode.com/problems/minimum-subarray-length-with-distinct-sum-at-least-k/description/)。
