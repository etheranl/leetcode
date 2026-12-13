# [3520. 逆序对计数的最小阈值 (Minimum Threshold for Inversion Pairs Count) 🔒](https://leetcode.cn/problems/minimum-threshold-for-inversion-pairs-count/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树状数组`、`线段树`、`数组`、`二分查找`、`分治`、`归并排序`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-threshold-for-inversion-pairs-count/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-threshold-for-inversion-pairs-count/description/) | 源码：[JavaScript](./3520%20Minimum%20Threshold%20for%20Inversion%20Pairs%20Count.js) · [Go](./3520%20Minimum%20Threshold%20for%20Inversion%20Pairs%20Count.go) · [Rust](./3520%20Minimum%20Threshold%20for%20Inversion%20Pairs%20Count.rs)

## 题目描述

<p>给定一个整数数组&nbsp;<code>nums</code>&nbsp;和一个整数&nbsp;<code>k</code>。</p>

<p><strong>阈值&nbsp;</strong>为&nbsp;<code>x</code>&nbsp;的逆序对是一对下标&nbsp;<code>(i, j)</code>&nbsp;满足：</p>

<ul>
	<li><code>i &lt; j</code></li>
	<li><code>nums[i] &gt; nums[j]</code></li>
	<li>两个数字的差&nbsp;<strong>最多为</strong>&nbsp;<code>x</code>（即&nbsp;<code>nums[i] - nums[j] &lt;= x</code>）。</li>
</ul>

<p>你的任务是确定最小的整数 <code>min_threshold</code>，使得 <strong>至少</strong> 有 <code>k</code> 个逆序对的阈值是&nbsp;<code>min_threshold</code>。</p>

<p>如果没有这样的整数，返回&nbsp;<code>-1</code>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [1,2,3,4,3,2,1], k = 7</span></p>

<p><strong>输出：</strong><span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<p>对于阈值&nbsp;<code>x = 2</code>，逆序对有：</p>

<ol>
	<li><code>(3, 4)</code> 其中&nbsp;<code>nums[3] == 4</code> 和 <code>nums[4] == 3</code>.</li>
	<li><code>(2, 5)</code> 其中 <code>nums[2] == 3</code> 和 <code>nums[5] == 2</code>.</li>
	<li><code>(3, 5)</code> 其中 <code>nums[3] == 4</code> 和 <code>nums[5] == 2</code>.</li>
	<li><code>(4, 5)</code> 其中 <code>nums[4] == 3</code> 和 <code>nums[5] == 2</code>.</li>
	<li><code>(1, 6)</code> 其中 <code>nums[1] == 2</code> 和 <code>nums[6] == 1</code>.</li>
	<li><code>(2, 6)</code> 其中 <code>nums[2] == 3</code> 和 <code>nums[6] == 1</code>.</li>
	<li><code>(4, 6)</code> 其中 <code>nums[4] == 3</code> 和 <code>nums[6] == 1</code>.</li>
	<li><code>(5, 6)</code> 其中 <code>nums[5] == 2</code> 和 <code>nums[6] == 1</code>.</li>
</ol>

<p>如果我们选择小于 2 的任意整数作为阈值，则逆序对的数量少于 <code>k</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [10,9,9,9,1], k = 4</span></p>

<p><span class="example-io"><b>输出：</b>8</span></p>

<p><strong>解释：</strong></p>

<p>对于阈值&nbsp;<code>x = 8</code>，逆序对有：</p>

<ol>
	<li><code>(0, 1)</code> 其中&nbsp;<code>nums[0] == 10</code> 和&nbsp;<code>nums[1] == 9</code>。</li>
	<li><code>(0, 2)</code> 其中 <code>nums[0] == 10</code> 和 <code>nums[2] == 9</code>。</li>
	<li><code>(0, 3)</code> 其中 <code>nums[0] == 10</code> 和 <code>nums[3] == 9</code>。</li>
	<li><code>(1, 4)</code> 其中 <code>nums[1] == 9</code> 和 <code>nums[4] == 1</code>。</li>
	<li><code>(2, 4)</code> 其中 <code>nums[2] == 9</code> 和 <code>nums[4] == 1</code>。</li>
	<li><code>(3, 4)</code> 其中 <code>nums[3] == 9</code> 和 <code>nums[4] == 1</code>。</li>
</ol>

