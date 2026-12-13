# [493. 翻转对 (Reverse Pairs)](https://leetcode.cn/problems/reverse-pairs/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`树状数组`、`线段树`、`数组`、`二分查找`、`分治`、`有序集合`、`树堆`、`归并排序`
>
> [力扣中文题面](https://leetcode.cn/problems/reverse-pairs/description/) · [LeetCode 英文题面](https://leetcode.com/problems/reverse-pairs/description/) | 源码：[JavaScript](./493%20Reverse%20Pairs.js) · [Go](./493%20Reverse%20Pairs.go) · [Rust](./493%20Reverse%20Pairs.rs)

## 题目描述

<p>给定一个数组&nbsp;<code>nums</code>&nbsp;，如果&nbsp;<code>i &lt; j</code>&nbsp;且&nbsp;<code>nums[i] &gt; 2*nums[j]</code>&nbsp;我们就将&nbsp;<code>(i, j)</code>&nbsp;称作一个<strong><em>重要翻转对</em></strong>。</p>

<p>你需要返回给定数组中的重要翻转对的数量。</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入</strong>: [1,3,2,3,1]
<strong>输出</strong>: 2
</pre>

<p><strong>示例 2:</strong></p>

<pre>
<strong>输入</strong>: [2,4,3,5,1]
<strong>输出</strong>: 3
</pre>

<p><strong>注意:</strong></p>

<ol>
	<li>给定数组的长度不会超过<code>50000</code>。</li>
	<li>输入数组中的所有数字都在32位整数的表示范围内。</li>
</ol>

## 解题思路（中文）

### 方法一：归并排序

> **思考**
>
> 重要翻转对满足 $i<j$ 且 $\textit{nums}[i]>2\,\textit{nums}[j]$。双重循环是 $O(n^2)$。归并时左右两半已有序，可以在合并前数跨半对。
>
> 先递归左右，再对右半每个 $\textit{nums}[j]$ 推进左指针直到 $\textit{nums}[i]>2\,\textit{nums}[j]$，剩下的左半都构成翻转对。然后再按值归并。
>
> 计数与归并分开：计数用 $2\,\textit{nums}[j]$ 比较，归并用原值，两者条件不同。

归并排序的过程中，如果左边的数大于右边的数，则右边的数与左边的数之后的数都构成逆序对。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 为数组长度。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> A reverse pair is $i<j$ and $\textit{nums}[i]>2\,\textit{nums}[j]$. A double loop is $O(n^2)$. During mergesort both halves are sorted, so cross pairs can be counted before merging.
>
> Recurse on both halves, then for each right value advance a left pointer until $\textit{nums}[i]>2\,\textit{nums}[j]$; the leftover left side all form pairs. Merge by raw value afterwards.
>
> Counting and merging stay separate: the count compares against $2\,\textit{nums}[j]$, the merge compares the original values.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["分治递归左右区间 [lo, mid) 与 [mid, hi)"]
    A --> B{"区间长度 ≤ 1?"}
    B -->|"是"| Z(["返回 0"])
    B -->|"否"| C["双指针遍历左半 i 与右半 j 统计 nums[i] 大于 2*nums[j]"]
    C --> D["累加跨半翻转对数量至 count"]
    D --> E["使用临时缓冲 buffer 按升序归并左右两半"]
    E --> F(["返回累计翻转对 count"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[493 Reverse Pairs.js](./493%20Reverse%20Pairs.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/reverse-pairs/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var reversePairs = function (nums) {
  const buffer = new Array(nums.length);
  const sort = (lo, hi) => {
    if (hi - lo <= 1) return 0;
    const mid = (lo + hi) >> 1;
    let count = sort(lo, mid) + sort(mid, hi);
    for (let i = lo, j = mid; i < mid; i++) {
      while (j < hi && nums[i] > 2 * nums[j]) j++;
      count += j - mid;
    }
    let i = lo, j = mid, k = lo;
    while (i < mid && j < hi) buffer[k++] = nums[i] <= nums[j] ? nums[i++] : nums[j++];
    while (i < mid) buffer[k++] = nums[i++];
    while (j < hi) buffer[k++] = nums[j++];
    for (let t = lo; t < hi; t++) nums[t] = buffer[t];
    return count;
  };
  return sort(0, nums.length);
};
```

### Go

> 源码：[493 Reverse Pairs.go](./493%20Reverse%20Pairs.go)

```go
// @desc see:https://leetcode.com/problems/reverse-pairs/description/

func reversePairs(nums []int) int {
	n := len(nums)
	t := make([]int, n)
	var mergeSort func(l, r int) int
	mergeSort = func(l, r int) int {
		if l >= r {
			return 0
		}
		mid := (l + r) >> 1
		ans := mergeSort(l, mid) + mergeSort(mid+1, r)
		i, j, k := l, mid+1, 0
		for i <= mid && j <= r {
			if nums[i] <= nums[j]*2 {
				i++
			} else {
				ans += mid - i + 1
				j++
			}
		}
		i, j = l, mid+1
		for i <= mid && j <= r {
			if nums[i] <= nums[j] {
				t[k] = nums[i]
				k, i = k+1, i+1
			} else {
				t[k] = nums[j]
				k, j = k+1, j+1
			}
		}
		for ; i <= mid; i, k = i+1, k+1 {
			t[k] = nums[i]
		}
		for ; j <= r; j, k = j+1, k+1 {
			t[k] = nums[j]
		}
		for i = l; i <= r; i++ {
			nums[i] = t[i-l]
		}
		return ans
	}
	return mergeSort(0, n-1)
}
```

### Rust

> 源码：[493 Reverse Pairs.rs](./493%20Reverse%20Pairs.rs)

```rust
// @desc see:https://leetcode.com/problems/reverse-pairs/description/

impl Solution {
    fn merge_sort_to_self(nums: &mut [i32], buffer: &mut [i32], result: &mut i32) {
        if nums.len() > 1 {
            let half = nums.len() / 2;
            let (left, right) = nums.split_at_mut(half);
            let (left_buffer, right_buffer) = buffer.split_at_mut(half);

            Self::merge_sort_to_buffer(left, left_buffer, result);
            Self::merge_sort_to_buffer(right, right_buffer, result);
            Self::count_reverse_pairs(left_buffer, right_buffer, result);
            Self::merge_to_buffer(left_buffer, right_buffer, nums);
        }
    }

    fn merge_sort_to_buffer(nums: &mut [i32], buffer: &mut [i32], result: &mut i32) {
        if nums.len() > 1 {
            let half = nums.len() / 2;
            let (left, right) = nums.split_at_mut(half);
            let (left_buffer, right_buffer) = buffer.split_at_mut(half);

            Self::merge_sort_to_self(left, left_buffer, result);
            Self::merge_sort_to_self(right, right_buffer, result);
            Self::count_reverse_pairs(left, right, result);
            Self::merge_to_buffer(left, right, buffer);
        } else {
            buffer.copy_from_slice(nums);
        }
    }

    fn count_reverse_pairs(left: &[i32], right: &[i32], result: &mut i32) {
        let mut i = 0;
        let mut j = 0;
        let mut left_num = i64::from(left[i]);
        let mut right_num = i64::from(right[j]) * 2;

        loop {
            if right_num < left_num {
                j += 1;

                if let Some(&next_right_num) = right.get(j) {
                    right_num = i64::from(next_right_num) * 2;
                } else {
                    *result += (j * (left.len() - i)) as i32;

                    break;
                }
            } else {
                *result += j as i32;
                i += 1;

                if let Some(&next_left_num) = left.get(i) {
                    left_num = i64::from(next_left_num);
                } else {
                    break;
                }
            }
        }
    }

    fn merge_to_buffer(left: &[i32], right: &[i32], buffer: &mut [i32]) {
        let mut left_iter = left.iter().copied();
        let mut right_iter = right.iter().copied();
        let mut buffer_iter = buffer.iter_mut();
        let mut left_num = left_iter.next().unwrap();
        let mut right_num = right_iter.next().unwrap();

        let rest = loop {
            if right_num < left_num {
                *buffer_iter.next().unwrap() = right_num;

                if let Some(next_right_num) = right_iter.next() {
                    right_num = next_right_num;
                } else {
                    break (left_num, left_iter);
                }
            } else {
                *buffer_iter.next().unwrap() = left_num;

                if let Some(next_left_num) = left_iter.next() {
                    left_num = next_left_num;
                } else {
                    break (right_num, right_iter);
                }
            }
        };

        *buffer_iter.next().unwrap() = rest.0;

        for (target, num) in buffer_iter.zip(rest.1) {
            *target = num;
        }
    }

    pub fn reverse_pairs(nums: Vec<i32>) -> i32 {
        let mut result = 0;
        let mut nums = nums;
        let mut buffer = vec![0; nums.len()];

        Self::merge_sort_to_self(&mut nums, &mut buffer, &mut result);

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #493](https://leetcode.cn/problems/reverse-pairs/description/) · [LeetCode #493](https://leetcode.com/problems/reverse-pairs/description/)。
