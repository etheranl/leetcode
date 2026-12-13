# [3904. 最小稳定下标 II (Smallest Stable Index II)](https://leetcode.cn/problems/smallest-stable-index-ii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/smallest-stable-index-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/smallest-stable-index-ii/description/) | 源码：[JavaScript](./3904%20Smallest%20Stable%20Index%20II.js) · [Go](./3904%20Smallest%20Stable%20Index%20II.go) · [Rust](./3904%20Smallest%20Stable%20Index%20II.rs)

## 题目描述

<p>给你一个长度为 <code>n</code> 的整数数组 <code>nums</code> 和一个整数 <code>k</code>。</p>

<p>对于每个下标 <code>i</code>，定义它的&nbsp;<strong>不稳定值&nbsp;</strong>为 <code>max(nums[0..i]) - min(nums[i..n - 1])</code>。</p>

<p>换句话说：</p>

<ul>
	<li><code>max(nums[0..i])</code> 表示从下标 0 到下标 <code>i</code> 的元素中的<strong>&nbsp;最大值</strong>&nbsp;。</li>
	<li><code>min(nums[i..n - 1])</code> 表示从下标 <code>i</code> 到下标 <code>n - 1</code> 的元素中的&nbsp;<strong>最小值&nbsp;</strong>。</li>
</ul>

<p>如果某个下标 <code>i</code> 的不稳定值<strong>&nbsp;小于等于</strong> <code>k</code>，则称该下标为&nbsp;<strong>稳定下标</strong>&nbsp;。</p>

<p>返回&nbsp;<strong>最小&nbsp;</strong>的稳定下标。如果不存在这样的下标，则返回 <code>-1</code>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [5,0,1,4], k = 3</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>在下标 0 处：<code>[5]</code> 中的最大值是 5，<code>[5, 0, 1, 4]</code> 中的最小值是 0，因此不稳定值为 <code>5 - 0 = 5</code>。</li>
	<li>在下标 1 处：<code>[5, 0]</code> 中的最大值是 5，<code>[0, 1, 4]</code> 中的最小值是 0，因此不稳定值为 <code>5 - 0 = 5</code>。</li>
	<li>在下标 2 处：<code>[5, 0, 1]</code> 中的最大值是 5，<code>[1, 4]</code> 中的最小值是 1，因此不稳定值为 <code>5 - 1 = 4</code>。</li>
	<li>在下标 3 处：<code>[5, 0, 1, 4]</code> 中的最大值是 5，<code>[4]</code> 中的最小值是 4，因此不稳定值为 <code>5 - 4 = 1</code>。</li>
	<li>这是第一个不稳定值小于等于 <code>k = 3</code> 的下标，因此答案是 3。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [3,2,1], k = 1</span></p>

<p><strong>输出：</strong> <span class="example-io">-1</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>在下标 0 处，不稳定值为 <code>3 - 1 = 2</code>。</li>
	<li>在下标 1 处，不稳定值为 <code>3 - 1 = 2</code>。</li>
	<li>在下标 2 处，不稳定值为 <code>3 - 1 = 2</code>。</li>
	<li>这些值都不小于等于 <code>k = 1</code>，因此答案是 <code>-1</code>。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [0], k = 0</span></p>

<p><strong>输出：</strong> <span class="example-io">0</span></p>

<p><strong>解释：</strong></p>

<p>在下标 0 处，不稳定值为 <code>0 - 0 = 0</code>，它小于等于 <code>k = 0</code>。因此答案是 0。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>0 &lt;= k &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：预处理 + 枚举

> **思考**
>
> 本题与「最小稳定下标 I」定义相同，但 $n\le 10^5$，对每个 $i$ 重算左右最值已不可行。
>
> 不稳定值仍只由前缀最大值与后缀最小值决定，二者均可线性递推。先从右向左写出 $\textit{right}[i]$，再从左向右维护 $\textit{left}$，第一次满足 $\textit{left}-\textit{right}[i]\le k$ 的下标即为答案。

我们首先预处理出一个数组 $\textit{right}$，其中 $\textit{right}[i]$ 表示数组 $\textit{nums}$ 中从下标 $i$ 到下标 $n - 1$ 的元素中的最小值。我们可以从后往前遍历数组 $\textit{nums}$ 来计算出 $\textit{right}$ 数组。

