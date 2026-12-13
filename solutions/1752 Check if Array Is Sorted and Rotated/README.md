# [1752. 检查数组是否经排序和轮转得到 (Check if Array Is Sorted and Rotated)](https://leetcode.cn/problems/check-if-array-is-sorted-and-rotated/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/check-if-array-is-sorted-and-rotated/description/) · [LeetCode 英文题面](https://leetcode.com/problems/check-if-array-is-sorted-and-rotated/description/) | 源码：[JavaScript](./1752%20Check%20if%20Array%20Is%20Sorted%20and%20Rotated.js) · [Go](./1752%20Check%20if%20Array%20Is%20Sorted%20and%20Rotated.go) · [Rust](./1752%20Check%20if%20Array%20Is%20Sorted%20and%20Rotated.rs)

## 题目描述

<p>给你一个数组 <code>nums</code> 。<code>nums</code> 的源数组中，所有元素与 <code>nums</code> 相同，但按非递减顺序排列。</p>

<p>如果&nbsp;<code>nums</code> 能够由源数组轮转若干位置（包括 0 个位置）得到，则返回 <code>true</code><em> </em>；否则，返回 <code>false</code> 。</p>

<p>源数组中可能存在 <strong>重复项</strong> 。</p>

<p><strong>注意：</strong>数组 <code>A</code> 在轮转 <code>x</code> 个位置后得到长度相同的数组 <code>B</code> ，使得对于每一个有效的下标&nbsp;<code>i</code>，满足&nbsp;<code>B[i] == A[(i+x) % A.length]</code>。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [3,4,5,1,2]
<strong>输出：</strong>true
<strong>解释：</strong>[1,2,3,4,5] 为有序的源数组。
可以轮转 x = 2 个位置，使新数组从值为 3 的元素开始：[3,4,5,1,2] 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [2,1,3,4]
<strong>输出：</strong>false
<strong>解释：</strong>源数组无法经轮转得到 nums 。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,2,3]
<strong>输出：</strong>true
<strong>解释：</strong>[1,2,3] 为有序的源数组。
可以轮转 x = 0 个位置（即不轮转）得到 nums 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 100</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：一次遍历

> **思考**
>
> 非降序数组至多轮转一次。环上下降点（ $\textit{nums}[i-1]>\textit{nums}[i]$，下标模 $n$）至多一个。
>
> 一次遍历统计这样的下降，个数不超过 $1$ 则合法。

要满足题目要求，那么数组 $\textit{nums}$ 中最多只能存在一个元素，其值大于下一个元素，即 $\textit{nums}[i] \gt \textit{nums}[i + 1]$。如果存在多个这样的元素，那么数组 $\textit{nums}$ 无法通过轮转得到。

注意，数组 $\textit{nums}$ 最后一个元素的下一个元素是数组 $\textit{nums}$ 的第一个元素。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Single Pass

> **Thinking**
>
> A nondecreasing array rotated at most once has at most one descent on the circle ($\textit{nums}[i-1]>\textit{nums}[i]$ with wrap-around).
>
> Count those descents in one pass; the array is valid iff the count is at most $1$.

To satisfy the problem's requirement, there can be at most one element in array $\textit{nums}$ whose value is greater than the next element, i.e., $\textit{nums}[i] \gt \textit{nums}[i + 1]$. If there are more than one such elements, then array $\textit{nums}$ cannot be obtained by rotation.

Note that the next element after the last element of array $\textit{nums}$ is the first element of array $\textit{nums}$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["初始化下降次数 cnt = 0"]
    A --> B["遍历下标 i = 0 到 n - 1"]
    B --> C{"nums[i] 大于 nums[(i+1)%n]?"}
    C -->|"是"| D["cnt 加 1"]
    C -->|"否"| E["继续下一位置"]
    D --> F{"遍历结束?"}
    E --> F
    F -->|"否"| B
    F -->|"是"| Z(["返回 cnt ≤ 1"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1752 Check if Array Is Sorted and Rotated.js](./1752%20Check%20if%20Array%20Is%20Sorted%20and%20Rotated.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/check-if-array-is-sorted-and-rotated/description/
 */

/**
 * @param {number[]} nums
 * @return {boolean}
 */
function check(nums) {
    const n = nums.length;
    return nums.reduce((cnt, x, i)=>cnt + (x > nums[(i + 1) % n] ? 1 : 0), 0) <= 1;
}
```

### Go

> 源码：[1752 Check if Array Is Sorted and Rotated.go](./1752%20Check%20if%20Array%20Is%20Sorted%20and%20Rotated.go)

```go
// @desc see:https://leetcode.com/problems/check-if-array-is-sorted-and-rotated/description/

func check(nums []int) bool {
	cnt := 0
	for i, x := range nums {
		if x > nums[(i+1)%len(nums)] {
			cnt++
		}
	}
	return cnt <= 1
}
```

### Rust

> 源码：[1752 Check if Array Is Sorted and Rotated.rs](./1752%20Check%20if%20Array%20Is%20Sorted%20and%20Rotated.rs)

```rust
// @desc see:https://leetcode.com/problems/check-if-array-is-sorted-and-rotated/description/

impl Solution {
    pub fn check(nums: Vec<i32>) -> bool {
        let n = nums.len();
        let cnt = nums.iter().enumerate().fold(0, |cnt, (i, &x)| {
            cnt + if x > nums[(i + 1) % n] { 1 } else { 0 }
        });
        cnt <= 1
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1752](https://leetcode.cn/problems/check-if-array-is-sorted-and-rotated/description/) · [LeetCode #1752](https://leetcode.com/problems/check-if-array-is-sorted-and-rotated/description/)。
