# [2762. 不间断子数组 (Continuous Subarrays)](https://leetcode.cn/problems/continuous-subarrays/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`队列`、`数组`、`有序集合`、`滑动窗口`、`单调队列`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/continuous-subarrays/description/) · [LeetCode 英文题面](https://leetcode.com/problems/continuous-subarrays/description/) | 源码：[JavaScript](./2762%20Continuous%20Subarrays.js) · [Go](./2762%20Continuous%20Subarrays.go) · [Rust](./2762%20Continuous%20Subarrays.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong>&nbsp;开始的整数数组&nbsp;<code>nums</code>&nbsp;。<code>nums</code>&nbsp;的一个子数组如果满足以下条件，那么它是 <strong>不间断</strong> 的：</p>

<ul>
	<li><code>i</code>，<code>i + 1</code>&nbsp;，...，<code>j</code><sub> </sub>&nbsp;表示子数组中的下标。对于所有满足&nbsp;<code>i &lt;= i<sub>1</sub>, i<sub>2</sub> &lt;= j</code>&nbsp;的下标对，都有 <code>0 &lt;= |nums[i<sub>1</sub>] - nums[i<sub>2</sub>]| &lt;= 2</code>&nbsp;。</li>
</ul>

<p>请你返回 <strong>不间断</strong> 子数组的总数目。</p>

<p>子数组是一个数组中一段连续 <strong>非空</strong>&nbsp;的元素序列。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>nums = [5,4,2,4]
<strong>输出：</strong>8
<b>解释：</b>
大小为 1 的不间断子数组：[5], [4], [2], [4] 。
大小为 2 的不间断子数组：[5,4], [4,2], [2,4] 。
大小为 3 的不间断子数组：[4,2,4] 。
没有大小为 4 的不间断子数组。
不间断子数组的总数目为 4 + 3 + 1 = 8 。
除了这些以外，没有别的不间断子数组。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>nums = [1,2,3]
<b>输出：</b>6
<b>解释：</b>
大小为 1 的不间断子数组：[1], [2], [3] 。
大小为 2 的不间断子数组：[1,2], [2,3] 。
大小为 3 的不间断子数组：[1,2,3] 。
不间断子数组的总数目为 3 + 2 + 1 = 6 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：有序列表 + 双指针

> **思考**
>
> 子数组不间断当且仅当最大值与最小值之差不超过 $2$，统计这样的子数组个数。枚举端点再求最值是平方，长度 $10^5$ 不可行。
>
> 右端点纳入新元素后，有序列表中的最大最小之差若超过 $2$，就弹出左端元素直至合法。此时以右端结尾的合法子数组个数等于表的大小。

我们可以用双指针 $i$ 和 $j$ 维护当前子数组的左右端点，用一个有序列表维护当前子数组的所有元素。

遍历数组 $\textit{nums}$，对于当前遍历到的数字 $\textit{nums}[i]$，我们将其加到有序列表中，如果此时有序列表中的最大值与最小值的差值大于 $2$，那么我们循环右移指针 $i$，不断将 $\textit{nums}[i]$ 从有序列表中移出，直到列表为空或者有序列表元素的最大差值不大于 $2$。此时不间断的子数组数目为 $j - i + 1$，我们将其添加到答案中。

遍历结束，返回答案即可。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Ordered List + Two Pointers

> **Thinking**
>
> A subarray is continuous iff its maximum and minimum differ by at most $2$. Checking every pair of ends is quadratic and too slow at length $10^5$.
>
> After the right end inserts a value, drop left-end elements from a sorted list until the max–min gap is at most $2$. The number of legal subarrays that end here equals the list size.

We can use two pointers, $i$ and $j$, to maintain the left and right endpoints of the current subarray, and use an ordered list to maintain all elements in the current subarray.

