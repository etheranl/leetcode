# [3667. 按绝对值排序数组 (Sort Array By Absolute Value) 🔒](https://leetcode.cn/problems/sort-array-by-absolute-value/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`、`双指针`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/sort-array-by-absolute-value/description/) · [LeetCode 英文题面](https://leetcode.com/problems/sort-array-by-absolute-value/description/) | 源码：[JavaScript](./3667%20Sort%20Array%20By%20Absolute%20Value.js) · [Go](./3667%20Sort%20Array%20By%20Absolute%20Value.go) · [Rust](./3667%20Sort%20Array%20By%20Absolute%20Value.rs)

## 题目描述

<p>给定一个整数数组&nbsp;<code>nums</code>。</p>

<p>将 <code>nums</code> 中的元素按照它们的绝对值 <strong>非递减</strong> 顺序排列。</p>

<p>返回 <strong>任何</strong> 满足此条件的重新排列数组。</p>

<p><strong>注意：</strong>整数 <code>x</code> 的绝对值定义为：</p>

<ul>
	<li><code>x</code>&nbsp;若&nbsp;<code>x &gt;= 0</code></li>
	<li><code>-x</code> 若&nbsp;<code>x &lt; 0</code></li>
</ul>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [3,-1,-4,1,5]</span></p>

<p><span class="example-io"><b>输出：</b>[-1,1,3,-4,5]</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li><code>nums</code>&nbsp;中元素的绝对值分别是 3，1，4，1，5。</li>
	<li>将它们按升序排序，得到&nbsp;1，1，3，4，5。</li>
	<li>这对应于&nbsp;<code>[-1, 1, 3, -4, 5]</code>。另一种可能的排序是&nbsp;<code>[1, -1, 3, -4, 5]</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [-100,100]</span></p>

<p><span class="example-io"><b>输出：</b>[-100,100]</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li><code>nums</code>&nbsp;中元素的绝对值分别是 100，100。</li>
	<li>将它们按升序排列，得到 100，100。</li>
	<li>这对应于 <code>[-100, 100]</code>。另一种可能的排序是&nbsp;<code>[100, -100]</code>。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 100</code></li>
	<li><code>-100 &lt;= nums[i] &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：自定义排序

> **思考**
>
> 按绝对值升序排列，题目不要求稳定或对原号的二次键。 $n\le 100$，自定义排序即可。
>
> 排序键取 $\lvert x\rvert$。相等绝对值的相对顺序由语言稳定排序保留，不影响正确性。

我们可以使用自定义的排序函数来对数组进行排序，排序的依据是每个元素的绝对值。

时间复杂度 $O(n \log n)$，空间复杂度 $O(\log n)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Custom Sorting

> **Thinking**
>
> Sort by absolute value. No secondary key is required. $n\le 100$ is a single custom sort.
>
> The key is $\lvert x\rvert$. A stable sort keeps equal-absolute ties in their original order, which remains correct.

We can use a custom sorting function to sort the array, where the sorting criterion is the absolute value of each element.

The time complexity is $O(n \log n)$, and the space complexity is $O(\log n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数数组 nums"]) --> A["定义排序键为元素绝对值 abs(x)"]
    A --> B["调用自定义比较器 abs(a) - abs(b)"]
    B --> C["按绝对值升序重排 nums"]
    C --> Z(["返回排序后的数组"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3667 Sort Array By Absolute Value.js](./3667%20Sort%20Array%20By%20Absolute%20Value.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/sort-array-by-absolute-value/description/
 */

function sortByAbsoluteValue(nums) {
    return nums.sort((a, b)=>Math.abs(a) - Math.abs(b));
}
```

### Go

> 源码：[3667 Sort Array By Absolute Value.go](./3667%20Sort%20Array%20By%20Absolute%20Value.go)

```go
// @desc see:https://leetcode.com/problems/sort-array-by-absolute-value/description/

func sortByAbsoluteValue(nums []int) []int {
	slices.SortFunc(nums, func(a, b int) int {
		return abs(a) - abs(b)
	})
	return nums
}

func abs(x int) int {
	if x < 0 {
		return -x
	}
	return x
}
```

### Rust

> 源码：[3667 Sort Array By Absolute Value.rs](./3667%20Sort%20Array%20By%20Absolute%20Value.rs)

```rust
// @desc see:https://leetcode.com/problems/sort-array-by-absolute-value/description/

impl Solution {
    pub fn sort_by_absolute_value(mut nums: Vec<i32>) -> Vec<i32> {
        nums.sort_by_key(|&x| x.abs());
        nums
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3667](https://leetcode.cn/problems/sort-array-by-absolute-value/description/) · [LeetCode #3667](https://leetcode.com/problems/sort-array-by-absolute-value/description/)。