<p>如果我们选择小于 8 的任意整数作为阈值，则逆序对的数量少于 <code>k</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>4</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= k &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 阈值越大，满足 $\textit{nums}[i] > \textit{nums}[j]$ 且差不超过该阈值的对数越多，具有单调性。 $n \le 10^4$，可对阈值二分。
>
> 判定时用树状数组（或归并）统计差值落在 $(0, x]$ 的逆序对数，与 $k$ 比较。最小可行 $x$ 即为答案。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> A larger threshold only adds inversion pairs whose difference is at most that threshold, so the count is monotone. With $n \le 10^4$, binary-search the threshold.
>
> For a candidate $x$, a Fenwick tree (or merge sort) counts pairs with difference in $(0, x]$. The smallest $x$ whose count is at least $k$ is the answer.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums 与对数要求 k"]) --> A["确定阈值二分上下界 [0, max - min + 1]"]
    A --> B["取中点 mid 作为当前阈值"]
    B --> C["用归并或树状数组统计差 ≤ mid 的逆序对"]
    C --> D{"逆序对数 ≥ k?"}
    D -->|"是"| E["收缩右边界 right = mid"]
    D -->|"否"| F["收缩左边界 left = mid + 1"]
    E --> G{"left 小于 right?"}
    F --> G
    G -->|"是"| B
    G -->|"否"| Z(["返回最小可行阈值或 -1"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3520 Minimum Threshold for Inversion Pairs Count.js](./3520%20Minimum%20Threshold%20for%20Inversion%20Pairs%20Count.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-threshold-for-inversion-pairs-count/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var minThreshold = function(nums, k) {
  const maxThreshold = Math.max(...nums) - Math.min(...nums) + 1;

  if (!countInversions(maxThreshold)) return -1;

  let left = 0;
  let right = maxThreshold;
  while (left < right) {
    const mid = Math.floor((left + right) / 2);
    if (countInversions(mid)) {
      right = mid;
    } else {
      left = mid + 1;
    }
  }

  return left;

  function binarySearchLeft(arr, target) {
    let left = 0;
    let right = arr.length;
    while (left < right) {
      const mid = Math.floor((left + right) / 2);
      if (arr[mid] < target) {
        left = mid + 1;
      } else {
        right = mid;
      }
    }
    return left;
  }

  function insertSorted(arr, val) {
    const index = binarySearchLeft(arr, val);
    arr.splice(index, 0, val);
  }

  function countInversions(threshold) {
    let count = 0;
    const sortedList = [];

    for (let i = nums.length - 1; i >= 0; i--) {
      const num = nums[i];
      const leftBound = num - threshold;
      const rightBound = num;
      const leftIndex = binarySearchLeft(sortedList, leftBound);
      const rightIndex = binarySearchLeft(sortedList, rightBound);

      count += rightIndex - leftIndex;
      if (count >= k) return true;

      insertSorted(sortedList, num);
    }

    return false;
  }
};
```

### Go

> 源码：[3520 Minimum Threshold for Inversion Pairs Count.go](./3520%20Minimum%20Threshold%20for%20Inversion%20Pairs%20Count.go)

```go
// @desc see:https://leetcode.com/problems/minimum-threshold-for-inversion-pairs-count/description/

func minThreshold(nums []int, k int) int {
	minVal, maxVal := nums[0], nums[0]
	for _, x := range nums[1:] {
		if x < minVal {
			minVal = x
		}
		if x > maxVal {
			maxVal = x
		}
	}
	maxThreshold := maxVal - minVal + 1

	binarySearchLeft := func(arr []int, target int) int {
		l, r := 0, len(arr)
		for l < r {
			mid := (l + r) >> 1
			if arr[mid] < target {
				l = mid + 1
			} else {
				r = mid
			}
		}
		return l
	}

	countInversions := func(threshold int) bool {
		count := 0
		sortedList := make([]int, 0, len(nums))
		for i := len(nums) - 1; i >= 0; i-- {
			num := nums[i]
			leftIndex := binarySearchLeft(sortedList, num-threshold)
			rightIndex := binarySearchLeft(sortedList, num)
			count += rightIndex - leftIndex
			if count >= k {
				return true
			}
			sortedList = append(sortedList, 0)
			copy(sortedList[rightIndex+1:], sortedList[rightIndex:])
			sortedList[rightIndex] = num
		}
		return false
	}

	if !countInversions(maxThreshold) {
		return -1
	}

	left, right := 0, maxThreshold
	for left < right {
		mid := (left + right) >> 1
		if countInversions(mid) {
			right = mid
		} else {
			left = mid + 1
		}
	}
	return left
}
```

### Rust

> 源码：[3520 Minimum Threshold for Inversion Pairs Count.rs](./3520%20Minimum%20Threshold%20for%20Inversion%20Pairs%20Count.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-threshold-for-inversion-pairs-count/description/

impl Solution {
    pub fn min_threshold(nums: Vec<i32>, k: i32) -> i32 {
        let mut uniq = nums.clone();
        uniq.sort_unstable();
        uniq.dedup();
        let m = uniq.len();
        let k = k as i64;

        let count_inversions = |threshold: i64| -> bool {
            let mut bit = vec![0i64; m + 1];
            let mut count = 0i64;
            for &num in nums.iter().rev() {
                let left_bound = (num as i64) - threshold;
                let lo = uniq.partition_point(|&x| (x as i64) < left_bound);
                let hi = uniq.partition_point(|&x| x < num);

                let mut s_hi = 0i64;
                let mut idx = hi;
                while idx > 0 {
                    s_hi += bit[idx];
                    idx -= idx & (!idx + 1);
                }
                let mut s_lo = 0i64;
                let mut idx = lo;
                while idx > 0 {
                    s_lo += bit[idx];
                    idx -= idx & (!idx + 1);
                }
                count += s_hi - s_lo;
                if count >= k {
                    return true;
                }

                let pos = uniq.binary_search(&num).unwrap() + 1;
                let mut idx = pos;
                while idx <= m {
                    bit[idx] += 1;
                    idx += idx & (!idx + 1);
                }
            }
            false
        };

        let min_v = uniq[0] as i64;
        let max_v = uniq[m - 1] as i64;
        let max_threshold = max_v - min_v + 1;
        if !count_inversions(max_threshold) {
            return -1;
        }

        let mut left = 0i64;
        let mut right = max_threshold;
        while left < right {
            let mid = left + (right - left) / 2;
            if count_inversions(mid) {
                right = mid;
            } else {
                left = mid + 1;
            }
        }

        left as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- 题目来源：[力扣中文 #3520](https://leetcode.cn/problems/minimum-threshold-for-inversion-pairs-count/description/) · [LeetCode #3520](https://leetcode.com/problems/minimum-threshold-for-inversion-pairs-count/description/)。
