# [16. 最接近的三数之和 (3Sum Closest)](https://leetcode.cn/problems/3sum-closest/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`双指针`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/3sum-closest/description/) · [LeetCode 英文题面](https://leetcode.com/problems/3sum-closest/description/) | 源码：[JavaScript](./16%203Sum%20Closest.js) · [Go](./16%203Sum%20Closest.go) · [Rust](./16%203Sum%20Closest.rs)

## 题目描述

<p>给定一个长度为 <code>n</code> 的整数数组&nbsp;<code>nums</code><em>&nbsp;</em>和 一个整数&nbsp;<code>target</code>。</p>

<p>请你从 <code>nums</code><em> </em>中选出三个在 <strong>不同下标位置</strong> 的整数，使它们的和与&nbsp;<code>target</code>&nbsp;<strong>最接近</strong>。</p>

<p>返回这三个数的和。</p>

<p>假定每组输入只存在 <strong>恰好</strong> 一个解。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [-1,2,1,-4], target = 1
<strong>输出：</strong>2
<strong>解释：</strong>与 target 最接近的和是 2 (-1 + 2 + 1 = 2)。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [0,0,0], target = 1
<strong>输出：</strong>0
<strong>解释：</strong>与 target 最接近的和是 0（0 + 0 + 0 = 0）。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>3 &lt;= nums.length &lt;= 1000</code></li>
	<li><code>-1000 &lt;= nums[i] &lt;= 1000</code></li>
	<li><code>-10<sup>4</sup> &lt;= target &lt;= 10<sup>4</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：排序 + 双指针

> **思考**
>
> 若枚举所有三元组并记录与 $\textit{target}$ 最接近的和，时间复杂度为 $O(n^3)$。 $n \le 1000$，无法通过。
>
> 固定一个数后，问题退化为在剩余数组中找两个数，使其和最接近给定值。我们并不需要全部三元组，只要最接近 $\textit{target}$ 的那个和。将数组排序后：若当前和偏大，只能缩小右端；若偏小，只能增大左端；若恰好等于 $\textit{target}$，已经是最优。
>
> 因此枚举第一个数，在右侧用双指针按与 $\textit{target}$ 的大小夹逼，并维护最小偏差。题目保证答案唯一，不必处理重复。

我们将数组排序，然后遍历数组，对于每个元素 $\textit{nums}[i]$，我们使用指针 $j$ 和 $k$ 分别指向 $i+1$ 和 $n-1$，计算三数之和，如果三数之和等于 $\textit{target}$，则直接返回 $\textit{target}$，否则根据与 $\textit{target}$ 的差值更新答案。如果三数之和大于 $\textit{target}$，则将 $k$ 向左移动一位，否则将 $j$ 向右移动一位。

时间复杂度 $O(n^2)$，空间复杂度 $O(\log n)$。其中 $n$ 为数组长度。

## Solution Explanation (English)

### Solution 1: Sorting + Two Pointers

> **Thinking**
>
> The first idea is to try every triplet and keep the sum closest to $\textit{target}$. That is $O(n^3)$. $n\le 1000$ is about $10^9$ operations and will not pass.
>
> The bottleneck is still brute-forcing the other two numbers after fixing one. We do not need every triplet, only the sum nearest $\textit{target}$. After sorting, a sum that is too large can only get closer by moving the right end left; one that is too small must move the left end right. An exact hit is already optimal.
>
> So we enumerate the first number and squeeze the rest with two pointers, tracking the smallest deviation. The answer is unique, so we need not skip duplicates.

We sort the array first, then traverse the array. For each element $\textit{nums}[i]$, we use pointers $j$ and $k$ to point to $i+1$ and $n-1$ respectively, calculate the sum of the three numbers. If the sum of the three numbers equals $\textit{target}$, we directly return $\textit{target}$. Otherwise, we update the answer based on the difference from $\textit{target}$. If the sum of the three numbers is greater than $\textit{target}$, we move $k$ one place to the left, otherwise, we move $j$ one place to the right.

