# [3634. 使数组平衡的最少移除数目 (Minimum Removals to Balance Array)](https://leetcode.cn/problems/minimum-removals-to-balance-array/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`二分查找`、`排序`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-removals-to-balance-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-removals-to-balance-array/description/) | 源码：[JavaScript](./3634%20Minimum%20Removals%20to%20Balance%20Array.js) · [Go](./3634%20Minimum%20Removals%20to%20Balance%20Array.go) · [Rust](./3634%20Minimum%20Removals%20to%20Balance%20Array.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code> 和一个整数 <code>k</code>。</p>

<p>如果一个数组的&nbsp;<strong>最大&nbsp;</strong>元素的值&nbsp;<strong>至多&nbsp;</strong>是其&nbsp;<strong>最小&nbsp;</strong>元素的 <code>k</code> 倍，则该数组被称为是&nbsp;<strong>平衡&nbsp;</strong>的。</p>

<p>你可以从 <code>nums</code> 中移除&nbsp;<strong>任意&nbsp;</strong>数量的元素，但不能使其变为&nbsp;<strong>空&nbsp;</strong>数组。</p>

<p>返回为了使剩余数组平衡，需要移除的元素的&nbsp;<strong>最小&nbsp;</strong>数量。</p>

<p><strong>注意：</strong>大小为 1 的数组被认为是平衡的，因为其最大值和最小值相等，且条件总是成立。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1:</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">nums = [2,1,5], k = 2</span></p>

<p><strong>输出：</strong><span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>移除 <code>nums[2] = 5</code> 得到 <code>nums = [2, 1]</code>。</li>
	<li>现在 <code>max = 2</code>, <code>min = 1</code>，且 <code>max &lt;= min * k</code>，因为 <code>2 &lt;= 1 * 2</code>。因此，答案是 1。</li>
</ul>
</div>

<p><strong class="example">示例 2:</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">nums = [1,6,2,9], k = 3</span></p>

<p><strong>输出：</strong><span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>移除 <code>nums[0] = 1</code> 和 <code>nums[3] = 9</code> 得到 <code>nums = [6, 2]</code>。</li>
	<li>现在 <code>max = 6</code>, <code>min = 2</code>，且 <code>max &lt;= min * k</code>，因为 <code>6 &lt;= 2 * 3</code>。因此，答案是 2。</li>
</ul>
</div>

<p><strong class="example">示例 3:</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">nums = [4,6], k = 2</span></p>

<p><strong>输出：</strong><span class="example-io">0</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>由于 <code>nums</code> 已经平衡，因为 <code>6 &lt;= 4 * 2</code>，所以不需要移除任何元素。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= k &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：排序 + 二分查找

> **思考**
>
> 剩余数组平衡当且仅当最大值不超过最小值的 $k$ 倍。删除等价于保留一段在排序后连续的子数组。 $n\le 10^5$，枚举保留集合不可行。
>
> 排序后，枚举左端 $i$ 作为最小值，则右端不能超过 $k\cdot \textit{nums}[i]$。二分找出第一个越界位置 $j$，窗口 $[i,j)$ 即可保留。
>
> 记录最长窗口，答案为 $n$ 减该长度。排序保证窗口内最值就是两端。

我们首先对数组进行排序，然后我们从小到大枚举每个元素 $\textit{nums}[i]$ 作为平衡数组的最小值，那么平衡数组的最大值 $\textit{max}$ 必须满足 $\textit{max} \leq \textit{nums}[i] \times k$。因此，我们可以使用二分查找来找到第一个大于 $\textit{nums}[i] \times k$ 的元素的下标 $j$，那么此时平衡数组的长度为 $j - i$，我们记录下最大的长度 $\textit{cnt}$，最后的答案就是数组长度减去 $\textit{cnt}$。

时间复杂度 $O(n \log n)$，空间复杂度 $O(\log n)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Sorting + Binary Search

