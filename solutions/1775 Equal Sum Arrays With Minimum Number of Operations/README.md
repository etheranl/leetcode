# [1775. 通过最少操作次数使数组的和相等 (Equal Sum Arrays With Minimum Number of Operations)](https://leetcode.cn/problems/equal-sum-arrays-with-minimum-number-of-operations/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`哈希表`、`计数`
>
> [力扣中文题面](https://leetcode.cn/problems/equal-sum-arrays-with-minimum-number-of-operations/description/) · [LeetCode 英文题面](https://leetcode.com/problems/equal-sum-arrays-with-minimum-number-of-operations/description/) | 源码：[JavaScript](./1775%20Equal%20Sum%20Arrays%20With%20Minimum%20Number%20of%20Operations.js) · [Go](./1775%20Equal%20Sum%20Arrays%20With%20Minimum%20Number%20of%20Operations.go) · [Rust](./1775%20Equal%20Sum%20Arrays%20With%20Minimum%20Number%20of%20Operations.rs)

## 题目描述

<p>给你两个长度可能不等的整数数组 <code>nums1</code> 和 <code>nums2</code> 。两个数组中的所有值都在 <code>1</code> 到 <code>6</code> 之间（包含 <code>1</code> 和 <code>6</code>）。</p>

<p>每次操作中，你可以选择 <strong>任意</strong> 数组中的任意一个整数，将它变成 <code>1</code> 到 <code>6</code> 之间 <strong>任意</strong> 的值（包含 <code>1</code> 和 <code><span style="">6</span></code>）。</p>

<p>请你返回使 <code>nums1</code> 中所有数的和与 <code>nums2</code> 中所有数的和相等的最少操作次数。如果无法使两个数组的和相等，请返回 <code>-1</code> 。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>nums1 = [1,2,3,4,5,6], nums2 = [1,1,2,2,2,2]
<b>输出：</b>3
<b>解释：</b>你可以通过 3 次操作使 nums1 中所有数的和与 nums2 中所有数的和相等。以下数组下标都从 0 开始。
- 将 nums2[0] 变为 6 。 nums1 = [1,2,3,4,5,6], nums2 = [<strong>6</strong>,1,2,2,2,2] 。
- 将 nums1[5] 变为 1 。 nums1 = [1,2,3,4,5,<strong>1</strong>], nums2 = [6,1,2,2,2,2] 。
- 将 nums1[2] 变为 2 。 nums1 = [1,2,<strong>2</strong>,4,5,1], nums2 = [6,1,2,2,2,2] 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>nums1 = [1,1,1,1,1,1,1], nums2 = [6]
<b>输出：</b>-1
<b>解释：</b>没有办法减少 nums1 的和或者增加 nums2 的和使二者相等。
</pre>

<p><strong>示例 3：</strong></p>

<pre><b>输入：</b>nums1 = [6,6], nums2 = [1]
<b>输出：</b>3
<b>解释：</b>你可以通过 3 次操作使 nums1 中所有数的和与 nums2 中所有数的和相等。以下数组下标都从 0 开始。
- 将 nums1[0] 变为 2 。 nums1 = [<strong>2</strong>,6], nums2 = [1] 。
- 将 nums1[1] 变为 2 。 nums1 = [2,<strong>2</strong>], nums2 = [1] 。
- 将 nums2[0] 变为 4 。 nums1 = [2,2], nums2 = [<strong>4</strong>] 。
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums1.length, nums2.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums1[i], nums2[i] &lt;= 6</code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心 + 排序

> **思考**
>
> 元素只能改到 $[1,6]$，要让两数组和相等且改动次数最少。 $n\le 10^5$，需按「一次改动能缩小的差距」贪心。
>
> 不妨设 $s_1<s_2$。较小数组每个数最多加到 $6$，较大数组最多减到 $1$。把这些增量收集后降序，能一次减多少差距就减多少，直到差距非正。

我们用 $s_1$ 和 $s_2$ 分别表示数组 `nums1` 和 `nums2` 的和。

如果 $s_1 = s_2$，则不需要任何操作，直接返回 $0$。否则，我们不妨设 $s_1 \lt s_2$，即 $\textit{nums}_1$ 中的元素和小于 $\textit{nums}_2$ 中的元素和，那么两个数组元素和的差值 $d=s_2-s_1$。

要使得两个数组元素和相等，我们需要对 `nums1` 中的元素进行增大操作，对 `nums2` 中的元素进行减小操作。

对于 `nums1` 中的每个元素 $v$，我们最多可以将其增大到 $6$，那么 $v$ 可以增大的量为 $6-v$。对于 `nums2` 中的每个元素 $v$，我们最多可以将其减小到 $1$，那么 $v$ 可以减小的量为 $v-1$。

我们将每个元素的变化量放入数组 `arr` 中，然后对数组 `arr` 进行降序排列。

接下来，我们从数组 `arr` 的第一个元素开始，贪心地将 $d$ 减去每个元素的变化量，直到 $d \leq 0$，返回此时的操作次数即可。

遍历结束后，如果 $d \gt 0$，说明无法使得两个数组元素和相等，返回 $-1$。

时间复杂度 $O((m+n) \log (m + n))$，空间复杂度 $O(m+n)$。其中 $m$ 和 $n$ 分别为数组 $\textit{nums1}$ 和 $\textit{nums2}$ 的长度。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Values may only change inside $[1,6]$. We want equal sums with the fewest changes. $n\le 10^5$, so greedily spend the change that shrinks the gap most.
>
> Assume $s_1<s_2$. Each small-array entry can grow to $6$ and each large-array entry can shrink to $1$. Sort those deltas descending and subtract from the gap until it is nonpositive.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums1 与 nums2"]) --> A["计算两数组和 s1, s2，保证 s1 ≤ s2"]
    A --> B{"s1 == s2?"}
    B -->|"是"| Z(["无需操作，返回 0"])
    B -->|"否"| C["收集增减幅度: nums1 存 6-x，nums2 存 y-1"]
    C --> D["将所有可调幅度降序排序，设差值 d = s2 - s1"]
    D --> E["依次贪心减去最大幅度并累计操作次数"]
    E --> F{"d ≤ 0 或幅度耗尽?"}
    F -->|"是"| G(["若 d ≤ 0 返回次数，否则返回 -1"])
    F -->|"否"| E
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1775 Equal Sum Arrays With Minimum Number of Operations.js](./1775%20Equal%20Sum%20Arrays%20With%20Minimum%20Number%20of%20Operations.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/equal-sum-arrays-with-minimum-number-of-operations/description/
 */

/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number}
 */
