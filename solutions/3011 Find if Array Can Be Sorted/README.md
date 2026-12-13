# [3011. 判断一个数组是否可以变为有序 (Find if Array Can Be Sorted)](https://leetcode.cn/problems/find-if-array-can-be-sorted/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`位运算`、`数组`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/find-if-array-can-be-sorted/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-if-array-can-be-sorted/description/) | 源码：[JavaScript](./3011%20Find%20if%20Array%20Can%20Be%20Sorted.js) · [Go](./3011%20Find%20if%20Array%20Can%20Be%20Sorted.go) · [Rust](./3011%20Find%20if%20Array%20Can%20Be%20Sorted.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong>&nbsp;开始且全是 <strong>正</strong>&nbsp;整数的数组&nbsp;<code>nums</code>&nbsp;。</p>

<p>一次 <b>操作</b>&nbsp;中，如果两个 <strong>相邻</strong>&nbsp;元素在二进制下 <span data-keyword="set-bit">设置位</span> 的数目 <strong>相同</strong>&nbsp;，那么你可以将这两个元素交换。你可以执行这个操作 <strong>任意次</strong>&nbsp;（<strong>也可以 0 次</strong>）。</p>

<p>如果你可以使数组变为非降序，请你返回&nbsp;<code>true</code> ，否则返回&nbsp;<code>false</code>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<b>输入：</b>nums = [8,4,2,30,15]
<b>输出：</b>true
<b>解释：</b>我们先观察每个元素的二进制表示。 2 ，4 和 8 分别都只有一个数位为 1 ，分别为 "10" ，"100" 和 "1000" 。15 和 30 分别有 4 个数位为 1 ："1111" 和 "11110" 。
我们可以通过 4 个操作使数组非降序：
- 交换 nums[0] 和 nums[1] 。8 和 4 分别只有 1 个数位为 1 。数组变为 [4,8,2,30,15] 。
- 交换 nums[1] 和 nums[2] 。8 和 2 分别只有 1 个数位为 1 。数组变为 [4,2,8,30,15] 。
- 交换 nums[0] 和 nums[1] 。4 和 2 分别只有 1 个数位为 1 。数组变为 [2,4,8,30,15] 。
- 交换 nums[3] 和 nums[4] 。30 和 15 分别有 4 个数位为 1 ，数组变为 [2,4,8,15,30] 。
数组变成有序的，所以我们返回 true 。
注意我们还可以通过其他的操作序列使数组变得有序。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<b>输入：</b>nums = [1,2,3,4,5]
<b>输出：</b>true
<b>解释：</b>数组已经是非降序的，所以我们返回 true 。
</pre>

<p><strong class="example">示例 3：</strong></p>

<pre>
<b>输入：</b>nums = [3,16,8,4,2]
<b>输出：</b>false
<b>解释：</b>无法通过操作使数组变为非降序。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 100</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 2<sup>8</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：双指针

> **思考**
>
> $n \le 100$，可交换的充要条件是两点的二进制中 $1$ 的个数相同。按位计数分段后，段内可任意重排。
>
> 全局有序当且仅当各段排序后能够首尾相接，即本段最小值不小于上一段最大值。
>
> 双指针按 $\textit{popcount}$ 切段，记录每段最值并与前一段最大值比较。

我们可以使用双指针，将数组 $\textit{nums}$ 分成若干个子数组，每个子数组中的元素的二进制表示中 $1$ 的个数相同。对于每个子数组，我们只需要关注它的最大值和最小值，如果最小值比上一个子数组的最大值小，那么就无法通过交换使得数组有序。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Two Pointers

> **Thinking**
>
> $n \le 100$. Two values may be swapped iff they have the same popcount, so each equal-popcount run can be freely reordered.
>
> The array is sortable iff the sorted runs concatenate, i.e. the minimum of the current run is at least the maximum of the previous one.
>
> Two pointers cut the array by popcount, track each run’s extrema, and compare against the previous maximum.

We can use two pointers to divide the array $\textit{nums}$ into several subarrays, each subarray containing elements with the same number of $1$s in their binary representation. For each subarray, we only need to focus on its maximum and minimum values. If the minimum value is less than the maximum value of the previous subarray, then it is impossible to make the array ordered by swapping.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["初始化 preMx = 0, i = 0"]
    A --> B["按 popcount 相同切出一段 [i, j), 求 mi 和 mx"]
    B --> C{"mi ≥ preMx?"}
    C -->|"否"| Z(["返回 false"])
    C -->|"是"| D["更新 preMx = mx, i = j"]
    D --> E{"i 小于 n?"}
    E -->|"是"| B
    E -->|"否"| F(["返回 true"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3011 Find if Array Can Be Sorted.js](./3011%20Find%20if%20Array%20Can%20Be%20Sorted.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-if-array-can-be-sorted/description/
 */

/**
 * @param {number[]} nums
 * @return {boolean}
 */
function canSortArray(nums) {
    let preMx = 0;
    const n = nums.length;
    for(let i = 0; i < n;){
        const cnt = bitCount(nums[i]);
        let j = i + 1;
        let [mi, mx] = [
            nums[i],
            nums[i]
        ];
        while(j < n && bitCount(nums[j]) === cnt){
            mi = Math.min(mi, nums[j]);
            mx = Math.max(mx, nums[j]);
            j++;
        }
        if (preMx > mi) {
            return false;
        }
        preMx = mx;
        i = j;
    }
    return true;
}
function bitCount(i) {
    i = i - (i >>> 1 & 0x55555555);
    i = (i & 0x33333333) + (i >>> 2 & 0x33333333);
    i = i + (i >>> 4) & 0x0f0f0f0f;
    i = i + (i >>> 8);
    i = i + (i >>> 16);
    return i & 0x3f;
}
```

### Go

> 源码：[3011 Find if Array Can Be Sorted.go](./3011%20Find%20if%20Array%20Can%20Be%20Sorted.go)

```go
// @desc see:https://leetcode.com/problems/find-if-array-can-be-sorted/description/

func canSortArray(nums []int) bool {
	preMx := 0
	i, n := 0, len(nums)
	for i < n {
		cnt := bits.OnesCount(uint(nums[i]))
		j := i + 1
		mi, mx := nums[i], nums[i]
		for j < n && bits.OnesCount(uint(nums[j])) == cnt {
			mi = min(mi, nums[j])
			mx = max(mx, nums[j])
			j++
		}
		if preMx > mi {
			return false
		}
		preMx = mx
		i = j
	}
	return true
}
```

### Rust

> 源码：[3011 Find if Array Can Be Sorted.rs](./3011%20Find%20if%20Array%20Can%20Be%20Sorted.rs)

```rust
// @desc see:https://leetcode.com/problems/find-if-array-can-be-sorted/description/

impl Solution {
    pub fn can_sort_array(nums: Vec<i32>) -> bool {
        let nums = nums.into_iter().map(i32::cast_unsigned).collect::<Vec<_>>();
        let mut prev_max = 0;
        let mut current_min = 0;
        let mut current_max = 0;
        let mut current_bits = 0;

        for num in nums {
            let bits = num.count_ones();

            if bits == current_bits {
                if num < current_min {
                    current_min = num;
                } else if num > current_max {
                    current_max = num;
                }
            } else {
                if current_min < prev_max {
                    return false;
                }

                prev_max = current_max;
                current_min = num;
                current_max = num;
                current_bits = bits;
            }
        }

        current_min >= prev_max
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3011](https://leetcode.cn/problems/find-if-array-can-be-sorted/description/) · [LeetCode #3011](https://leetcode.com/problems/find-if-array-can-be-sorted/description/)。