> **Thinking**
>
> The remainder is balanced iff its maximum is at most $k$ times its minimum. Deletion is equivalent to keeping a contiguous segment after sorting. Enumerating subsets fails at $n\le 10^5$.
>
> After sorting, if $i$ is the left end (the minimum), the right end cannot exceed $k\cdot \textit{nums}[i]$. Binary search finds the first index $j$ past that bound; $[i,j)$ may be kept.
>
> Track the longest window; the answer is $n$ minus that length. Sorting makes the extrema of a window its two ends.

We first sort the array, then enumerate each element $\textit{nums}[i]$ from small to large as the minimum value of the balanced array. The maximum value $\textit{max}$ of the balanced array must satisfy $\textit{max} \leq \textit{nums}[i] \times k$. Therefore, we can use binary search to find the index $j$ of the first element greater than $\textit{nums}[i] \times k$. At this point, the length of the balanced array is $j - i$. We record the maximum length $\textit{cnt}$, and the final answer is the array length minus $\textit{cnt}$.

The time complexity is $O(n \log n)$, and the space complexity is $O(\log n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums 与倍数上限 k"]) --> A["将数组 nums 按升序排序"]
    A --> B["枚举保留区间的最小元素下标 i"]
    B --> C["二分查找第一个严格大于 k * nums[i] 的下标 j"]
    C --> D["用窗口长度 j - i 更新最大保留元素数 cnt"]
    D --> E{"是否枚举完所有左端 i?"}
    E -->|"否"| B
    E -->|"是"| Z(["返回最少移除数 n - cnt"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3634 Minimum Removals to Balance Array.js](./3634%20Minimum%20Removals%20to%20Balance%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-removals-to-balance-array/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
function minRemoval(nums, k) {
    nums.sort((a, b)=>a - b);
    const n = nums.length;
    let cnt = 0;
    for(let i = 0; i < n; ++i){
        let j = n;
        if (nums[i] * k <= nums[n - 1]) {
            const target = nums[i] * k + 1;
            j = _sortedIndexBy(nums, target, (x)=>x);
        }
        cnt = Math.max(cnt, j - i);
    }
    return n - cnt;
}

function _sortedIndexBy(a, x, fn) { const t = fn(x); let l = 0, r = a.length; while (l < r) { const m = (l + r) >>> 1; if (fn(a[m]) < t) l = m + 1; else r = m; } return l; }
```

### Go

> 源码：[3634 Minimum Removals to Balance Array.go](./3634%20Minimum%20Removals%20to%20Balance%20Array.go)

```go
// @desc see:https://leetcode.com/problems/minimum-removals-to-balance-array/description/

func minRemoval(nums []int, k int) int {
	sort.Ints(nums)
	n := len(nums)
	cnt := 0
	for i := 0; i < n; i++ {
		j := n
		if int64(nums[i])*int64(k) <= int64(nums[n-1]) {
			target := int64(nums[i])*int64(k) + 1
			j = sort.Search(n, func(x int) bool {
				return int64(nums[x]) >= target
			})
		}
		cnt = max(cnt, j-i)
	}
	return n - cnt
}
```

### Rust

> 源码：[3634 Minimum Removals to Balance Array.rs](./3634%20Minimum%20Removals%20to%20Balance%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-removals-to-balance-array/description/

impl Solution {
    pub fn min_removal(mut nums: Vec<i32>, k: i32) -> i32 {
        nums.sort();
        let mut cnt = 0;
        let n = nums.len();
        for i in 0..n {
            let mut j = n;
            let target = nums[i] as i64 * k as i64;
            if target <= nums[n - 1] as i64 {
                j = nums.partition_point(|&x| x as i64 <= target);
            }
            cnt = cnt.max(j - i);
        }
        (n - cnt) as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3634](https://leetcode.cn/problems/minimum-removals-to-balance-array/description/) · [LeetCode #3634](https://leetcode.com/problems/minimum-removals-to-balance-array/description/)。
