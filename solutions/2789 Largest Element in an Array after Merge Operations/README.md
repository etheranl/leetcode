# [2789. 合并后数组中的最大元素 (Largest Element in an Array after Merge Operations)](https://leetcode.cn/problems/largest-element-in-an-array-after-merge-operations/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/largest-element-in-an-array-after-merge-operations/description/) · [LeetCode 英文题面](https://leetcode.com/problems/largest-element-in-an-array-after-merge-operations/description/) | 源码：[JavaScript](./2789%20Largest%20Element%20in%20an%20Array%20after%20Merge%20Operations.js) · [Go](./2789%20Largest%20Element%20in%20an%20Array%20after%20Merge%20Operations.go) · [Rust](./2789%20Largest%20Element%20in%20an%20Array%20after%20Merge%20Operations.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong> 开始、由正整数组成的数组 <code>nums</code> 。</p>

<p>你可以在数组上执行下述操作 <strong>任意</strong> 次：</p>

<ul>
	<li>选中一个同时满足&nbsp;<code>0 &lt;= i &lt; nums.length - 1</code> 和 <code>nums[i] &lt;= nums[i + 1]</code> 的下标&nbsp;<code>i</code> 。将元素 <code>nums[i + 1]</code> 替换为 <code>nums[i] + nums[i + 1]</code> ，并从数组中删除元素 <code>nums[i]</code> 。</li>
</ul>

<p>返回你可以从最终数组中获得的 <strong>最大</strong> 元素的值。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [2,3,7,9,3]
<strong>输出：</strong>21
<strong>解释：</strong>我们可以在数组上执行下述操作：
- 选中 i = 0 ，得到数组 nums = [<strong><em>5</em></strong>,7,9,3] 。
- 选中 i = 1 ，得到数组 nums = [5,<em><strong>16</strong></em>,3] 。
- 选中 i = 0 ，得到数组 nums = [<em><strong>21</strong></em>,3] 。
最终数组中的最大元素是 21 。可以证明我们无法获得更大的元素。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [5,3,3]
<strong>输出：</strong>11
<strong>解释：</strong>我们可以在数组上执行下述操作：
- 选中 i = 1 ，得到数组 nums = [5,<em><strong>6</strong></em>] 。
- 选中 i = 0 ，得到数组 nums = [<em><strong>11</strong></em>] 。
最终数组中只有一个元素，即 11 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>6</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：倒序合并

> **思考**
>
> 仅当 $\textit{nums}[i]\le \textit{nums}[i+1]$ 时才能把二者合成右侧之和，求操作后可能出现的最大元素。从左合并会过早用掉较小的数，挡住后面的连锁。
>
> 从右向左：若 $\textit{nums}[i]\le \textit{nums}[i+1]$ 就原地累加到 $\textit{nums}[i]$，相当于把右侧已经尽量大的段并进来。最后数组中的最大值即为答案。

根据题目描述，为了最大化合并后的数组中的最大元素，我们应该先合并右侧的元素，使得右侧的元素尽可能大，从而尽可能多地执行合并操作，最终得到最大的元素。

因此，我们可以从右向左遍历数组，对于每个位置 $i$，其中 $i \in [0, n - 2]$，如果 $\textit{nums}[i] \leq \textit{nums}[i + 1]$，我们就将 $\textit{nums}[i]$ 更新为 $\textit{nums}[i] + \textit{nums}[i + 1]$。这样做，相当于将 $\textit{nums}[i]$ 与 $\textit{nums}[i + 1]$ 合并，并且删掉 $\textit{nums}[i]$。

最终，数组中的最大元素就是合并后的数组中的最大元素。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为数组的长度。

## Solution Explanation (English)

### Solution 1: Merge in Reverse Order

> **Thinking**
>
> Two adjacent values may merge into their sum only when $\textit{nums}[i]\le \textit{nums}[i+1]$; we want the largest value that can appear. Merging from the left spends small numbers too early and blocks later chains.
>
> Scan right to left and, when $\textit{nums}[i]\le \textit{nums}[i+1]$, add the right value into $\textit{nums}[i]$, folding in an already-maximized suffix. The maximum remaining entry is the answer.

According to the problem description, in order to maximize the maximum element in the merged array, we should merge the elements on the right first, making the elements on the right as large as possible, so as to perform as many merge operations as possible and finally get the maximum element.

Therefore, we can traverse the array from right to left. For each position $i$, where $i \in [0, n - 2]$, if $\textit{nums}[i] \leq \textit{nums}[i + 1]$, we update $\textit{nums}[i]$ to $\textit{nums}[i] + \textit{nums}[i + 1]$. Doing so is equivalent to merging $\textit{nums}[i]$ and $\textit{nums}[i + 1]$ and deleting $\textit{nums}[i]$.

In the end, the maximum element in the array is the maximum element in the merged array.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["从下标 i = n - 2 开始倒序向左遍历"]
    A --> B{"nums[i] ≤ nums[i + 1]?"}
    B -->|"是"| C["合并入当前项：nums[i] += nums[i + 1]"]
    B -->|"否"| D{"是否遍历至下标 0?"}
    C --> D
    D -->|"否"| A
    D -->|"是"| Z(["返回合并后数组中的最大值"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2789 Largest Element in an Array after Merge Operations.js](./2789%20Largest%20Element%20in%20an%20Array%20after%20Merge%20Operations.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/largest-element-in-an-array-after-merge-operations/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function maxArrayValue(nums) {
    for(let i = nums.length - 2; i >= 0; --i){
        if (nums[i] <= nums[i + 1]) {
            nums[i] += nums[i + 1];
        }
    }
    return Math.max(...nums);
}
```

### Go

> 源码：[2789 Largest Element in an Array after Merge Operations.go](./2789%20Largest%20Element%20in%20an%20Array%20after%20Merge%20Operations.go)

```go
// @desc see:https://leetcode.com/problems/largest-element-in-an-array-after-merge-operations/description/

func maxArrayValue(nums []int) int64 {
	n := len(nums)
	ans, t := nums[n-1], nums[n-1]
	for i := n - 2; i >= 0; i-- {
		if nums[i] <= t {
			t += nums[i]
		} else {
			t = nums[i]
		}
		ans = max(ans, t)
	}
	return int64(ans)
}
```

### Rust

> 源码：[2789 Largest Element in an Array after Merge Operations.rs](./2789%20Largest%20Element%20in%20an%20Array%20after%20Merge%20Operations.rs)

```rust
// @desc see:https://leetcode.com/problems/largest-element-in-an-array-after-merge-operations/description/

impl Solution {
    pub fn max_array_value(nums: Vec<i32>) -> i64 {
        let mut stack = Vec::<u64>::new();

        for &num in nums.iter().rev() {
            let mut num = u64::from(num.cast_unsigned());

            while let Some(&top) = stack.last() {
                if top < num {
                    break;
                }

                num += top;
                stack.pop();
            }

            stack.push(num);
        }

        stack.iter().fold(0, |max, &num| max.max(num)) as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2789](https://leetcode.cn/problems/largest-element-in-an-array-after-merge-operations/description/) · [LeetCode #2789](https://leetcode.com/problems/largest-element-in-an-array-after-merge-operations/description/)。
