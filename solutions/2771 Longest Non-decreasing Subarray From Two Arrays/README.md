# [2771. 构造最长非递减子数组 (Longest Non-decreasing Subarray From Two Arrays)](https://leetcode.cn/problems/longest-non-decreasing-subarray-from-two-arrays/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/longest-non-decreasing-subarray-from-two-arrays/description/) · [LeetCode 英文题面](https://leetcode.com/problems/longest-non-decreasing-subarray-from-two-arrays/description/) | 源码：[JavaScript](./2771%20Longest%20Non-decreasing%20Subarray%20From%20Two%20Arrays.js) · [Go](./2771%20Longest%20Non-decreasing%20Subarray%20From%20Two%20Arrays.go) · [Rust](./2771%20Longest%20Non-decreasing%20Subarray%20From%20Two%20Arrays.rs)

## 题目描述

<p>给你两个下标从 <strong>0</strong> 开始的整数数组 <code>nums1</code> 和 <code>nums2</code> ，长度均为 <code>n</code> 。</p>

<p>让我们定义另一个下标从 <strong>0</strong> 开始、长度为 <code>n</code> 的整数数组，<code>nums3</code> 。对于范围&nbsp;<code>[0, n - 1]</code> 的每个下标 <code>i</code> ，你可以将 <code>nums1[i]</code> 或 <code>nums2[i]</code> 的值赋给 <code>nums3[i]</code> 。</p>

<p>你的任务是使用最优策略为 <code>nums3</code> 赋值，以最大化 <code>nums3</code> 中 <strong>最长非递减子数组</strong> 的长度。</p>

<p>以整数形式表示并返回 <code>nums3</code> 中 <strong>最长非递减</strong> 子数组的长度。</p>

