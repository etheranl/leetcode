# [561. 数组拆分 (Array Partition)](https://leetcode.cn/problems/array-partition/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`计数排序`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/array-partition/description/) · [LeetCode 英文题面](https://leetcode.com/problems/array-partition/description/) | 源码：[JavaScript](./561%20Array%20Partition.js) · [Go](./561%20Array%20Partition.go) · [Rust](./561%20Array%20Partition.rs)

## 题目描述

<p>给定长度为&nbsp;<code>2n</code><strong>&nbsp;</strong>的整数数组 <code>nums</code> ，你的任务是将这些数分成&nbsp;<code>n</code><strong> </strong>对, 例如 <code>(a<sub>1</sub>, b<sub>1</sub>), (a<sub>2</sub>, b<sub>2</sub>), ..., (a<sub>n</sub>, b<sub>n</sub>)</code> ，使得从 <code>1</code> 到&nbsp;<code>n</code> 的 <code>min(a<sub>i</sub>, b<sub>i</sub>)</code> 总和最大。</p>

<p>返回该 <strong>最大总和</strong> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,4,3,2]
<strong>输出：</strong>4
<strong>解释：</strong>所有可能的分法（忽略元素顺序）为：
1. (1, 4), (2, 3) -&gt; min(1, 4) + min(2, 3) = 1 + 2 = 3
2. (1, 3), (2, 4) -&gt; min(1, 3) + min(2, 4) = 1 + 2 = 3
3. (1, 2), (3, 4) -&gt; min(1, 2) + min(3, 4) = 1 + 3 = 4
所以最大总和为 4</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [6,2,6,5,1,2]
<strong>输出：</strong>9
<strong>解释：</strong>最优的分法为 (2, 1), (2, 5), (6, 6). min(2, 1) + min(2, 5) + min(6, 6) = 1 + 2 + 6 = 9
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 10<sup>4</sup></code></li>
	<li><code>nums.length == 2 * n</code></li>
	<li><code>-10<sup>4</sup> &lt;= nums[i] &lt;= 10<sup>4</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：排序

> **思考**
>
> 两两配对后取每对较小值之和，要让这个和最大。较小值被浪费的是较大的那个数，因此应让较大值尽量小——即与接近的数配对。
>
> 排序后相邻两项组成一对， $a_1+a_3+\cdots$ 即为最优。证明上，任何交叉配对都可以调整成相邻配对且不变更差。

对于一个数对 $(a, b)$，我们不妨设 $a \leq b$，那么 $\min(a, b) = a$。为了使得总和尽可能大，我们取的 $b$ 应该与 $a$ 尽可能接近，这样可以保留更大的数。

因此，我们可以对数组 $\textit{nums}$ 进行排序，然后将相邻的两个数分为一组，取每组的第一个数相加即可。

时间复杂度 $O(n \log n)$，空间复杂度 $O(\log n)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Sorting

> **Thinking**
>
> Pair numbers and sum the smaller of each pair; maximize that sum. The larger value in a pair is discarded, so it should be as small as possible — pair close values.
>
> Sort and pair adjacent elements; the sum of every other number is optimal. Any crossing pair can be uncrossed without decreasing the sum.

For a pair of numbers $(a, b)$, we can assume $a \leq b$, then $\min(a, b) = a$. In order to make the sum as large as possible, the $b$ we choose should be as close to $a$ as possible, so as to retain a larger number.

Therefore, we can sort the array $\textit{nums}$, then divide every two adjacent numbers into a group, and add the first number of each group.

The time complexity is $O(n \log n)$, and the space complexity is $O(\log n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["对 nums 升序排序"]
    A --> B["初始化 sum = 0, i = 0"]
    B --> C{"i 小于 nums.length?"}
    C -->|"是"| D["sum += nums[i], i += 2"]
    D --> C
    C -->|"否"| Z(["返回最大总和 sum"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[561 Array Partition.js](./561%20Array%20Partition.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/array-partition/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var arrayPairSum = function (nums) {
  nums.sort((a, b) => a - b);
  let sum = 0;
  for (let i = 0; i < nums.length; i += 2) sum += nums[i];
  return sum;
};
```

### Go

> 源码：[561 Array Partition.go](./561%20Array%20Partition.go)

```go
// @desc see:https://leetcode.com/problems/array-partition/description/

func arrayPairSum(nums []int) (ans int) {
	sort.Ints(nums)
	for i := 0; i < len(nums); i += 2 {
		ans += nums[i]
	}
	return
}
```

### Rust

> 源码：[561 Array Partition.rs](./561%20Array%20Partition.rs)

```rust
// @desc see:https://leetcode.com/problems/array-partition/description/

impl Solution {
    pub fn array_pair_sum(mut nums: Vec<i32>) -> i32 {
        nums.sort();
        nums.iter().step_by(2).sum()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #561](https://leetcode.cn/problems/array-partition/description/) · [LeetCode #561](https://leetcode.com/problems/array-partition/description/)。
