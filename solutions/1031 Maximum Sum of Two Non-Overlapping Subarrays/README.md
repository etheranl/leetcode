# [1031. 两个无重叠子数组的最大和 (Maximum Sum of Two Non-Overlapping Subarrays)](https://leetcode.cn/problems/maximum-sum-of-two-non-overlapping-subarrays/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-sum-of-two-non-overlapping-subarrays/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-sum-of-two-non-overlapping-subarrays/description/) | 源码：[JavaScript](./1031%20Maximum%20Sum%20of%20Two%20Non-Overlapping%20Subarrays.js) · [Go](./1031%20Maximum%20Sum%20of%20Two%20Non-Overlapping%20Subarrays.go) · [Rust](./1031%20Maximum%20Sum%20of%20Two%20Non-Overlapping%20Subarrays.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code> 和两个整数 <code>firstLen</code> 和 <code>secondLen</code>，请你找出并返回两个无重叠<strong> 子数组 </strong>中元素的最大和<em>，</em>长度分别为 <code>firstLen</code> 和 <code>secondLen</code> 。</p>

<p>长度为 <code>firstLen</code> 的子数组可以出现在长为 <code>secondLen</code> 的子数组之前或之后，但二者必须是无重叠。</p>

<p>子数组是数组的一个 <strong>连续</strong> 部分。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [0,6,5,2,2,5,1,9,4], firstLen = 1, secondLen = 2
<strong>输出：</strong>20
<strong>解释：</strong>子数组的一种选择中，[9] 长度为 1，[6,5] 长度为 2。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [3,8,1,3,2,1,8,9,0], firstLen = 3, secondLen = 2
<strong>输出：</strong>29
<strong>解释：</strong>子数组的一种选择中，[3,8,1] 长度为 3，[8,9] 长度为 2。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>nums = [2,1,5,6,0,9,5,0,3,8], firstLen = 4, secondLen = 3
<strong>输出：</strong>31
<strong>解释：</strong>子数组的一种选择中，[5,6,0,9] 长度为 4，[0,3,8] 长度为 3。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= firstLen, secondLen &lt;= 1000</code></li>
	<li><code>2 &lt;= firstLen + secondLen &lt;= 1000</code></li>
	<li><code>firstLen + secondLen &lt;= nums.length &lt;= 1000</code></li>
	<li><code>0 &lt;= nums[i] &lt;= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一：前缀和 + 枚举

> **思考**
>
> 枚举两段的左右端点需要 $O(n^2)$，长度 $n\le 1000$ 偏紧。固定其中一段后，另一段的最优位置只取决于它左侧（或右侧）定长窗口的最大和。
>
> 前缀和使任意定长窗口的和可在 $O(1)$ 取出。分「长为 $\textit{firstLen}$ 的段在左」与「长为 $\textit{secondLen}$ 的段在左」两种情形，扫右段左端点时用变量 $t$ 维护左侧窗口的历史最大和。
>
> 两种情形各扫一遍，取较大者。

我们先预处理得到数组 $\textit{nums}$ 的前缀和数组 $s$，其中 $s[i]$ 表示 $\textit{nums}$ 中前 $i$ 个元素的和。

接下来，我们分两种情况枚举：

假设 $\textit{firstLen}$ 个元素的子数组在 $\textit{secondLen}$ 个元素的子数组的左边，那么我们可以枚举 $\textit{secondLen}$ 个元素的子数组的左端点 $i$，用变量 $t$ 维护左边 $\textit{firstLen}$ 个元素的子数组的最大和，那么答案就是 $t + s[i + \textit{secondLen}] - s[i]$。枚举完所有的 $i$，就可以得到候选答案。

假设 $\textit{secondLen}$ 个元素的子数组在 $\textit{firstLen}$ 个元素的子数组的左边，那么我们可以枚举 $\textit{firstLen}$ 个元素的子数组的左端点 $i$，用变量 $t$ 维护左边 $\textit{secondLen}$ 个元素的子数组的最大和，那么答案就是 $t + s[i + \textit{firstLen}] - s[i]$。枚举完所有的 $i$，就可以得到候选答案。