The time complexity is $O(n^2)$, and the space complexity is $O(\log n)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums 与 target"]) --> A["对 nums 升序排序, 初始化最优和 best"]
    A --> B["固定下标 i, 双指针 l = i+1, r = n-1"]
    B --> C["计算三数和 sum 并更新最接近 target 的 best"]
    C --> D{"sum 与 target 关系?"}
    D -->|"相等"| Z(["直接返回 target"])
    D -->|"sum 小于 target"| E["l++ 增大三数和"]
    D -->|"sum 大于 target"| F["r-- 减小三数和"]
    E --> C
    F --> C
    C -->|"全部 i 枚举完"| G(["返回 best"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[16 3Sum Closest.js](./16%203Sum%20Closest.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/3sum-closest/description/
 */

/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number}
 */
var threeSumClosest = function (nums, target) {
  nums.sort((a, b) => a - b);
  let best = nums[0] + nums[1] + nums[2];
  for (let i = 0; i < nums.length - 2; i++) {
    let l = i + 1, r = nums.length - 1;
    while (l < r) {
      const sum = nums[i] + nums[l] + nums[r];
      if (sum === target) return sum;
      if (Math.abs(sum - target) < Math.abs(best - target)) best = sum;
      if (sum < target) l++; else r--;
    }
  }
  return best;
};
```

### Go

> 源码：[16 3Sum Closest.go](./16%203Sum%20Closest.go)

```go
// @desc see:https://leetcode.com/problems/3sum-closest/description/

func threeSumClosest(nums []int, target int) int {
	sort.Ints(nums)
	ans := 1 << 30
	n := len(nums)
	for i, v := range nums {
		j, k := i+1, n-1
		for j < k {
			t := v + nums[j] + nums[k]
			if t == target {
				return t
			}
			if abs(t-target) < abs(ans-target) {
				ans = t
			}
			if t > target {
				k--
			} else {
				j++
			}
		}
	}
	return ans
}

func abs(x int) int {
	if x < 0 {
		return -x
	}
	return x
}
```

### Rust

> 源码：[16 3Sum Closest.rs](./16%203Sum%20Closest.rs)

```rust
// @desc see:https://leetcode.com/problems/3sum-closest/description/

use std::cmp::Ordering;

impl Solution {
    fn two_sum_closest_head(head: i32, rest: &[i32], target: i32, result: &mut i32) {
        if let Some((&tail, body)) = rest.split_last() {
            Self::two_sum_closest_dispatch(head, tail, body, target, result);
        }
    }

    fn two_sum_closest_tail(tail: i32, rest: &[i32], target: i32, result: &mut i32) {
        if let Some((&head, body)) = rest.split_first() {
            Self::two_sum_closest_dispatch(head, tail, body, target, result);
        }
    }

    fn two_sum_closest_dispatch(head: i32, tail: i32, body: &[i32], target: i32, result: &mut i32) {
        let sum = head + tail;

        if (target - sum).abs() < (target - *result).abs() {
            *result = sum;
        }

        match sum.cmp(&target) {
            Ordering::Less => Self::two_sum_closest_tail(tail, body, target, result),
            Ordering::Equal => {}
            Ordering::Greater => Self::two_sum_closest_head(head, body, target, result),
        }
    }

    fn two_sum_closest(head: i32, tail: i32, body: &[i32], target: i32) -> i32 {
        let mut sum = head + tail;

        match sum.cmp(&target) {
            Ordering::Less => Self::two_sum_closest_tail(tail, body, target, &mut sum),
            Ordering::Equal => {}
            Ordering::Greater => Self::two_sum_closest_head(head, body, target, &mut sum),
        }

        sum
    }

    fn three_sum_closest_helper(first: i32, last: i32, body: &[i32], target: i32, result: &mut i32) {
        if let Some((&second, body)) = body.split_first() {
            let three_sum = first + Self::two_sum_closest(second, last, body, target - first);

            if (target - three_sum).abs() < (*result - target).abs() {
                *result = three_sum;
            }

            Self::three_sum_closest_helper(second, last, body, target, result);
        }
    }

    pub fn three_sum_closest(nums: Vec<i32>, target: i32) -> i32 {
        let mut nums = nums;
        let (&mut first, rest) = nums.split_first_mut().unwrap();

        rest.sort_unstable();

        let (&second, rest) = rest.split_first().unwrap();
        let (&last, rest) = rest.split_last().unwrap();
        let mut three_sum = first + Self::two_sum_closest(second, last, rest, target - first);

        Self::three_sum_closest_helper(second, last, rest, target, &mut three_sum);

        three_sum
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #16](https://leetcode.cn/problems/3sum-closest/description/) · [LeetCode #16](https://leetcode.com/problems/3sum-closest/description/)。
