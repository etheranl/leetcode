# [321. 拼接最大数 (Create Maximum Number)](https://leetcode.cn/problems/create-maximum-number/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`栈`、`贪心`、`数组`、`双指针`、`单调栈`
>
> [力扣中文题面](https://leetcode.cn/problems/create-maximum-number/description/) · [LeetCode 英文题面](https://leetcode.com/problems/create-maximum-number/description/) | 源码：[JavaScript](./321%20Create%20Maximum%20Number.js) · [Go](./321%20Create%20Maximum%20Number.go) · [Rust](./321%20Create%20Maximum%20Number.rs)

## 题目描述

<p>给你两个整数数组 <code>nums1</code> 和 <code>nums2</code>，它们的长度分别为 <code>m</code> 和 <code>n</code>。数组 <code>nums1</code> 和 <code>nums2</code> 分别代表两个数各位上的数字。同时你也会得到一个整数 <code>k</code>。</p>

<p>请你利用这两个数组中的数字创建一个长度为 <code>k &lt;= m + n</code> 的最大数。同一数组中数字的相对顺序必须保持不变。</p>

<p>返回代表答案的长度为 <code>k</code> 的数组。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums1 = [3,4,6,5], nums2 = [9,1,2,5,8,3], k = 5
<strong>输出：</strong>[9,8,6,5,3]
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums1 = [6,7], nums2 = [6,0,4], k = 5
<strong>输出：</strong>[6,7,6,0,4]
</pre>

<p><strong class="example">示例 3：</strong></p>

<pre>
<strong>输入：</strong>nums1 = [3,9], nums2 = [8,9], k = 3
<strong>输出：</strong>[9,8,9]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>m == nums1.length</code></li>
	<li><code>n == nums2.length</code></li>
	<li><code>1 &lt;= m, n &lt;= 500</code></li>
	<li><code>0 &lt;= nums1[i], nums2[i] &lt;= 9</code></li>
	<li><code>1 &lt;= k &lt;= m + n</code></li>
	<li><code>nums1</code>&nbsp;和&nbsp;<code>nums2</code> 没有前导 0。</li>
</ul>

## 解题思路（中文）

### 方法一：枚举 + 单调栈

> **思考**
>
> 要从两数组按相对顺序各取若干位，拼成长度为 $k$ 的最大数。单一单调栈只能处理一个数组。
>
> 枚举从 $\textit{nums1}$ 取 $x$ 位（可行范围内），两数组分别用单调栈抽长度为 $x$ 与 $k-x$ 的最大子序列，再按字典序归并。比较所有 $x$ 的合并结果取最大。归并时相等前缀须递归看后面，以免局部贪心出错。

我们可以枚举从数组 $\textit{nums1}$ 中取出 $x$ 个数，那么从数组 $\textit{nums2}$ 中就需要取出 $k-x$ 个数。其中 $x \in [\max(0, k-n), \min(k, m)]$。

对于每一个 $x$，我们可以使用单调栈求出数组 $\textit{nums1}$ 中长度为 $x$ 的最大子序列，以及数组 $\textit{nums2}$ 中长度为 $k-x$ 的最大子序列。然后将这两个子序列合并得到长度为 $k$ 的最大子序列。

最后，我们比较所有的长度为 $k$ 的最大子序列，找出最大的序列即可。

时间复杂度 $O(k(m + n + k^2))$，空间复杂度 $O(k)$。其中 $m$ 和 $n$ 分别是数组 $\textit{nums1}$ 和 $\textit{nums2}$ 的长度。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Pick a total of $k$ digits from two arrays, preserving order in each. One monotone stack cannot split the quota across both.
>
> Enumerate taking $x$ digits from $\textit{nums1}$ (in the feasible range), extract the best subsequences of lengths $x$ and $k-x$ with monotone stacks, and merge by lexicographic compare. Keep the best merge. Equal prefixes must look ahead so the merge is not locally greedy.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums1, nums2 与目标长度 k"]) --> A["枚举从 nums1 取 x 位, 从 nums2 取 k-x 位"]
    A --> B["两数组分别用单调栈抽取指定长度最大子序列"]
    B --> C["按字典序比较剩余后缀归并两个子序列"]
    C --> D["与当前全局最优解比较并更新"]
    D --> A
    A -->|"枚举结束"| Z(["返回最大拼接数字"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[321 Create Maximum Number.js](./321%20Create%20Maximum%20Number.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/create-maximum-number/description/
 */

/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @param {number} k
 * @return {number[]}
 */
var maxNumber = function (nums1, nums2, k) {
  const pick = (nums, count) => {
    const stack = [];
    let drop = nums.length - count;
    for (const num of nums) {
      while (drop > 0 && stack.length && stack[stack.length - 1] < num) {
        stack.pop();
        drop--;
      }
      stack.push(num);
    }
    return stack.slice(0, count);
  };
  const greater = (a, i, b, j) => {
    while (i < a.length && j < b.length && a[i] === b[j]) {
      i++;
      j++;
    }
    return j === b.length || (i < a.length && a[i] > b[j]);
  };
  const merge = (a, b) => {
    const merged = [];
    let i = 0, j = 0;
    while (i < a.length || j < b.length) merged.push(greater(a, i, b, j) ? a[i++] : b[j++]);
    return merged;
  };
  let best = new Array(k).fill(0);
  for (let i = Math.max(0, k - nums2.length); i <= Math.min(k, nums1.length); i++) {
    const candidate = merge(pick(nums1, i), pick(nums2, k - i));
    if (greater(candidate, 0, best, 0)) best = candidate;
  }
  return best;
};
```

### Go

> 源码：[321 Create Maximum Number.go](./321%20Create%20Maximum%20Number.go)

```go
// @desc see:https://leetcode.com/problems/create-maximum-number/description/

func maxNumber(nums1 []int, nums2 []int, k int) []int {
	m, n := len(nums1), len(nums2)
	l, r := max(0, k-n), min(k, m)
	f := func(nums []int, k int) []int {
		n := len(nums)
		stk := make([]int, k)
		top := -1
		remain := n - k
		for _, x := range nums {
			for top >= 0 && stk[top] < x && remain > 0 {
				top--
				remain--
			}
			if top+1 < k {
				top++
				stk[top] = x
			} else {
				remain--
			}
		}
		return stk
	}

	var compare func(nums1, nums2 []int, i, j int) bool
	compare = func(nums1, nums2 []int, i, j int) bool {
		if i >= len(nums1) {
			return false
		}
		if j >= len(nums2) {
			return true
		}
		if nums1[i] > nums2[j] {
			return true
		}
		if nums1[i] < nums2[j] {
			return false
		}
		return compare(nums1, nums2, i+1, j+1)
	}

	merge := func(nums1, nums2 []int) []int {
		m, n := len(nums1), len(nums2)
		ans := make([]int, m+n)
		i, j := 0, 0
		for k := range ans {
			if compare(nums1, nums2, i, j) {
				ans[k] = nums1[i]
				i++
			} else {
				ans[k] = nums2[j]
				j++
			}
		}
		return ans
	}

	ans := make([]int, k)
	for x := l; x <= r; x++ {
		arr1 := f(nums1, x)
		arr2 := f(nums2, k-x)
		arr := merge(arr1, arr2)
		if compare(arr, ans, 0, 0) {
			ans = arr
		}
	}
	return ans
}
```

### Rust

> 源码：[321 Create Maximum Number.rs](./321%20Create%20Maximum%20Number.rs)

```rust
// @desc see:https://leetcode.com/problems/create-maximum-number/description/

use std::mem;

impl Solution {
    fn single_max_numbers(nums: &mut [i32], min_length: usize, max_length: usize) -> Box<[Box<[i32]>]> {
        let mut result = Vec::with_capacity(max_length - min_length + 1);

        if max_length == 0 {
            result.push(Box::default());
        } else {
            let n = nums.len();
            let min_remove = n - max_length;
            let max_remove = n - min_length;
            let mut stack_top = 0_usize;
            let mut i = 0_usize;

            loop {
                let removed = i - stack_top;

                if removed.wrapping_sub(result.len()) == min_remove {
                    result.push(nums[..stack_top].iter().chain(&nums[i..]).copied().collect());
                }

                if removed == max_remove {
                    break;
                } else if let Some(&num) = nums.get(i) {
                    let to_remove = min_remove + result.len();
                    let start = i.saturating_sub(to_remove);
                    let insertion_point = start + nums[start..stack_top].partition_point(|&v| v >= num);

                    if insertion_point == n - to_remove {
                        i += 1;
                    } else if insertion_point == stack_top {
                        nums[insertion_point] = num;
                        stack_top = insertion_point + 1;
                        i += 1;
                    } else {
                        stack_top = insertion_point;
                    }
                } else {
                    stack_top -= 1;
                }
            }
        }

        result.into()
    }

    fn merge(nums_1: &[i32], nums_2: &[i32], result: &mut [i32]) {
        let mut i = 0;

        if let Some((&left, mut rest_left)) = nums_1.split_first() {
            if let Some((&right, mut rest_right)) = nums_2.split_first() {
                let mut left = left;
                let mut right = right;

                loop {
                    if (left, rest_left) < (right, rest_right) {
                        result[i] = right;
                        i += 1;

                        if let Some((&next_right, next_rest_right)) = rest_right.split_first() {
                            right = next_right;
                            rest_right = next_rest_right;
                        } else {
                            result[i..].copy_from_slice(&nums_1[nums_1.len() - rest_left.len() - 1..]);

                            break;
                        }
                    } else {
                        result[i] = left;
                        i += 1;

                        if let Some((&next_left, next_rest_left)) = rest_left.split_first() {
                            left = next_left;
                            rest_left = next_rest_left;
                        } else {
                            result[i..].copy_from_slice(&nums_2[nums_2.len() - rest_right.len() - 1..]);

                            break;
                        }
                    }
                }
            } else {
                result.copy_from_slice(nums_1);
            }
        } else {
            result.copy_from_slice(nums_2);
        }
    }

    pub fn max_number(nums1: Vec<i32>, nums2: Vec<i32>, k: i32) -> Vec<i32> {
        let (mut nums1, mut nums2) = if nums2.len() < nums1.len() {
            (nums2, nums1)
        } else {
            (nums1, nums2)
        };

        let k = k as usize;

        let range = if k < nums1.len() {
            (0, k)
        } else if k < nums2.len() {
            (0, nums1.len())
        } else {
            (k - nums2.len(), nums1.len())
        };

        let mut result = vec![0; k];
        let max_nums_1 = Self::single_max_numbers(&mut nums1, range.0, range.1);
        let max_nums_2 = Self::single_max_numbers(&mut nums2, k - range.1, k - range.0);
        let mut merge_buffer = vec![0; k];

        for (max_num_1, max_num_2) in max_nums_1
            .into_vec()
            .into_iter()
            .zip(max_nums_2.into_vec().into_iter().rev())
        {
            Self::merge(&max_num_1, &max_num_2, &mut merge_buffer);

            if merge_buffer > result {
                mem::swap(&mut result, &mut merge_buffer);
            }
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #321](https://leetcode.cn/problems/create-maximum-number/description/) · [LeetCode #321](https://leetcode.com/problems/create-maximum-number/description/)。