接下来，我们从前往后遍历数组 $\textit{nums}$，维护一个变量 $\textit{left}$，表示数组 $\textit{nums}$ 中从下标 $0$ 到下标 $i$ 的元素中的最大值。对于每个下标 $i$，我们计算出不稳定值 $\textit{left} - \textit{right}[i]$，如果不稳定值小于等于 $k$，则返回下标 $i$。如果遍历结束后没有找到满足条件的下标，则返回 $-1$。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Preprocessing + Enumeration

> **Thinking**
>
> The definition matches Smallest Stable Index I, but now $n\le 10^5$, so recomputing both extrema at every index is too slow.
>
> Instability is still determined by a prefix maximum and a suffix minimum, both of which admit linear recurrences. Build $\textit{right}[i]$ from the right, then walk left-to-right with a running $\textit{left}$ and return the first index where $\textit{left}-\textit{right}[i]\le k$.

First, we preprocess an array $\textit{right}$, where $\textit{right}[i]$ represents the minimum value among the elements in $\textit{nums}$ from index $i$ to index $n - 1$. We can compute the $\textit{right}$ array by traversing $\textit{nums}$ from back to front.

Next, we traverse the $\textit{nums}$ array from front to back, maintaining a variable $\textit{left}$, which represents the maximum value among the elements in $\textit{nums}$ from index $0$ to index $i$. For each index $i$, we calculate the instability score as $\textit{left} - \textit{right}[i]$. If the instability score is less than or equal to $k$, we return index $i$. If no such index is found after the traversal, we return $-1$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the $\textit{nums}$ array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums 与阈值 k"]) --> A["逆序线性预处理后缀最小值数组 right[i]"]
    A --> B["顺序扫描下标 i 并同步更新前缀最大值 left"]
    B --> C{"当前不稳定值 left - right[i] ≤ k?"}
    C -->|"是"| D(["返回首个满足条件的下标 i"])
    C -->|"否"| B
    B -->|"全部扫描完毕未命中"| Z(["返回 -1"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3904 Smallest Stable Index II.js](./3904%20Smallest%20Stable%20Index%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/smallest-stable-index-ii/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
function firstStableIndex(nums, k) {
    const n = nums.length;
    const right = new Array(n);
    right[n - 1] = nums[n - 1];
    for(let i = n - 2; i >= 0; i--){
        right[i] = Math.min(right[i + 1], nums[i]);
    }
    let left = 0;
    for(let i = 0; i < n; i++){
        left = Math.max(left, nums[i]);
        if (left - right[i] <= k) {
            return i;
        }
    }
    return -1;
}
```

### Go

> 源码：[3904 Smallest Stable Index II.go](./3904%20Smallest%20Stable%20Index%20II.go)

```go
// @desc see:https://leetcode.com/problems/smallest-stable-index-ii/description/

func firstStableIndex(nums []int, k int) int {
	n := len(nums)
	right := make([]int, n)
	right[n-1] = nums[n-1]

	for i := n - 2; i >= 0; i-- {
		right[i] = min(right[i+1], nums[i])
	}

	left := 0
	for i, x := range nums {
		left = max(left, x)
		if left-right[i] <= k {
			return i
		}
	}
	return -1
}
```

### Rust

> 源码：[3904 Smallest Stable Index II.rs](./3904%20Smallest%20Stable%20Index%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/smallest-stable-index-ii/description/

impl Solution {
    pub fn first_stable_index(nums: Vec<i32>, k: i32) -> i32 {
        let nums = nums.into_iter().map(i32::cast_unsigned).collect::<Vec<_>>();
        let k = k.cast_unsigned();
        let mut min = u32::MAX;

        let mins = nums
            .iter()
            .rev()
            .map(|&num| {
                min = min.min(num);

                min
            })
            .collect::<Box<_>>();

        let mut max = 0;

        mins.iter()
            .rev()
            .zip(nums)
            .position(|(&min, num)| {
                max = max.max(num);

                max - min <= k
            })
            .map_or(-1, |i| i as _)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3904](https://leetcode.cn/problems/smallest-stable-index-ii/description/) · [LeetCode #3904](https://leetcode.com/problems/smallest-stable-index-ii/description/)。
