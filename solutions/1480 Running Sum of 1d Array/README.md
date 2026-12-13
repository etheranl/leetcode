# [1480. 一维数组的动态和 (Running Sum of 1d Array)](https://leetcode.cn/problems/running-sum-of-1d-array/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/running-sum-of-1d-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/running-sum-of-1d-array/description/) | 源码：[JavaScript](./1480%20Running%20Sum%20of%201d%20Array.js) · [Go](./1480%20Running%20Sum%20of%201d%20Array.go) · [Rust](./1480%20Running%20Sum%20of%201d%20Array.rs)

## 题目描述

<p>给你一个数组 <code>nums</code> 。数组「动态和」的计算公式为：<code>runningSum[i] = sum(nums[0]&hellip;nums[i])</code> 。</p>

<p>请返回 <code>nums</code> 的动态和。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>nums = [1,2,3,4]
<strong>输出：</strong>[1,3,6,10]
<strong>解释：</strong>动态和计算过程为 [1, 1+2, 1+2+3, 1+2+3+4] 。</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>nums = [1,1,1,1,1]
<strong>输出：</strong>[1,2,3,4,5]
<strong>解释：</strong>动态和计算过程为 [1, 1+1, 1+1+1, 1+1+1+1, 1+1+1+1+1] 。</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>nums = [3,1,2,10,1]
<strong>输出：</strong>[3,4,6,16,17]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 1000</code></li>
	<li><code>-10^6&nbsp;&lt;= nums[i] &lt;=&nbsp;10^6</code></li>
</ul>

## 解题思路（中文）

### 方法一：前缀和

> **思考**
>
> 输出每个前缀的和。 $n\le 1000$，一次 `accumulate` 即可。

我们直接遍历数组，对于当前元素 $\textit{nums}[i]$，我们将其与前缀和 $\textit{nums}[i-1]$ 相加，即可得到当前元素的前缀和 $\textit{nums}[i]$。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为数组长度。

## Solution Explanation (English)

### Solution 1: Prefix Sum

> **Thinking**
>
> Each output entry is a prefix sum. $n\le 1000$, so one `accumulate` pass is enough.

We directly traverse the array. For the current element $\textit{nums}[i]$, we add it with the prefix sum $\textit{nums}[i-1]$ to get the prefix sum $\textit{nums}[i]$ of the current element.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums 数组"]) --> A["设下标 i = 1"]
    A --> B{"i 小于 nums.length?"}
    B -->|"是"| C["令 nums[i] += nums[i - 1] 且 i++"]
    C --> B
    B -->|"否"| Z(["返回就地更新后的 nums"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1480 Running Sum of 1d Array.js](./1480%20Running%20Sum%20of%201d%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/running-sum-of-1d-array/description/
 */

/**
 * @param {number[]} nums
 * @return {number[]}
 */
function runningSum(nums) {
    for(let i = 1; i < nums.length; ++i){
        nums[i] += nums[i - 1];
    }
    return nums;
}
```

### Go

> 源码：[1480 Running Sum of 1d Array.go](./1480%20Running%20Sum%20of%201d%20Array.go)

```go
// @desc see:https://leetcode.com/problems/running-sum-of-1d-array/description/

func runningSum(nums []int) []int {
	for i := 1; i < len(nums); i++ {
		nums[i] += nums[i-1]
	}
	return nums
}
```

### Rust

> 源码：[1480 Running Sum of 1d Array.rs](./1480%20Running%20Sum%20of%201d%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/running-sum-of-1d-array/description/

impl Solution {
    pub fn running_sum(nums: Vec<i32>) -> Vec<i32> {
        let mut result = nums;
        let mut sum = 0;

        for target in &mut result {
            sum += *target;
            *target = sum;
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1480](https://leetcode.cn/problems/running-sum-of-1d-array/description/) · [LeetCode #1480](https://leetcode.com/problems/running-sum-of-1d-array/description/)。