var minOperations = function(nums1, nums2) {
  let sum1 = nums1.reduce((a, b) => a + b, 0);
  let sum2 = nums2.reduce((a, b) => a + b, 0);

  if (sum1 < sum2) {
    [nums1, nums2, sum1, sum2] = [nums2, nums1, sum2, sum1];
  }

  const maxSum1 = nums1.length * 6;
  const minSum1 = nums1.length;
  const maxSum2 = nums2.length * 6;
  const minSum2 = nums2.length;

  if (maxSum1 < minSum2 || maxSum2 < minSum1) return -1;

  let result = 0;
  const gains = [];
  const losses = [];

  for (const num of nums1) {
    losses.push(num - 1);
  }
  for (const num of nums2) {
    gains.push(6 - num);
  }

  losses.sort((a, b) => b - a);
  gains.sort((a, b) => b - a);

  let i = 0;
  let j = 0;
  let diff = sum1 - sum2;

  while (diff > 0 && (i < losses.length || j < gains.length)) {
    const change = i < losses.length && (j >= gains.length || losses[i] >= gains[j])
      ? losses[i++]
      : gains[j++];
    const take = Math.min(diff, change);
    diff -= take;
    result++;
  }

  return result;
};
```

### Go

> 源码：[1775 Equal Sum Arrays With Minimum Number of Operations.go](./1775%20Equal%20Sum%20Arrays%20With%20Minimum%20Number%20of%20Operations.go)

```go
// @desc see:https://leetcode.com/problems/equal-sum-arrays-with-minimum-number-of-operations/description/

func minOperations(nums1 []int, nums2 []int) int {
	s1, s2 := sum(nums1), sum(nums2)
	if s1 == s2 {
		return 0
	}
	if s1 > s2 {
		return minOperations(nums2, nums1)
	}
	d := s2 - s1
	arr := []int{}
	for _, v := range nums1 {
		arr = append(arr, 6-v)
	}
	for _, v := range nums2 {
		arr = append(arr, v-1)
	}
	sort.Sort(sort.Reverse(sort.IntSlice(arr)))
	for i, v := range arr {
		d -= v
		if d <= 0 {
			return i + 1
		}
	}
	return -1
}

func sum(nums []int) (s int) {
	for _, v := range nums {
		s += v
	}
	return
}
```

### Rust

> 源码：[1775 Equal Sum Arrays With Minimum Number of Operations.rs](./1775%20Equal%20Sum%20Arrays%20With%20Minimum%20Number%20of%20Operations.rs)

```rust
// @desc see:https://leetcode.com/problems/equal-sum-arrays-with-minimum-number-of-operations/description/

use std::mem;

impl Solution {
    fn count_nums(nums: Vec<i32>) -> [u32; 6] {
        let mut result = [0; 6];

        for num in nums {
            result[num.cast_unsigned() as usize - 1] += 1;
        }

        result
    }

    fn calculate_sum(counts: &[u32; 6]) -> u32 {
        let mut result = 0;
        let mut i = 0;

        for count in counts {
            i += 1;
            result += i * count;
        }

        result
    }

    pub fn min_operations(nums1: Vec<i32>, nums2: Vec<i32>) -> i32 {
        let mut counts_1 = Self::count_nums(nums1);
        let sums_1 = Self::calculate_sum(&counts_1);
        let mut counts_2 = Self::count_nums(nums2);
        let sums_2 = Self::calculate_sum(&counts_2);

        let mut diff = if sums_2 < sums_1 {
            mem::swap(&mut counts_1, &mut counts_2);

            sums_1 - sums_2
        } else {
            sums_2 - sums_1
        };

        let mut iter = counts_1.iter().zip(counts_2.iter().rev()).map(|(lhs, rhs)| lhs + rhs);
        let mut gain = 6;
        let mut result = 0;

        while diff != 0 {
            if let Some(count) = iter.next() {
                gain -= 1;

                if let Some(required) = (diff + gain - 1).checked_div(gain) {
                    if count < required {
                        result += count;

                        diff -= gain * count;
                    } else {
                        result += required;

                        break;
                    }
                }
            } else {
                return -1;
            }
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
- 题目来源：[力扣中文 #1775](https://leetcode.cn/problems/equal-sum-arrays-with-minimum-number-of-operations/description/) · [LeetCode #1775](https://leetcode.com/problems/equal-sum-arrays-with-minimum-number-of-operations/description/)。