最后，我们取两种情况下的候选答案的最大值即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Enumerating both segments is $O(n^2)$ and tight at $n\le 1000$. After one segment is fixed, the other only needs the best fixed-length window on the remaining side.
>
> Prefix sums give any window sum in $O(1)$. We handle “ $\textit{firstLen}$ on the left” and “ $\textit{secondLen}$ on the left” separately, keeping the best left window in $t$ as the right window slides.
>
> The answer is the larger of the two scans.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums, firstLen, secondLen"]) --> A["预处理前缀和数组 prefixSums"]
    A --> B["情形一: 枚举 secondLen 在右, 维护左侧 firstLen 最大和"]
    B --> C["更新两边之和最大值 result"]
    C --> D["情形二: 枚举 firstLen 在右, 维护左侧 secondLen 最大和"]
    D --> E["再次更新 result"]
    E --> Z(["返回最大无重叠两段和 result"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1031 Maximum Sum of Two Non-Overlapping Subarrays.js](./1031%20Maximum%20Sum%20of%20Two%20Non-Overlapping%20Subarrays.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-sum-of-two-non-overlapping-subarrays/description/
 */

/**
 * @param {number[]} nums
 * @param {number} firstLen
 * @param {number} secondLen
 * @return {number}
 */
var maxSumTwoNoOverlap = function(nums, firstLen, secondLen) {
  const prefixSums = getPrefixSums(nums);
  let maxFirst = 0;
  let maxSecond = 0;
  let result = 0;

  for (let i = firstLen; i <= nums.length - secondLen; i++) {
    maxFirst = Math.max(maxFirst, prefixSums[i] - prefixSums[i - firstLen]);
    const secondSum = prefixSums[i + secondLen] - prefixSums[i];
    result = Math.max(result, maxFirst + secondSum);
  }

  for (let i = secondLen; i <= nums.length - firstLen; i++) {
    maxSecond = Math.max(maxSecond, prefixSums[i] - prefixSums[i - secondLen]);
    const firstSum = prefixSums[i + firstLen] - prefixSums[i];
    result = Math.max(result, maxSecond + firstSum);
  }

  return result;

  function getPrefixSums(arr) {
    const sums = [0];
    for (let i = 0; i < arr.length; i++) {
      sums.push(sums[i] + arr[i]);
    }
    return sums;
  }
};
```

### Go

> 源码：[1031 Maximum Sum of Two Non-Overlapping Subarrays.go](./1031%20Maximum%20Sum%20of%20Two%20Non-Overlapping%20Subarrays.go)

```go
// @desc see:https://leetcode.com/problems/maximum-sum-of-two-non-overlapping-subarrays/description/

func maxSumTwoNoOverlap(nums []int, firstLen int, secondLen int) (ans int) {
	n := len(nums)
	s := make([]int, n+1)
	for i, x := range nums {
		s[i+1] = s[i] + x
	}
	for i, t := firstLen, 0; i+secondLen-1 < n; i++ {
		t = max(t, s[i]-s[i-firstLen])
		ans = max(ans, t+s[i+secondLen]-s[i])
	}
	for i, t := secondLen, 0; i+firstLen-1 < n; i++ {
		t = max(t, s[i]-s[i-secondLen])
		ans = max(ans, t+s[i+firstLen]-s[i])
	}
	return
}
```

### Rust

> 源码：[1031 Maximum Sum of Two Non-Overlapping Subarrays.rs](./1031%20Maximum%20Sum%20of%20Two%20Non-Overlapping%20Subarrays.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-sum-of-two-non-overlapping-subarrays/description/

impl Solution {
    fn helper(nums: &[i32], left_len: usize, right_len: usize, buffer: &mut Vec<i32>) -> i32 {
        let n = nums.len();
        let mut right_sum = nums[n - right_len..].iter().copied().sum::<i32>();
        let mut max_right_sum = right_sum;

        for (&new, &old) in nums[left_len..].iter().zip(&nums[left_len + right_len..]).rev() {
            buffer.push(max_right_sum);

            right_sum = right_sum - old + new;
            max_right_sum = max_right_sum.max(right_sum);
        }

        let mut left_sum = nums[..left_len].iter().copied().sum::<i32>();
        let mut max_left_sum = left_sum;
        let mut result = max_left_sum + max_right_sum;

        for ((&old, &new), &max_right_sum) in nums[..n - (left_len + right_len)]
            .iter()
            .zip(&nums[left_len..])
            .zip(buffer.iter().rev())
        {
            left_sum = left_sum - old + new;
            max_left_sum = max_left_sum.max(left_sum);
            result = result.max(max_left_sum + max_right_sum);
        }

        buffer.clear();

        result
    }

    pub fn max_sum_two_no_overlap(nums: Vec<i32>, first_len: i32, second_len: i32) -> i32 {
        let first_len = first_len as _;
        let second_len = second_len as _;
        let mut buffer = Vec::with_capacity(nums.len() - (first_len + second_len));
        let mut result = Self::helper(&nums, first_len, second_len, &mut buffer);

        if first_len != second_len {
            result = result.max(Self::helper(&nums, second_len, first_len, &mut buffer));
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1031](https://leetcode.cn/problems/maximum-sum-of-two-non-overlapping-subarrays/description/) · [LeetCode #1031](https://leetcode.com/problems/maximum-sum-of-two-non-overlapping-subarrays/description/)。