Iterate through the array $\textit{nums}$. For the current number $\textit{nums}[i]$ we're iterating over, we add it to the ordered list. If the difference between the maximum and minimum values in the ordered list is greater than $2$, we then loop to move the pointer $i$ to the right, continuously removing $\textit{nums}[i]$ from the ordered list, until the list is empty or the maximum difference between elements in the ordered list is not greater than $2$. At this point, the number of uninterrupted subarrays is $j - i + 1$, which we add to the answer.

After the iteration, return the answer.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["维护递增队列 minQ 与递减队列 maxQ 及左指针 l"]
    A --> B["右指针 r 纳入元素 x，弹出破坏单调性的队尾"]
    B --> C{"队头最大值 - 最小值 大于 2?"}
    C -->|"是"| D["右移左指针 l 并清理过期队头"]
    D --> C
    C -->|"否"| E["累加合法子数组数 res += r - l + 1"]
    E --> F{"r 是否到达末尾?"}
    F -->|"否"| B
    F -->|"是"| Z(["返回不间断子数组总数 res"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2762 Continuous Subarrays.js](./2762%20Continuous%20Subarrays.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/continuous-subarrays/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function continuousSubarrays(nums) {
    const [minQ, maxQ] = [[], []];
    const n = nums.length;
    let res = 0;

    for (let r = 0, l = 0; r < n; r++) {
        const x = nums[r];
        while (minQ.length && nums[minQ.at(-1)] > x) minQ.pop();
        while (maxQ.length && nums[maxQ.at(-1)] < x) maxQ.pop();
        minQ.push(r);
        maxQ.push(r);

        while (minQ.length && maxQ.length && nums[maxQ[0]] - nums[minQ[0]] > 2) {
            if (maxQ[0] < minQ[0]) {
                l = maxQ[0] + 1;
                maxQ.shift();
            } else {
                l = minQ[0] + 1;
                minQ.shift();
            }
        }

        res += r - l + 1;
    }

    return res;
}
```

### Go

> 源码：[2762 Continuous Subarrays.go](./2762%20Continuous%20Subarrays.go)

```go
// @desc see:https://leetcode.com/problems/continuous-subarrays/description/

func continuousSubarrays(nums []int) (ans int64) {
	i := 0
	tm := treemap.NewWithIntComparator()
	for j, x := range nums {
		if v, ok := tm.Get(x); ok {
			tm.Put(x, v.(int)+1)
		} else {
			tm.Put(x, 1)
		}
		for {
			a, _ := tm.Min()
			b, _ := tm.Max()
			if b.(int)-a.(int) > 2 {
				if v, _ := tm.Get(nums[i]); v.(int) == 1 {
					tm.Remove(nums[i])
				} else {
					tm.Put(nums[i], v.(int)-1)
				}
				i++
			} else {
				break
			}
		}
		ans += int64(j - i + 1)
	}
	return
}
```

### Rust

> 源码：[2762 Continuous Subarrays.rs](./2762%20Continuous%20Subarrays.rs)

```rust
// @desc see:https://leetcode.com/problems/continuous-subarrays/description/

use std::mem;

impl Solution {
    pub fn continuous_subarrays(nums: Vec<i32>) -> i64 {
        let mut top_length = 0_u64;
        let mut middle_length = 0_u64;
        let mut bottom_length = 0_u64;
        let mut prev = 0;
        let mut result = 0;

        for num in nums {
            let diff = num - mem::replace(&mut prev, num);

            (top_length, middle_length, bottom_length) = match diff {
                -2 => (1, 1, top_length + 1),
                -1 => (1, top_length + 1, middle_length + 1),
                0 => (top_length + 1, middle_length + 1, bottom_length + 1),
                1 => (middle_length + 1, bottom_length + 1, 1),
                2 => (bottom_length + 1, 1, 1),
                _ => (1, 1, 1),
            };

            result += top_length.max(middle_length).max(bottom_length);
        }

        result.cast_signed()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2762](https://leetcode.cn/problems/continuous-subarrays/description/) · [LeetCode #2762](https://leetcode.com/problems/continuous-subarrays/description/)。
