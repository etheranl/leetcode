# [2576. 求出最多标记下标 (Find the Maximum Number of Marked Indices)](https://leetcode.cn/problems/find-the-maximum-number-of-marked-indices/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`双指针`、`二分查找`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/find-the-maximum-number-of-marked-indices/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-the-maximum-number-of-marked-indices/description/) | 源码：[JavaScript](./2576%20Find%20the%20Maximum%20Number%20of%20Marked%20Indices.js) · [Go](./2576%20Find%20the%20Maximum%20Number%20of%20Marked%20Indices.go) · [Rust](./2576%20Find%20the%20Maximum%20Number%20of%20Marked%20Indices.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong>&nbsp;开始的整数数组&nbsp;<code>nums</code>&nbsp;。</p>

<p>一开始，所有下标都没有被标记。你可以执行以下操作任意次：</p>

<ul>
	<li>选择两个 <strong>互不相同且未标记</strong>&nbsp;的下标&nbsp;<code>i</code> 和&nbsp;<code>j</code>&nbsp;，满足&nbsp;<code>2 * nums[i] &lt;= nums[j]</code>&nbsp;，标记下标&nbsp;<code>i</code> 和&nbsp;<code>j</code>&nbsp;。</li>
</ul>

<p>请你执行上述操作任意次，返回<em>&nbsp;</em><code>nums</code>&nbsp;中最多可以标记的下标数目。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>nums = [3,5,2,4]
<b>输出：</b>2
<strong>解释：</strong>第一次操作中，选择 i = 2 和 j = 1 ，操作可以执行的原因是 2 * nums[2] &lt;= nums[1] ，标记下标 2 和 1 。
没有其他更多可执行的操作，所以答案为 2 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>nums = [9,2,5,4]
<b>输出：</b>4
<strong>解释：</strong>第一次操作中，选择 i = 3 和 j = 0 ，操作可以执行的原因是 2 * nums[3] &lt;= nums[0] ，标记下标 3 和 0 。
第二次操作中，选择 i = 1 和 j = 2 ，操作可以执行的原因是 2 * nums[1] &lt;= nums[2] ，标记下标 1 和 2 。
没有其他更多可执行的操作，所以答案为 4 。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<b>输入：</b>nums = [7,6,8]
<b>输出：</b>0
<strong>解释：</strong>没有任何可以执行的操作，所以答案为 0 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心 + 双指针

> **思考**
>
> 一对可标记当且仅当较小者的两倍不超过较大者，每个下标至多用一次，求最多标记个数。配对数量至多为 $\lfloor n/2\rfloor$，应让较小的一半去配较大的一半。
>
> 排序后，左指针停在较小一半，右半从中位数之后扫过：当前值至少是左值的两倍则配对成功并右移左指针。答案为成功次数的两倍。

根据题目描述，题目最多产生 $n / 2$ 组标记，其中 $n$ 为数组 $\textit{nums}$ 的长度。

为了将下标尽可能多地标记，我们可以将数组 $\textit{nums}$ 排序，接下来，我们遍历右半部分的每个元素 $\textit{nums}[j]$，用一个指针 $i$ 指向左半部分的最小元素，如果 $\textit{nums}[i] \times 2 \leq \textit{nums}[j]$，则可以标记下标 $i$ 和 $j$，我们将 $i$ 向右移动一个位置。继续遍历右半部分的元素，直到到达数组的末尾。此时，我们可以标记的下标数目为 $i \times 2$。

时间复杂度 $O(n \log n)$，空间复杂度 $O(\log n)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Greedy + Two Pointers

> **Thinking**
>
> A pair may be marked when twice the smaller value does not exceed the larger; each index is used at most once. At most $\lfloor n/2\rfloor$ pairs exist, so the smaller half should try to match the larger half.
>
> After sorting, the left pointer sits on the cheap half while the right half is scanned from the median onward. A value at least twice the left one scores a pair and advances the left pointer. The answer is twice the number of successes.

According to the problem description, the problem can generate at most $n / 2$ pairs of indices, where $n$ is the length of the array $\textit{nums}$.

To mark as many indices as possible, we can sort the array $\textit{nums}$. Next, we traverse each element $\textit{nums}[j]$ in the right half of the array, using a pointer $i$ to point to the smallest element in the left half. If $\textit{nums}[i] \times 2 \leq \textit{nums}[j]$, we can mark the indices $i$ and $j$, and move $i$ one position to the right. Continue traversing the elements in the right half until reaching the end of the array. At this point, the number of indices we can mark is $i \times 2$.

The time complexity is $O(n \log n)$, and the space complexity is $O(\log n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入正整数数组 nums"]) --> A["对数组 nums 执行升序排序"]
    A --> B["初始化左指针 i=0，右指针 j=ceil(n / 2)"]
    B --> C{"右指针 j 小于数组长度 n?"}
    C -->|"是"| D{"2 × nums[i] ≤ nums[j]?"}
    D -->|"是"| E["配对成功：i 加 1，j 加 1"]
    D -->|"否"| F["右元素不足，仅 j 加 1"]
    E --> C
    F --> C
    C -->|"否"| Z(["返回最多标记下标个数 2 × i"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2576 Find the Maximum Number of Marked Indices.js](./2576%20Find%20the%20Maximum%20Number%20of%20Marked%20Indices.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-the-maximum-number-of-marked-indices/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function maxNumOfMarkedIndices(nums) {
    nums.sort((a, b)=>a - b);
    const n = nums.length;
    let i = 0;
    for(let j = n + 1 >> 1; j < n; ++j){
        if (nums[i] * 2 <= nums[j]) {
            ++i;
        }
    }
    return i * 2;
}
```

### Go

> 源码：[2576 Find the Maximum Number of Marked Indices.go](./2576%20Find%20the%20Maximum%20Number%20of%20Marked%20Indices.go)

```go
// @desc see:https://leetcode.com/problems/find-the-maximum-number-of-marked-indices/description/

func maxNumOfMarkedIndices(nums []int) (ans int) {
	sort.Ints(nums)
	i, n := 0, len(nums)
	for _, x := range nums[(n+1)/2:] {
		if nums[i]*2 <= x {
			i++
		}
	}
	return i * 2
}
```

### Rust

> 源码：[2576 Find the Maximum Number of Marked Indices.rs](./2576%20Find%20the%20Maximum%20Number%20of%20Marked%20Indices.rs)

```rust
// @desc see:https://leetcode.com/problems/find-the-maximum-number-of-marked-indices/description/

impl Solution {
    pub fn max_num_of_marked_indices(mut nums: Vec<i32>) -> i32 {
        nums.sort();
        let mut i = 0;
        let n = nums.len();
        for j in (n + 1) / 2..n {
            if nums[i] * 2 <= nums[j] {
                i += 1;
            }
        }
        (i * 2) as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2576](https://leetcode.cn/problems/find-the-maximum-number-of-marked-indices/description/) · [LeetCode #2576](https://leetcode.com/problems/find-the-maximum-number-of-marked-indices/description/)。
