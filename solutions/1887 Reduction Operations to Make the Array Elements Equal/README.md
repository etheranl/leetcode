# [1887. 使数组元素相等的减少操作次数 (Reduction Operations to Make the Array Elements Equal)](https://leetcode.cn/problems/reduction-operations-to-make-the-array-elements-equal/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/reduction-operations-to-make-the-array-elements-equal/description/) · [LeetCode 英文题面](https://leetcode.com/problems/reduction-operations-to-make-the-array-elements-equal/description/) | 源码：[JavaScript](./1887%20Reduction%20Operations%20to%20Make%20the%20Array%20Elements%20Equal.js) · [Go](./1887%20Reduction%20Operations%20to%20Make%20the%20Array%20Elements%20Equal.go) · [Rust](./1887%20Reduction%20Operations%20to%20Make%20the%20Array%20Elements%20Equal.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code> ，你的目标是令 <code>nums</code> 中的所有元素相等。完成一次减少操作需要遵照下面的几个步骤：</p>

<ol>
	<li>找出 <code>nums</code> 中的 <strong>最大</strong> 值。记这个值为 <code>largest</code> 并取其下标 <code>i</code> （<strong>下标从 0 开始计数</strong>）。如果有多个元素都是最大值，则取最小的 <code>i</code> 。</li>
	<li>找出 <code>nums</code> 中的 <strong>下一个最大</strong> 值，这个值 <strong>严格小于</strong> <code>largest</code> ，记为 <code>nextLargest</code> 。</li>
	<li>将 <code>nums[i]</code> 减少到 <code>nextLargest</code> 。</li>
</ol>

<p>返回使<em> </em><code>nums</code><em> </em>中的所有元素相等的操作次数。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [5,1,3]
<strong>输出：</strong>3
<strong>解释：</strong>需要 3 次操作使 nums 中的所有元素相等：
1. largest = 5 下标为 0 。nextLargest = 3 。将 nums[0] 减少到 3 。nums = [<strong>3</strong>,1,3] 。
2. largest = 3 下标为 0 。nextLargest = 1 。将 nums[0] 减少到 1 。nums = [<strong>1</strong>,1,3] 。
3. largest = 3 下标为 2 。nextLargest = 1 。将 nums[2] 减少到 1 。nums = [<strong>1</strong>,1,<strong>1</strong>] 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,1,1]
<strong>输出：</strong>0
<strong>解释：</strong>nums 中的所有元素已经是相等的。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,1,2,2,3]
<strong>输出：</strong>4
<strong>解释：</strong>需要 4 次操作使 nums 中的所有元素相等：
1. largest = 3 下标为 4 。nextLargest = 2 。将 nums[4] 减少到 2 。nums = [1,1,2,2,<strong>2</strong>] 。
2. largest = 2 下标为 2 。nextLargest = 1 。将 nums[2] 减少到 1 。nums = [1,1,<strong>1</strong>,2,2] 。 
3. largest = 2 下标为 3 。nextLargest = 1 。将 nums[3] 减少到 1 。nums = [1,1,1,<strong>1</strong>,2] 。 
4. largest = 2 下标为 4 。nextLargest = 1 。将 nums[4] 减少到 1 。nums = [1,1,1,1,<strong>1</strong>] 。
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= nums.length <= 5 * 10<sup>4</sup></code></li>
	<li><code>1 <= nums[i] <= 5 * 10<sup>4</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：排序

> **思考**
>
> 每次把当前最大值改成严格次大值，求使全数组相等的次数。一次操作只影响一个最大值，枚举每次操作会很慢。
>
> 排序后，每遇到一个新的更大值，之后所有元素要多降一档。用 $\textit{cnt}$ 记录已经出现过的「台阶」数，每个元素累加当前 $\textit{cnt}$。

我们首先对数组 $\textit{nums}$ 进行排序，然后从数组的第二个元素开始遍历，如果当前元素和前一个元素不相等，那么我们就将 $\textit{cnt}$ 加一，表示我们需要将当前元素减小到最小值的操作次数。然后我们将 $\textit{ans}$ 加上 $\textit{cnt}$，继续遍历下一个元素。

时间复杂度 $O(n \log n)$，空间复杂度 $O(\log n)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Sorting

> **Thinking**
>
> Each operation replaces a current maximum by the next strictly smaller value. Simulating one maximum at a time is slow.
>
> After sorting, every newly seen larger value adds one more step that all later elements must take. $\textit{cnt}$ counts those steps; each element adds the current $\textit{cnt}$.

We first sort the array $\textit{nums}$, then iterate from the second element of the array. If the current element is not equal to the previous element, we increment $\textit{cnt}$, indicating the number of operations needed to reduce the current element to the minimum value. Then we add $\textit{cnt}$ to $\textit{ans}$ and continue to the next element.

The time complexity is $O(n \log n)$, and the space complexity is $O(\log n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["将数组 nums 升序排序, 初始化 ans = 0, cnt = 0"]) --> A["从 i = 1 遍历至末尾"]
    A --> B{"nums[i] ≠ nums[i - 1]?"}
    B -->|"是"| C["遇到新台阶, cnt++"]
    B -->|"否"| D["保持当前台阶数 cnt"]
    C --> E["累加当前元素归零所需操作 ans += cnt"]
    D --> E
    E --> A
    A -->|"遍历结束"| Z(["返回操作总次数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1887 Reduction Operations to Make the Array Elements Equal.js](./1887%20Reduction%20Operations%20to%20Make%20the%20Array%20Elements%20Equal.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/reduction-operations-to-make-the-array-elements-equal/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var reductionOperations = function (nums) {
    nums.sort((a, b) => a - b);
    let [ans, cnt] = [0, 0];
    for (let i = 1; i < nums.length; ++i) {
        if (nums[i] !== nums[i - 1]) {
            ++cnt;
        }
        ans += cnt;
    }
    return ans;
};
```

### Go

> 源码：[1887 Reduction Operations to Make the Array Elements Equal.go](./1887%20Reduction%20Operations%20to%20Make%20the%20Array%20Elements%20Equal.go)

```go
// @desc see:https://leetcode.com/problems/reduction-operations-to-make-the-array-elements-equal/description/

func reductionOperations(nums []int) (ans int) {
	sort.Ints(nums)
	cnt := 0
	for i, x := range nums[1:] {
		if x != nums[i] {
			cnt++
		}
		ans += cnt
	}
	return
}
```

### Rust

> 源码：[1887 Reduction Operations to Make the Array Elements Equal.rs](./1887%20Reduction%20Operations%20to%20Make%20the%20Array%20Elements%20Equal.rs)

```rust
// @desc see:https://leetcode.com/problems/reduction-operations-to-make-the-array-elements-equal/description/

use std::cmp::Reverse;

impl Solution {
    pub fn reduction_operations(nums: Vec<i32>) -> i32 {
        let mut nums = nums;

        nums.sort_unstable_by_key(|&num| Reverse(num.cast_unsigned()));

        let mut result = 0;
        let mut prev = 0;

        for (count, num) in (0..).zip(nums) {
            if num != prev {
                result += count;
                prev = num;
            }
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1887](https://leetcode.cn/problems/reduction-operations-to-make-the-array-elements-equal/description/) · [LeetCode #1887](https://leetcode.com/problems/reduction-operations-to-make-the-array-elements-equal/description/)。
