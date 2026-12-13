# [2439. 最小化数组中的最大值 (Minimize Maximum of Array)](https://leetcode.cn/problems/minimize-maximum-of-array/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`二分查找`、`动态规划`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/minimize-maximum-of-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimize-maximum-of-array/description/) | 源码：[JavaScript](./2439%20Minimize%20Maximum%20of%20Array.js) · [Go](./2439%20Minimize%20Maximum%20of%20Array.go) · [Rust](./2439%20Minimize%20Maximum%20of%20Array.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong>&nbsp;开始的数组&nbsp;<code>nums</code>&nbsp;，它含有&nbsp;<code>n</code>&nbsp;个非负整数。</p>

<p>每一步操作中，你需要：</p>

<ul>
	<li>选择一个满足&nbsp;<code>1 &lt;= i &lt; n</code>&nbsp;的整数 <code>i</code>&nbsp;，且&nbsp;<code>nums[i] &gt; 0</code>&nbsp;。</li>
	<li>将&nbsp;<code>nums[i]</code>&nbsp;减 1 。</li>
	<li>将&nbsp;<code>nums[i - 1]</code>&nbsp;加 1 。</li>
</ul>

<p>你可以对数组执行 <strong>任意</strong>&nbsp;次上述操作，请你返回可以得到的 <code>nums</code>&nbsp;数组中<b>&nbsp;最大值</b>&nbsp;<strong>最小</strong> 为多少。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>nums = [3,7,1,6]
<b>输出：</b>5
<strong>解释：</strong>
一串最优操作是：
1. 选择 i = 1 ，nums 变为 [4,6,1,6] 。
2. 选择 i = 3 ，nums 变为 [4,6,2,5] 。
3. 选择 i = 1 ，nums 变为 [5,5,2,5] 。
nums 中最大值为 5 。无法得到比 5 更小的最大值。
所以我们返回 5 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>nums = [10,1]
<b>输出：</b>10
<strong>解释：</strong>
最优解是不改动 nums ，10 是最大值，所以返回 10 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == nums.length</code></li>
	<li><code>2 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：二分查找

> **思考**
>
> 操作只能把 $i$ 的值分给 $i-1$，等价于把超量向左传递。要最小化最终最大值， $n \le 10^5$，对上限二分。
>
> 从右往左看：若某位超过 $mx$，差额必须继续左传。最后检查传入下标 $0$ 的量加上 $\textit{nums}[0]$ 是否仍 $\le mx$。

最小化数组的最大值，容易想到二分查找。我们二分枚举数组的最大值 $mx$，找到一个满足题目要求的、且值最小的 $mx$ 即可。

时间复杂度 $O(n \log M)$。其中 $n$ 为数组的长度，而 $M$ 为数组中的最大值。

## Solution Explanation (English)

### Solution 1: Binary Search

> **Thinking**
>
> An operation moves value from $i$ to $i-1$, i.e. excess flows left. Minimizing the final maximum at $n\le 10^5$ is a binary search on that cap $mx$.
>
> Scan right to left: anything above $mx$ is forwarded. The guess is feasible iff $\textit{nums}[0]$ plus the leftover forwarded amount is still $\le mx$.

To minimize the maximum value of the array, it is intuitive to use binary search. We binary search for the maximum value $mx$ of the array, and find the smallest $mx$ that satisfies the problem requirements.

The time complexity is $O(n \log M)$, where $n$ is the length of the array, and $M$ is the maximum value in the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入非负整数数组 nums"]) --> A["在值域 [0, max(nums)] 上二分目标上限 mid"]
    A --> B["从右向左扫描，维护超额左传量 carry = max(0, nums[i] + carry - mid)"]
    B --> C{"最终传出下标 0 的 carry == 0?"}
    C -->|"是"| D["上限 mid 可行，记录答案并收缩右边界 right = mid - 1"]
    C -->|"否"| E["上限过小，增大左边界 left = mid + 1"]
    D --> F{"left ≤ right?"}
    E --> F
    F -->|"是"| A
    F -->|"否"| Z(["返回最小可行最大值"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2439 Minimize Maximum of Array.js](./2439%20Minimize%20Maximum%20of%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimize-maximum-of-array/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var minimizeArrayValue = function(nums) {
  let left = 0;
  let right = Math.max(...nums);
  let result = right;

  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    let carry = 0;
    let valid = true;

    for (let i = nums.length - 1; i >= 0; i--) {
      const total = nums[i] + carry;
      if (total > mid) {
        if (i === 0) {
          valid = false;
          break;
        }
        carry = total - mid;
      } else {
        carry = 0;
      }
    }

    if (valid) {
      result = mid;
      right = mid - 1;
    } else {
      left = mid + 1;
    }
  }

  return result;
};
```

### Go

> 源码：[2439 Minimize Maximum of Array.go](./2439%20Minimize%20Maximum%20of%20Array.go)

```go
// @desc see:https://leetcode.com/problems/minimize-maximum-of-array/description/

func minimizeArrayValue(nums []int) int {
	check := func(mx int) bool {
		d := 0
		for i := len(nums) - 1; i > 0; i-- {
			d = max(0, nums[i]+d-mx)
		}
		return nums[0]+d <= mx
	}

	left, right := 0, slices.Max(nums)
	for left < right {
		mid := (left + right) >> 1
		if check(mid) {
			right = mid
		} else {
			left = mid + 1
		}
	}
	return left
}
```

### Rust

> 源码：[2439 Minimize Maximum of Array.rs](./2439%20Minimize%20Maximum%20of%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/minimize-maximum-of-array/description/

impl Solution {
    pub fn minimize_array_value(nums: Vec<i32>) -> i32 {
        let mut sum = 0;
        let mut result = 0_u32;
        let mut count = 0;

        for num in nums {
            sum += u64::from(num.cast_unsigned());
            count += 1;
            result = result.max(sum.div_ceil(count) as _);
        }

        result as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2439](https://leetcode.cn/problems/minimize-maximum-of-array/description/) · [LeetCode #2439](https://leetcode.com/problems/minimize-maximum-of-array/description/)。
