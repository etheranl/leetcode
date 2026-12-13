# [3555. 排序每个滑动窗口中最小的子数组 (Smallest Subarray to Sort in Every Sliding Window) 🔒](https://leetcode.cn/problems/smallest-subarray-to-sort-in-every-sliding-window/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`栈`、`贪心`、`数组`、`双指针`、`排序`、`单调栈`
>
> [力扣中文题面](https://leetcode.cn/problems/smallest-subarray-to-sort-in-every-sliding-window/description/) · [LeetCode 英文题面](https://leetcode.com/problems/smallest-subarray-to-sort-in-every-sliding-window/description/) | 源码：[JavaScript](./3555%20Smallest%20Subarray%20to%20Sort%20in%20Every%20Sliding%20Window.js) · [Go](./3555%20Smallest%20Subarray%20to%20Sort%20in%20Every%20Sliding%20Window.go) · [Rust](./3555%20Smallest%20Subarray%20to%20Sort%20in%20Every%20Sliding%20Window.rs)

## 题目描述

<p>给定一个整数数组&nbsp;<code>nums</code>&nbsp;和一个整数&nbsp;<code>k</code>。</p>

<p>对于每个长度为 <code>k</code>&nbsp;的连续 <span data-keyword="subarray">子数组</span>，确定必须排序的连续段的最小长度，以便整个窗口成为 <strong>非递减</strong> 的；如果窗口已经排序，则其所需长度为零。</p>

<p>返回一个长度为 <code>n − k + 1</code>&nbsp;的数组，其中每个元素对应其窗口的答案。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [1,3,2,4,5], k = 3</span></p>

<p><span class="example-io"><b>输出：</b>[2,2,0]</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li><code>nums[0...2] = [1, 3, 2]</code>。排序&nbsp;<code>[3, 2]</code> 得到&nbsp;<code>[1, 2, 3]</code>，答案是 2。</li>
	<li><code>nums[1...3] = [3, 2, 4]</code>。排序&nbsp;<code>[3, 2]</code> 得到&nbsp;<code>[2, 3, 4]</code>，答案是 2。</li>
	<li><code>nums[2...4] = [2, 4, 5]</code>&nbsp;已经有序，所以答案是 0。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [5,4,3,2,1], k = 4</span></p>

<p><span class="example-io"><b>输出：</b>[4,4]</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li><code>nums[0...3] = [5, 4, 3, 2]</code>。整个子数组必须有序，所以答案是4。</li>
	<li><code>nums[1...4] = [4, 3, 2, 1]</code>。整个子数组必须有序，所以答案是4。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 1000</code></li>
	<li><code>1 &lt;= k &lt;= nums.length</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>6</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：枚举 + 维护左侧最大值和右侧最小值

> **思考**
>
> 每个长为 $k$ 的窗口要找最短连续段，排序该段后整个窗口非降。这与「最短无序连续子数组」相同，可在窗口内从左维护最大值、从右维护最小值以定位左右边界。
>
> $n$ 与 $k$ 的乘积可接受时，对每个窗口做一次 $O(k)$ 扫描即可。若窗口已有序则左右边界保持为 $-1$，答案为 $0$。

我们可以枚举每个长度为 $k$ 的子数组，对于每个子数组 $\textit{nums}[i...i + k - 1]$，我们需要找到最小的连续段，使得排序后整个子数组都是非递减的。

对于子数组 $\textit{nums}[i...i + k - 1]$，我们可以从左到右遍历数组，维护一个最大值 $mx$，如果当前值小于 $mx$，说明当前值不在正确的位置上，我们更新右边界 $r$ 为当前位置。同理，我们可以从右到左遍历数组，维护一个最小值 $mi$，如果当前值大于 $mi$，说明当前值不在正确的位置上，我们更新左边界 $l$ 为当前位置。在初始化时，我们将 $l$ 和 $r$ 都初始化为 $-1$，如果 $l$ 和 $r$ 都没有被更新，说明数组已经有序，返回 $0$，否则返回 $r - l + 1$。

时间复杂度 $O(nk)$，空间复杂度 $O(1)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Enumeration + Maintaining Left Maximum and Right Minimum

> **Thinking**
>
> For every window of length $k$ we need the shortest subarray whose sort makes the window non-decreasing — the same task as the shortest unsorted subarray. Inside a window, a left-to-right maximum and a right-to-left minimum locate the two ends.
>
> When $n \cdot k$ is acceptable, scan each window in $O(k)$. If the window is already sorted the ends stay $-1$ and the answer is $0$.

We can enumerate every subarray of length $k$. For each subarray $\textit{nums}[i...i + k - 1]$, we need to find the smallest continuous segment such that, after sorting it, the entire subarray becomes non-decreasing.

For the subarray $\textit{nums}[i...i + k - 1]$, we can traverse from left to right, maintaining a maximum value $mx$. If the current value is less than $mx$, it means the current value is not in the correct position, so we update the right boundary $r$ to the current position. Similarly, we can traverse from right to left, maintaining a minimum value $mi$. If the current value is greater than $mi$, it means the current value is not in the correct position, so we update the left boundary $l$ to the current position. Initially, both $l$ and $r$ are set to $-1$. If neither $l$ nor $r$ is updated, it means the subarray is already sorted, so we return $0$; otherwise, we return $r - l + 1$.

The time complexity is $O(nk)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums 与窗长 k"]) --> A["枚举每个长为 k 的滑动窗口 [i, j]"]
    A --> B["同步从左维护最大值定位右边界 r"]
    B --> C["从右维护最小值定位左边界 l"]
    C --> D{"窗口本身已有序?"}
    D -->|"是"| E["记录长度为 0"]
    D -->|"否"| F["记录最短待排序子数组长 r - l + 1"]
    E --> Z(["返回各窗口结果数组"])
    F --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3555 Smallest Subarray to Sort in Every Sliding Window.js](./3555%20Smallest%20Subarray%20to%20Sort%20in%20Every%20Sliding%20Window.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/smallest-subarray-to-sort-in-every-sliding-window/description/
 */

function minSubarraySort(nums, k) {
    const inf = Infinity;
    const n = nums.length;
    const f = (i, j)=>{
        let mi = inf;
        let mx = -inf;
        let l = -1, r = -1;
        for(let p = i; p <= j; ++p){
            if (nums[p] < mx) {
                r = p;
            } else {
                mx = nums[p];
            }
            const q = j - p + i;
            if (nums[q] > mi) {
                l = q;
            } else {
                mi = nums[q];
            }
        }
        return r === -1 ? 0 : r - l + 1;
    };
    const ans = [];
    for(let i = 0; i <= n - k; ++i){
        ans.push(f(i, i + k - 1));
    }
    return ans;
}
```

### Go

> 源码：[3555 Smallest Subarray to Sort in Every Sliding Window.go](./3555%20Smallest%20Subarray%20to%20Sort%20in%20Every%20Sliding%20Window.go)

```go
// @desc see:https://leetcode.com/problems/smallest-subarray-to-sort-in-every-sliding-window/description/

func minSubarraySort(nums []int, k int) []int {
	const inf = 1 << 30
	n := len(nums)
	f := func(i, j int) int {
		mi := inf
		mx := -inf
		l, r := -1, -1
		for p := i; p <= j; p++ {
			if nums[p] < mx {
				r = p
			} else {
				mx = nums[p]
			}
			q := j - p + i
			if nums[q] > mi {
				l = q
			} else {
				mi = nums[q]
			}
		}
		if r == -1 {
			return 0
		}
		return r - l + 1
	}

	ans := make([]int, 0, n-k+1)
	for i := 0; i <= n-k; i++ {
		ans = append(ans, f(i, i+k-1))
	}
	return ans
}
```

### Rust

> 源码：[3555 Smallest Subarray to Sort in Every Sliding Window.rs](./3555%20Smallest%20Subarray%20to%20Sort%20in%20Every%20Sliding%20Window.rs)

```rust
// @desc see:https://leetcode.com/problems/smallest-subarray-to-sort-in-every-sliding-window/description/

impl Solution {
    pub fn min_subarray_sort(nums: Vec<i32>, k: i32) -> Vec<i32> {
        let k = k as usize;
        let n = nums.len();
        let f = |i: usize, j: usize| -> i32 {
            let mut mi = i32::MAX;
            let mut mx = i32::MIN;
            let mut l = -1i32;
            let mut r = -1i32;
            for p in i..=j {
                if nums[p] < mx {
                    r = p as i32;
                } else {
                    mx = nums[p];
                }
                let q = j - p + i;
                if nums[q] > mi {
                    l = q as i32;
                } else {
                    mi = nums[q];
                }
            }
            if r == -1 { 0 } else { r - l + 1 }
        };

        let mut ans = Vec::with_capacity(n - k + 1);
        for i in 0..=n - k {
            ans.push(f(i, i + k - 1));
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3555](https://leetcode.cn/problems/smallest-subarray-to-sort-in-every-sliding-window/description/) · [LeetCode #3555](https://leetcode.com/problems/smallest-subarray-to-sort-in-every-sliding-window/description/)。
