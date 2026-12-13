# [2750. 将数组划分成若干好子数组的方式 (Ways to Split Array Into Good Subarrays)](https://leetcode.cn/problems/ways-to-split-array-into-good-subarrays/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/ways-to-split-array-into-good-subarrays/description/) · [LeetCode 英文题面](https://leetcode.com/problems/ways-to-split-array-into-good-subarrays/description/) | 源码：[JavaScript](./2750%20Ways%20to%20Split%20Array%20Into%20Good%20Subarrays.js) · [Go](./2750%20Ways%20to%20Split%20Array%20Into%20Good%20Subarrays.go) · [Rust](./2750%20Ways%20to%20Split%20Array%20Into%20Good%20Subarrays.rs)

## 题目描述

<p>给你一个二元数组 <code>nums</code> 。</p>

<p>如果数组中的某个子数组 <strong>恰好</strong> 只存在 <strong>一</strong> 个值为 <code>1</code> 的元素，则认为该子数组是一个 <strong>好子数组</strong> 。</p>

<p>请你统计将数组 <code>nums</code> 划分成若干 <strong>好子数组</strong> 的方法数，并以整数形式返回。由于数字可能很大，返回其对 <code>10<sup>9</sup> + 7</code> <strong>取余 </strong>之后的结果。</p>

<p>子数组是数组中的一个连续 <strong>非空</strong> 元素序列。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>nums = [0,1,0,0,1]
<strong>输出：</strong>3
<strong>解释：</strong>存在 3 种可以将 nums 划分成若干好子数组的方式：
- [0,1] [0,0,1]
- [0,1,0] [0,1]
- [0,1,0,0] [1]
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>nums = [0,1,0]
<strong>输出：</strong>1
<strong>解释：</strong>存在 1 种可以将 nums 划分成若干好子数组的方式：
- [0,1,0]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= nums[i] &lt;= 1</code></li>
</ul>

## 解题思路（中文）

### 方法一：乘法原理

> **思考**
>
> 好子数组恰好含一个 $1$，求把数组切成若干好子数组的方案数。切分位置由 $1$ 的分布完全决定，不必枚举所有断点组合。
>
> 相邻两个 $1$ 之间有 $i-j$ 个可放置分割线的空隙（含「贴在右侧 $1$ 左边」），各段选择互相独立，方案数是这些空隙数之积。没有 $1$ 则无法划分，答案为 $0$。

根据题目描述，我们可以在两个 $1$ 之间画一条分割线，假设两个 $1$ 之间的下标分别为 $j$ 和 $i$，那么可以画的不同分割线的数量为 $i - j$。我们找出所有满足条件的 $j$ 和 $i$，然后将所有的 $i - j$ 相乘即可。如果找不到两个 $1$ 之间的分割线，那么说明数组中不存在 $1$，此时答案为 $0$。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为数组长度。

## Solution Explanation (English)

### Solution 1: Multiplication Principle

> **Thinking**
>
> A good subarray contains exactly one $1$; we count ways to cut the array into such pieces. The cuts are completely determined by the positions of the ones.
>
> Between adjacent ones at $j$ and $i$ there are $i-j$ places for a cut, and the segments are independent, so the answer is the product of those gaps. With no one at all the answer is $0$.

Based on the problem description, we can draw a dividing line between two $1$s. Assuming the indices of the two $1$s are $j$ and $i$ respectively, then the number of different dividing lines that can be drawn is $i - j$. We find all the pairs of $j$ and $i$ that meet the condition, and then multiply all the $i - j$ together. If no dividing line can be found between two $1$s, it means there are no $1$s in the array, and the answer is $0$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 0/1 数组 nums"]) --> A["初始化上一处 1 下标 j = -1, ans = 1"]
    A --> B["遍历数组元素 nums[i]"]
    B --> C{"nums[i] == 1?"}
    C -->|"否"| F{"是否到达数组末尾?"}
    C -->|"是"| D{"j 大于 -1?"}
    D -->|"是"| E["ans = ans × (i - j) % mod"]
    D -->|"否"| G["更新 j = i"]
    E --> G
    G --> F
    F -->|"否"| B
    F -->|"是"| Z(["j == -1 返回 0，否则返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2750 Ways to Split Array Into Good Subarrays.js](./2750%20Ways%20to%20Split%20Array%20Into%20Good%20Subarrays.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/ways-to-split-array-into-good-subarrays/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function numberOfGoodSubarraySplits(nums) {
    let ans = 1;
    let j = -1;
    const mod = 10 ** 9 + 7;
    const n = nums.length;
    for(let i = 0; i < n; ++i){
        if (nums[i] === 0) {
            continue;
        }
        if (j > -1) {
            ans = ans * (i - j) % mod;
        }
        j = i;
    }
    return j === -1 ? 0 : ans;
}
```

### Go

> 源码：[2750 Ways to Split Array Into Good Subarrays.go](./2750%20Ways%20to%20Split%20Array%20Into%20Good%20Subarrays.go)

```go
// @desc see:https://leetcode.com/problems/ways-to-split-array-into-good-subarrays/description/

func numberOfGoodSubarraySplits(nums []int) int {
	const mod int = 1e9 + 7
	ans, j := 1, -1
	for i, x := range nums {
		if x == 0 {
			continue
		}
		if j > -1 {
			ans = ans * (i - j) % mod
		}
		j = i
	}
	if j == -1 {
		return 0
	}
	return ans
}
```

### Rust

> 源码：[2750 Ways to Split Array Into Good Subarrays.rs](./2750%20Ways%20to%20Split%20Array%20Into%20Good%20Subarrays.rs)

```rust
// @desc see:https://leetcode.com/problems/ways-to-split-array-into-good-subarrays/description/

impl Solution {
    pub fn number_of_good_subarray_splits(nums: Vec<i32>) -> i32 {
        0
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [tan-wei/leetcode-rust](https://github.com/tan-wei/leetcode-rust)。
- 题目来源：[力扣中文 #2750](https://leetcode.cn/problems/ways-to-split-array-into-good-subarrays/description/) · [LeetCode #2750](https://leetcode.com/problems/ways-to-split-array-into-good-subarrays/description/)。
