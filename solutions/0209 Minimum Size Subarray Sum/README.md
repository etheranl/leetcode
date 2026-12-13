# [209. 长度最小的子数组 (Minimum Size Subarray Sum)](https://leetcode.cn/problems/minimum-size-subarray-sum/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`二分查找`、`前缀和`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-size-subarray-sum/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-size-subarray-sum/description/) | 源码：[JavaScript](./209%20Minimum%20Size%20Subarray%20Sum.js) · [Go](./209%20Minimum%20Size%20Subarray%20Sum.go) · [Rust](./209%20Minimum%20Size%20Subarray%20Sum.rs)

## 题目描述

<p>给定一个含有&nbsp;<code>n</code><strong>&nbsp;</strong>个正整数的数组和一个正整数 <code>target</code><strong> 。</strong></p>

<p>找出该数组中满足其总和大于等于<strong> </strong><code>target</code><strong> </strong>的长度最小的 <strong><span data-keyword="subarray-nonempty">子数组</span></strong>&nbsp;<code>[nums<sub>l</sub>, nums<sub>l+1</sub>, ..., nums<sub>r-1</sub>, nums<sub>r</sub>]</code> ，并返回其长度<strong>。</strong>如果不存在符合条件的子数组，返回 <code>0</code> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>target = 7, nums = [2,3,1,2,4,3]
<strong>输出：</strong>2
<strong>解释：</strong>子数组&nbsp;<code>[4,3]</code>&nbsp;是该条件下的长度最小的子数组。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>target = 4, nums = [1,4,4]
<strong>输出：</strong>1
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>target = 11, nums = [1,1,1,1,1,1,1,1]
<strong>输出：</strong>0
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= target &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>4</sup></code></li>
</ul>

<p>&nbsp;</p>

<p><strong>进阶：</strong></p>

<ul>
	<li>如果你已经实现<em> </em><code>O(n)</code> 时间复杂度的解法, 请尝试设计一个 <code>O(n log(n))</code> 时间复杂度的解法。</li>
</ul>

## 解题思路（中文）

### 方法一：前缀和 + 二分查找

> **思考**
>
> 枚举全部子数组求和需 $O(n^2)$。元素均为正整数，前缀和单调递增，固定左端后最短右端可用二分定位。
>
> 为此先求前缀和 $s$，对每个 $s[i]$ 二分最小的 $j$ 使 $s[j] \ge s[i]+\textit{target}$，用 $j-i$ 更新最短长度。

我们先预处理出数组 $\textit{nums}$ 的前缀和数组 $s$，其中 $s[i]$ 表示数组 $\textit{nums}$ 前 $i$ 项元素之和。由于数组 $\textit{nums}$ 中的元素都是正整数，因此数组 $s$ 也是单调递增的。另外，我们初始化答案 $\textit{ans} = n + 1$，其中 $n$ 为数组 $\textit{nums}$ 的长度。

接下来，我们遍历前缀和数组 $s$，对于其中的每个元素 $s[i]$，我们可以通过二分查找的方法找到满足 $s[j] \geq s[i] + \textit{target}$ 的最小下标 $j$，如果 $j \leq n$，则说明存在满足条件的子数组，我们可以更新答案，即 $\textit{ans} = \min(\textit{ans}, j - i)$。

最后，如果 $\textit{ans} \leq n$，则说明存在满足条件的子数组，返回 $\textit{ans}$，否则返回 $0$。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Prefix Sum + Binary Search

> **Thinking**
>
> Summing every subarray is $O(n^2)$. All elements are positive, so prefix sums are monotone and the shortest right end for a fixed left end can be binary-searched.
>
> After building $s$, for each $s[i]$ we find the least $j$ with $s[j] \ge s[i]+\textit{target}$ and update the length by $j-i$.

First, we preprocess the prefix sum array $s$ of the array $\textit{nums}$, where $s[i]$ represents the sum of the first $i$ elements of the array $\textit{nums}$. Since all elements in the array $\textit{nums}$ are positive integers, the array $s$ is also monotonically increasing. Also, we initialize the answer $\textit{ans} = n + 1$, where $n$ is the length of the array $\textit{nums}$.

Next, we traverse the prefix sum array $s$. For each element $s[i]$, we can find the smallest index $j$ that satisfies $s[j] \geq s[i] + \textit{target}$ by binary search. If $j \leq n$, it means that there exists a subarray that satisfies the condition, and we can update the answer, i.e., $\textit{ans} = \min(\textit{ans}, j - i)$.

Finally, if $\textit{ans} \leq n$, it means that there exists a subarray that satisfies the condition, return $\textit{ans}$, otherwise return $0$.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入正整数数组 nums 与 target"]) --> A["初始化 left = 0, sum = 0, best = 无穷大"]
    A --> B["右移 right 累加 sum += nums[right]"]
    B --> C{"窗口和 sum ≥ target?"}
    C -->|"是"| D["更新最短长度 best, 减去 nums[left++] 缩窗"]
    D --> C
    C -->|"否"| E{"right 是否扫完数组?"}
    E -->|"否"| B
    E -->|"是"| Z(["若 best 未更新返回 0 否则返回 best"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[209 Minimum Size Subarray Sum.js](./209%20Minimum%20Size%20Subarray%20Sum.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-size-subarray-sum/description/
 */

/**
 * @param {number} target
 * @param {number[]} nums
 * @return {number}
 */
var minSubArrayLen = function (target, nums) {
  let best = Infinity, sum = 0, left = 0;
  for (let right = 0; right < nums.length; right++) {
    sum += nums[right];
    while (sum >= target) {
      best = Math.min(best, right - left + 1);
      sum -= nums[left++];
    }
  }
  return best === Infinity ? 0 : best;
};
```

### Go

> 源码：[209 Minimum Size Subarray Sum.go](./209%20Minimum%20Size%20Subarray%20Sum.go)

```go
// @desc see:https://leetcode.com/problems/minimum-size-subarray-sum/description/

func minSubArrayLen(target int, nums []int) int {
	n := len(nums)
	s := make([]int, n+1)
	for i, x := range nums {
		s[i+1] = s[i] + x
	}
	ans := n + 1
	for i, x := range s {
		j := sort.SearchInts(s, x+target)
		if j <= n {
			ans = min(ans, j-i)
		}
	}
	if ans == n+1 {
		return 0
	}
	return ans
}
```

### Rust

> 源码：[209 Minimum Size Subarray Sum.rs](./209%20Minimum%20Size%20Subarray%20Sum.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-size-subarray-sum/description/

impl Solution {
    pub fn min_sub_array_len(target: i32, nums: Vec<i32>) -> i32 {
        let n = nums.len();
        let mut res = n + 1;
        let mut sum = 0;
        let mut i = 0;
        for j in 0..n {
            sum += nums[j];

            while sum >= target {
                res = res.min(j - i + 1);
                sum -= nums[i];
                i += 1;
            }
        }
        if res == n + 1 {
            return 0;
        }
        res as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #209](https://leetcode.cn/problems/minimum-size-subarray-sum/description/) · [LeetCode #209](https://leetcode.com/problems/minimum-size-subarray-sum/description/)。
