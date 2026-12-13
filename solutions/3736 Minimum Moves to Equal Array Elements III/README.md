# [3736. 最小操作次数使数组元素相等 III (Minimum Moves to Equal Array Elements III)](https://leetcode.cn/problems/minimum-moves-to-equal-array-elements-iii/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-moves-to-equal-array-elements-iii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-moves-to-equal-array-elements-iii/description/) | 源码：[JavaScript](./3736%20Minimum%20Moves%20to%20Equal%20Array%20Elements%20III.js) · [Go](./3736%20Minimum%20Moves%20to%20Equal%20Array%20Elements%20III.go) · [Rust](./3736%20Minimum%20Moves%20to%20Equal%20Array%20Elements%20III.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code>。</p>

<p>在一步操作中，你可以将任意单个元素 <code>nums[i]</code> 的值&nbsp;<strong>增加</strong> 1。</p>

<p>返回使数组中的所有元素都&nbsp;<strong>相等&nbsp;</strong>所需的&nbsp;<strong>最小总操作次数&nbsp;</strong>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">nums = [2,1,3]</span></p>

<p><strong>输出:</strong> <span class="example-io">3</span></p>

<p><strong>解释:</strong></p>

<p>使所有元素相等的操作如下:</p>

<ul>
	<li>将 <code>nums[0] = 2</code> 增加 1, 变为 3。</li>
	<li>将 <code>nums[1] = 1</code> 增加 1, 变为 2。</li>
	<li>将 <code>nums[1] = 2</code> 增加 1, 变为 3。</li>
</ul>

<p>现在，<code>nums</code> 中的所有元素都等于 3。最小总操作次数为 <code>3</code>。</p>
</div>

<p><strong class="example">示例 2:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">nums = [4,4,5]</span></p>

<p><strong>输出:</strong> <span class="example-io">2</span></p>

<p><strong>解释:</strong></p>

<p>使所有元素相等的操作如下:</p>

<ul>
	<li>将 <code>nums[0] = 4</code> 增加 1, 变为 5。</li>
	<li>将 <code>nums[1] = 4</code> 增加 1, 变为 5。</li>
</ul>

<p>现在，<code>nums</code> 中的所有元素都等于 5。最小总操作次数为 <code>2</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 100</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一： 计算总和与最大值

> **思考**
>
> 每次只能把某个元素加 $1$，最终值不会低于当前最大值，否则最大值还得继续加。因此目标就是数组最大值， $mx\cdot n-s$ 即为总增量。

本题要求将数组中的所有元素变为相等，且每次只能将某个元素增加 1。为了使操作次数最少，我们应当将所有元素都变为数组中的最大值。

因此，我们可以先计算数组的最大值 $mx$ 和数组元素的总和 $s$，那么将所有元素变为 $mx$ 所需的操作次数即为 $mx \times n - s$，其中 $n$ 是数组的长度。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组的长度。

## Solution Explanation (English)

### Solution 1: Calculate Sum and Maximum Value

> **Thinking**
>
> Each move increases one element by $1$, so the common final value cannot be below the current maximum. The target is therefore the maximum, and the total number of increments is $mx\cdot n-s$.

This problem requires making all elements in the array equal, with each operation only able to increase a single element by 1. To minimize the number of operations, we should make all elements equal to the maximum value in the array.

Therefore, we can first calculate the maximum value $mx$ and the sum of array elements $s$. The number of operations required to make all elements equal to $mx$ is $mx \times n - s$, where $n$ is the length of the array.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["求数组长度 n 与最大值 mx"]
    A --> B["计算数组所有元素总和 s"]
    B --> C["所有元素补齐到 mx 需增量 mx * n - s"]
    C --> Z(["返回最少操作次数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3736 Minimum Moves to Equal Array Elements III.js](./3736%20Minimum%20Moves%20to%20Equal%20Array%20Elements%20III.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-moves-to-equal-array-elements-iii/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function minMoves(nums) {
    const n = nums.length;
    const mx = Math.max(...nums);
    const s = nums.reduce((a, b)=>a + b, 0);
    return mx * n - s;
}
```

### Go

> 源码：[3736 Minimum Moves to Equal Array Elements III.go](./3736%20Minimum%20Moves%20to%20Equal%20Array%20Elements%20III.go)

```go
// @desc see:https://leetcode.com/problems/minimum-moves-to-equal-array-elements-iii/description/

func minMoves(nums []int) int {
	mx, s := 0, 0
	for _, x := range nums {
		mx = max(mx, x)
		s += x
	}
	return mx*len(nums) - s
}
```

### Rust

> 源码：[3736 Minimum Moves to Equal Array Elements III.rs](./3736%20Minimum%20Moves%20to%20Equal%20Array%20Elements%20III.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-moves-to-equal-array-elements-iii/description/

impl Solution {
    pub fn min_moves(nums: Vec<i32>) -> i32 {
        let nums = nums.into_iter().map(i32::cast_unsigned).collect::<Vec<_>>();
        let n = nums.len() as u32;
        let max = nums.iter().copied().fold(0, u32::max);
        let sum = nums.iter().sum::<u32>();

        (max * n - sum).cast_signed()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3736](https://leetcode.cn/problems/minimum-moves-to-equal-array-elements-iii/description/) · [LeetCode #3736](https://leetcode.com/problems/minimum-moves-to-equal-array-elements-iii/description/)。
