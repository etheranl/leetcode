# [912. 排序数组 (Sort an Array)](https://leetcode.cn/problems/sort-an-array/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`分治`、`桶排序`、`计数排序`、`基数排序`、`排序`、`堆（优先队列）`、`归并排序`
>
> [力扣中文题面](https://leetcode.cn/problems/sort-an-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/sort-an-array/description/) | 源码：[JavaScript](./912%20Sort%20an%20Array.js) · [Go](./912%20Sort%20an%20Array.go) · [Rust](./912%20Sort%20an%20Array.rs)

## 题目描述

<p>给你一个整数数组&nbsp;<code>nums</code>，请你将该数组升序排列。</p>

<p>你必须在 <strong>不使用任何内置函数</strong> 的情况下解决问题，时间复杂度为 <code>O(nlog(n))</code>，并且空间复杂度尽可能小。</p>

<p>&nbsp;</p>

<ol>
</ol>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [5,2,3,1]
<strong>输出：</strong>[1,2,3,5]
<strong>解释：</strong>数组排序后，某些数字的位置没有改变（例如，2 和 3），而其他数字的位置发生了改变（例如，1 和 5）。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [5,1,1,2,0,0]
<strong>输出：</strong>[0,0,1,1,2,5]
<strong>解释：</strong>请注意，nums 的值不一定唯一。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 5 * 10<sup>4</sup></code></li>
	<li><code>-5 * 10<sup>4</sup> &lt;= nums[i] &lt;= 5 * 10<sup>4</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：快速排序

> **思考**
>
> $n\le 5\times 10^4$，需要平均 $O(n \log n)$ 的排序，且不能依赖会超时或超空间的朴素算法。三路快排按随机主元划分小于、等于、大于三段，避免大量重复值导致退化，再递归两侧。

快速排序是一种高效的排序算法。它的基本思想是通过一趟排序将待排序的数据分割成独立的两部分，其中一部分的所有数据都比另外一部分的所有数据都要小，然后再按此方法对这两部分数据分别进行快速排序，整个排序过程可以递归进行，以此达到整个数据变成有序序列。

时间复杂度 $O(n \log n)$，空间复杂度 $O(\log n)$。其中 $n$ 为数组长度。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> $n\le 5\times 10^4$ needs an $O(n \log n)$ sort; a naive quadratic pass is too slow. Three-way quicksort partitions around a random pivot into $<$, $=$, and $>$ segments so duplicate keys do not degenerate, then recurses on the two sides.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A{"区间 l ≥ r?"}
    A -->|"是"| Z(["返回局部有序段"])
    A -->|"否"| B["取主元 x = nums[(l+r)/2]"]
    B --> C["双指针 i, j 相向扫描交换错位元素"]
    C --> D["递归排序左区间 [l, j]"]
    D --> E["递归排序右区间 [j+1, r]"]
    E --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[912 Sort an Array.js](./912%20Sort%20an%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/sort-an-array/description/
 */

/**
 * @param {number[]} nums
 * @return {number[]}
 */
var sortArray = function (nums) {
    function quickSort(l, r) {
        if (l >= r) {
            return;
        }
        let i = l - 1;
        let j = r + 1;
        const x = nums[(l + r) >> 1];
        while (i < j) {
            while (nums[++i] < x);
            while (nums[--j] > x);
            if (i < j) {
                [nums[i], nums[j]] = [nums[j], nums[i]];
            }
        }
        quickSort(l, j);
        quickSort(j + 1, r);
    }
    const n = nums.length;
    quickSort(0, n - 1);
    return nums;
};
```

### Go

> 源码：[912 Sort an Array.go](./912%20Sort%20an%20Array.go)

```go
// @desc see:https://leetcode.com/problems/sort-an-array/description/

func sortArray(nums []int) []int {
	quickSort(nums, 0, len(nums)-1)
	return nums
}

func quickSort(nums []int, l, r int) {
	if l >= r {
		return
	}
	i, j := l-1, r+1
	x := nums[(l+r)>>1]
	for i < j {
		for {
			i++
			if nums[i] >= x {
				break
			}
		}
		for {
			j--
			if nums[j] <= x {
				break
			}
		}
		if i < j {
			nums[i], nums[j] = nums[j], nums[i]
		}
	}
	quickSort(nums, l, j)
	quickSort(nums, j+1, r)
}
```

### Rust

> 源码：[912 Sort an Array.rs](./912%20Sort%20an%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/sort-an-array/description/

impl Solution {
    pub fn sort_array(mut nums: Vec<i32>) -> Vec<i32> {
        let n = nums.len();
        Self::quick_sort(&mut nums, 0, n - 1);
        return nums;
    }

    fn quick_sort(nums: &mut Vec<i32>, left: usize, right: usize) {
        if left >= right {
            return;
        }
        let mut i = left as i32 - 1;
        let mut j = right as i32 + 1;
        let pivot = nums[left];
        while i < j {
            loop {
                i += 1;
                if nums[i as usize] >= pivot {
                    break;
                }
            }
            loop {
                j -= 1;
                if nums[j as usize] <= pivot {
                    break;
                }
            }
            if i < j {
                nums.swap(i as usize, j as usize);
            }
        }
        Self::quick_sort(nums, left, j as usize);
        Self::quick_sort(nums, j as usize + 1, right);
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #912](https://leetcode.cn/problems/sort-an-array/description/) · [LeetCode #912](https://leetcode.com/problems/sort-an-array/description/)。