<p><strong>注意：子数组</strong> 是数组中的一个连续非空元素序列。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>nums1 = [2,3,1], nums2 = [1,2,1]
<strong>输出：</strong>2
<strong>解释：</strong>构造 nums3 的方法之一是： 
nums3 = [nums1[0], nums2[1], nums2[2]] =&gt; [2,2,1]
从下标 0 开始到下标 1 结束，形成了一个长度为 2 的非递减子数组 [2,2] 。 
可以证明 2 是可达到的最大长度。</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>nums1 = [1,3,2,1], nums2 = [2,2,3,4]
<strong>输出：</strong>4
<strong>解释：</strong>构造 nums3 的方法之一是： 
nums3 = [nums1[0], nums2[1], nums2[2], nums2[3]] =&gt; [1,2,3,4]
整个数组形成了一个长度为 4 的非递减子数组，并且是可达到的最大长度。
</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>nums1 = [1,1], nums2 = [2,2]
<strong>输出：</strong>2
<strong>解释：</strong>构造 nums3 的方法之一是： 
nums3 = [nums1[0], nums1[1]] =&gt; [1,1] 
整个数组形成了一个长度为 2 的非递减子数组，并且是可达到的最大长度。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums1.length == nums2.length == n &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums1[i], nums2[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 每个下标从 $\textit{nums1}$ 或 $\textit{nums2}$ 取一个值，求最长非递减连续段。枚举选取序列是指数级，但段必须连续，只需看相邻两列如何衔接。
>
> 用 $f,g$ 分别表示以本列 $\textit{nums1}$、 $\textit{nums2}$ 结尾的最长长度，由上一列两个选择中能接上的那些转移。滚动更新并维护全局最大。

我们定义两个变量 $f$ 和 $g$，分别表示当前位置的最长非递减子数组长度，其中 $f$ 表示以 $\textit{nums1}$ 元素为结尾的最长非递减子数组长度，而 $g$ 表示以 $\textit{nums2}$ 元素为结尾的最长非递减子数组长度。初始时 $f = g = 1$，初始答案 $\textit{ans} = 1$。

接下来，我们在 $i \in [1, n)$ 的范围内遍历数组元素，对于每个 $i$，我们定义两个变量 $ff$ 和 $gg$，分别表示以 $\textit{nums1}[i]$ 和 $\textit{nums2}[i]$ 元素为结尾的最长非递减子数组长度，初始化时 $ff = gg = 1$。

我们可以通过 $f$ 和 $g$ 的值来计算出 $ff$ 和 $gg$ 的值：

- 如果 $\textit{nums1}[i] \ge \textit{nums1}[i - 1]$，那么 $ff = \max(ff, f + 1)$；
- 如果 $\textit{nums1}[i] \ge \textit{nums2}[i - 1]$，那么 $ff = \max(ff, g + 1)$；
- 如果 $\textit{nums2}[i] \ge \textit{nums1}[i - 1]$，那么 $gg = \max(gg, f + 1)$；
- 如果 $\textit{nums2}[i] \ge \textit{nums2}[i - 1]$，那么 $gg = \max(gg, g + 1)$。

然后，我们更新 $f = ff$ 和 $g = gg$，并将 $\textit{ans}$ 更新为 $\max(\textit{ans}, f, g)$。

遍历结束后，我们返回 $\textit{ans}$ 即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组的长度。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> At each index we pick from $\textit{nums1}$ or $\textit{nums2}$ and want the longest non-decreasing contiguous run. The choice sequence is exponential, but the run is contiguous, so only how adjacent columns connect matters.
>
> Let $f$ and $g$ be the longest lengths ending at this column in $\textit{nums1}$ and $\textit{nums2}$, transferred from the previous column’s two choices when the values are non-decreasing. Roll the pair and keep a global maximum.

We define two variables $f$ and $g$, which represent the length of the longest non-decreasing subarray at the current position. Here, $f$ represents the length of the longest non-decreasing subarray ending with an element from $\textit{nums1}$, and $g$ represents the length of the longest non-decreasing subarray ending with an element from $\textit{nums2}$. Initially, $f = g = 1$, and the initial answer $\textit{ans} = 1$.

Next, we iterate over the array elements in the range $i \in [1, n)$, and for each $i$, we define two variables $ff$ and $gg$, which represent the length of the longest non-decreasing subarray ending with $\textit{nums1}[i]$ and $\textit{nums2}[i]$ respectively. When initialized, $ff = gg = 1$.

We can calculate the values of $ff$ and $gg$ based on the values of $f$ and $g$:

- If $\textit{nums1}[i] \ge \textit{nums1}[i - 1]$, then $ff = \max(ff, f + 1)$;
- If $\textit{nums1}[i] \ge \textit{nums2}[i - 1]$, then $ff = \max(ff, g + 1)$;
- If $\textit{nums2}[i] \ge \textit{nums1}[i - 1]$, then $gg = \max(gg, f + 1)$;
- If $\textit{nums2}[i] \ge \textit{nums2}[i - 1]$, then $gg = \max(gg, g + 1)$.

Then, we update $f = ff$ and $g = gg$, and update $\textit{ans}$ to $\max(\textit{ans}, f, g)$.

After the iteration ends, we return $\textit{ans}$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums1 与 nums2"]) --> A["初始化以两数组结尾的最长长度 f = 1, g = 1"]
    A --> B["遍历下标 i = 1..n-1，初始化 ff = 1, gg = 1"]
    B --> C["若 nums1[i] ≥ 前列元素则由 f+1 或 g+1 更新 ff"]
    C --> D["若 nums2[i] ≥ 前列元素则由 f+1 或 g+1 更新 gg"]
    D --> E["滚动更新 f = ff, g = gg，维护最大值 ans"]
    E --> F{"是否遍历完数组?"}
    F -->|"否"| B
    F -->|"是"| Z(["返回最长非递减子数组长度 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2771 Longest Non-decreasing Subarray From Two Arrays.js](./2771%20Longest%20Non-decreasing%20Subarray%20From%20Two%20Arrays.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/longest-non-decreasing-subarray-from-two-arrays/description/
 */

/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number}
 */
function maxNonDecreasingLength(nums1, nums2) {
    const n = nums1.length;
    let [f, g, ans] = [
        1,
        1,
        1
    ];
    for(let i = 1; i < n; ++i){
        let [ff, gg] = [
            1,
            1
        ];
        if (nums1[i] >= nums1[i - 1]) {
            ff = Math.max(ff, f + 1);
        }
        if (nums1[i] >= nums2[i - 1]) {
            ff = Math.max(ff, g + 1);
        }
        if (nums2[i] >= nums1[i - 1]) {
            gg = Math.max(gg, f + 1);
        }
        if (nums2[i] >= nums2[i - 1]) {
            gg = Math.max(gg, g + 1);
        }
        f = ff;
        g = gg;
        ans = Math.max(ans, f, g);
    }
    return ans;
}
```

### Go

> 源码：[2771 Longest Non-decreasing Subarray From Two Arrays.go](./2771%20Longest%20Non-decreasing%20Subarray%20From%20Two%20Arrays.go)

```go
// @desc see:https://leetcode.com/problems/longest-non-decreasing-subarray-from-two-arrays/description/

func maxNonDecreasingLength(nums1 []int, nums2 []int) int {
	n := len(nums1)
	f, g, ans := 1, 1, 1
	for i := 1; i < n; i++ {
		ff, gg := 1, 1
		if nums1[i] >= nums1[i-1] {
			ff = max(ff, f+1)
		}
		if nums1[i] >= nums2[i-1] {
			ff = max(ff, g+1)
		}
		if nums2[i] >= nums1[i-1] {
			gg = max(gg, f+1)
		}
		if nums2[i] >= nums2[i-1] {
			gg = max(gg, g+1)
		}
		f, g = ff, gg
		ans = max(ans, max(f, g))
	}
	return ans
}
```

### Rust

> 源码：[2771 Longest Non-decreasing Subarray From Two Arrays.rs](./2771%20Longest%20Non-decreasing%20Subarray%20From%20Two%20Arrays.rs)

```rust
// @desc see:https://leetcode.com/problems/longest-non-decreasing-subarray-from-two-arrays/description/

use std::{iter, mem};

impl Solution {
    pub fn max_non_decreasing_length(nums1: Vec<i32>, nums2: Vec<i32>) -> i32 {
        let mut prev_1 = 0;
        let mut length_1 = 0;
        let mut prev_2 = 0;
        let mut length_2 = 0;
        let mut result = 0;

        iter::zip(nums1, nums2).for_each(|(num1, num2)| {
            let (mut x, mut y) = (num1.cast_unsigned(), num2.cast_unsigned());

            if y < x {
                mem::swap(&mut x, &mut y);
            }

            let new_length_1 = if x < prev_1 {
                1
            } else {
                (if x < prev_2 { length_1 } else { length_2 }) + 1
            };

            let new_length_2 = if y < prev_1 {
                1
            } else {
                (if y < prev_2 { length_1 } else { length_2 }) + 1
            };

            prev_1 = x;
            length_1 = new_length_1;
            prev_2 = y;
            length_2 = new_length_2;
            result = u32::max(result, length_2);
        });

        result as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2771](https://leetcode.cn/problems/longest-non-decreasing-subarray-from-two-arrays/description/) · [LeetCode #2771](https://leetcode.com/problems/longest-non-decreasing-subarray-from-two-arrays/description/)。
