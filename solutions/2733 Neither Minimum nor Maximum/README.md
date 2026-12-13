# [2733. 既不是最小值也不是最大值 (Neither Minimum nor Maximum)](https://leetcode.cn/problems/neither-minimum-nor-maximum/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/neither-minimum-nor-maximum/description/) · [LeetCode 英文题面](https://leetcode.com/problems/neither-minimum-nor-maximum/description/) | 源码：[JavaScript](./2733%20Neither%20Minimum%20nor%20Maximum.js) · [Go](./2733%20Neither%20Minimum%20nor%20Maximum.go) · [Rust](./2733%20Neither%20Minimum%20nor%20Maximum.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code> ，数组由 <strong>不同正整数</strong> 组成，请你找出并返回数组中 <strong>任一</strong> 既不是 <strong>最小值</strong> 也不是 <strong>最大值</strong> 的数字，如果不存在这样的数字，返回 <strong><code>-1</code></strong> 。</p>

<p>返回所选整数。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>nums = [3,2,1,4]
<strong>输出：</strong>2
<strong>解释：</strong>在这个示例中，最小值是 1 ，最大值是 4 。因此，2 或 3 都是有效答案。
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>nums = [1,2]
<strong>输出：</strong>-1
<strong>解释：</strong>由于不存在既不是最大值也不是最小值的数字，我们无法选出满足题目给定条件的数字。因此，不存在答案，返回 -1 。
</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>nums = [2,1,3]
<strong>输出：</strong>2
<strong>解释：</strong>2 既不是最小值，也不是最大值，这个示例只有这一个有效答案。 
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 100</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 100</code></li>
	<li><code>nums</code> 中的所有数字互不相同</li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 返回数组中既非最小也非最大的任一元素，不存在则返回 $-1$。排序后取中间项可行，但只需避开两端。
>
> 先求 $mi$ 与 $mx$，再扫一遍取出第一个落在开区间 $(mi,mx)$ 内的值。

我们可以先找到数组中的最小值和最大值，分别记为 $mi$ 和 $mx$。然后遍历数组，找到第一个不等于 $mi$ 且不等于 $mx$ 的数字，返回即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组的长度。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> Return any element that is neither the minimum nor the maximum, or $-1$ if none exists. Sorting and taking a middle value works, but we only need to avoid the two extremes.
>
> Compute $mi$ and $mx$, then scan for the first value strictly between them.

First, we find the minimum and maximum values in the array, denoted as $mi$ and $mx$ respectively. Then, we traverse the array and find the first number that is not equal to $mi$ and not equal to $mx$, and return it.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数数组 nums"]) --> A{"nums.length 小于 3?"}
    A -->|"是"| Z1(["返回 -1"])
    A -->|"否"| B["取前三个元素的最小值 mi 与最大值 mx"]
    B --> C["检查前三个元素中的每个 num"]
    C --> D{"num ≠ mi 且 num ≠ mx?"}
    D -->|"是"| Z2(["返回该 num"])
    D -->|"否"| C
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2733 Neither Minimum nor Maximum.js](./2733%20Neither%20Minimum%20nor%20Maximum.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/neither-minimum-nor-maximum/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var findNonMinOrMax = function(nums) {
  if (nums.length < 3) return -1;
  const minVal = Math.min(nums[0], nums[1], nums[2]);
  const maxVal = Math.max(nums[0], nums[1], nums[2]);

  for (const num of [nums[0], nums[1], nums[2]]) {
    if (num !== minVal && num !== maxVal) return num;
  }

  return -1;
};
```

### Go

> 源码：[2733 Neither Minimum nor Maximum.go](./2733%20Neither%20Minimum%20nor%20Maximum.go)

```go
// @desc see:https://leetcode.com/problems/neither-minimum-nor-maximum/description/

func findNonMinOrMax(nums []int) int {
	mi, mx := slices.Min(nums), slices.Max(nums)
	for _, x := range nums {
		if x != mi && x != mx {
			return x
		}
	}
	return -1
}
```

### Rust

> 源码：[2733 Neither Minimum nor Maximum.rs](./2733%20Neither%20Minimum%20nor%20Maximum.rs)

```rust
// @desc see:https://leetcode.com/problems/neither-minimum-nor-maximum/description/

impl Solution {
    pub fn find_non_min_or_max(nums: Vec<i32>) -> i32 {
        let mut mi = 100;
        let mut mx = 0;

        for &ele in nums.iter() {
            if ele < mi {
                mi = ele;
            }
            if ele > mx {
                mx = ele;
            }
        }

        for &ele in nums.iter() {
            if ele != mi && ele != mx {
                return ele;
            }
        }

        -1
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- 题目来源：[力扣中文 #2733](https://leetcode.cn/problems/neither-minimum-nor-maximum/description/) · [LeetCode #2733](https://leetcode.com/problems/neither-minimum-nor-maximum/description/)。
