# [1060. 有序数组中的缺失元素 (Missing Element in Sorted Array) 🔒](https://leetcode.cn/problems/missing-element-in-sorted-array/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`二分查找`
>
> [力扣中文题面](https://leetcode.cn/problems/missing-element-in-sorted-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/missing-element-in-sorted-array/description/) | 源码：[JavaScript](./1060%20Missing%20Element%20in%20Sorted%20Array.js) · [Go](./1060%20Missing%20Element%20in%20Sorted%20Array.go) · [Rust](./1060%20Missing%20Element%20in%20Sorted%20Array.rs)

## 题目描述

<p>现有一个按 <strong>升序</strong> 排列的整数数组 <code>nums</code> ，其中每个数字都 <strong>互不相同</strong> 。</p>

<p>给你一个整数 <code>k</code> ，请你找出并返回从数组最左边开始的第 <code>k</code> 个缺失数字。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [4,7,9,10], k = 1
<strong>输出：</strong>5
<strong>解释：</strong>第一个缺失数字为 5 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [4,7,9,10], k = 3
<strong>输出：</strong>8
<strong>解释：</strong>缺失数字有 [5,6,8,...]，因此第三个缺失数字为 8 。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,2,4], k = 3
<strong>输出：</strong>6
<strong>解释：</strong>缺失数字有 [3,5,6,7,...]，因此第三个缺失数字为 6 。
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= nums.length <= 5 * 10<sup>4</sup></code></li>
	<li><code>1 <= nums[i] <= 10<sup>7</sup></code></li>
	<li><code>nums</code> 按 <strong>升序</strong> 排列，其中所有元素 <strong>互不相同</strong> 。</li>
	<li><code>1 <= k <= 10<sup>8</sup></code></li>
</ul>

<p> </p>

<p><strong>进阶：</strong>你可以设计一个对数时间复杂度（即，<code>O(log(n))</code>）的解决方案吗？</p>

## 解题思路（中文）

### 方法一：二分查找

> **思考**
>
> 有序且互异，下标 $i$ 之前缺失的个数是 $\textit{nums}[i]-\textit{nums}[0]-i$。线性扫到第 $k$ 个缺失即可，但进阶要求对数时间。
>
> $\textit{missing}(i)$ 随 $i$ 递增。若 $k$ 大于末尾缺失数，答案在数组右侧；否则二分最小的满足 $\textit{missing}(i)\ge k$ 的 $i$，再从 $\textit{nums}[i-1]$ 补上剩余缺口。
>
> 二分边界为 $[0,n-1]$。

我们设计一个函数 $\textit{missing}(i)$，表示 $\textit{nums}[i]$ 与 $\textit{nums}[0]$ 之间缺失的元素个数。那么 $\textit{missing}(i)$ 就等于 $\textit{nums}[i] - \textit{nums}[0] - i$。我们可以通过二分查找找到最小的 $i$，使得 $\textit{missing}(i) \geq k$，那么 $\textit{nums}[i - 1] + k - \textit{missing}(i - 1)$ 就是第 $k$ 个缺失的元素。

时间复杂度 $O(\log n)$，空间复杂度 $O(1)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> The array is sorted and distinct, so the number of missing values before index $i$ is $\textit{nums}[i]-\textit{nums}[0]-i$. A linear walk finds the $k$-th missing, but the follow-up asks for logarithmic time.
>
> $\textit{missing}(i)$ is increasing. If $k$ exceeds the missing count at the end, the answer lies past the array; otherwise we bisect the least $i$ with $\textit{missing}(i)\ge k$ and add the leftover gap to $\textit{nums}[i-1]$.
>
> The search range is $[0,n-1]$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入有序 nums 与 k"]) --> A["定义 missing(i) = nums[i] - nums[0] - i"]
    A --> B{"k 大于 missing(n - 1)?"}
    B -->|"是"| C(["返回 nums[n - 1] + k - missing(n - 1)"])
    B -->|"否"| D["二分 [0, n - 1] 找最小 i 使 missing(i) ≥ k"]
    D --> E["从 nums[i - 1] 补足剩余缺失个数"]
    E --> Z(["返回 nums[i - 1] + k - missing(i - 1)"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1060 Missing Element in Sorted Array.js](./1060%20Missing%20Element%20in%20Sorted%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/missing-element-in-sorted-array/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var missingElement = function(nums, k) {
  const n = nums.length;

  if (k > getMissingCount(n - 1)) {
    return nums[n - 1] + k - getMissingCount(n - 1);
  }

  let left = 0;
  let right = n - 1;

  while (left < right) {
    const mid = Math.floor((left + right) / 2);

    if (getMissingCount(mid) < k) {
      left = mid + 1;
    } else {
      right = mid;
    }
  }

  return nums[left - 1] + k - getMissingCount(left - 1);

  function getMissingCount(index) {
    return nums[index] - nums[0] - index;
  }
};
```

### Go

> 源码：[1060 Missing Element in Sorted Array.go](./1060%20Missing%20Element%20in%20Sorted%20Array.go)

```go
// @desc see:https://leetcode.com/problems/missing-element-in-sorted-array/description/

func missingElement(nums []int, k int) int {
	missing := func(i int) int {
		return nums[i] - nums[0] - i
	}
	n := len(nums)
	if k > missing(n-1) {
		return nums[n-1] + k - missing(n-1)
	}
	l, r := 0, n-1
	for l < r {
		mid := (l + r) >> 1
		if missing(mid) >= k {
			r = mid
		} else {
			l = mid + 1
		}
	}
	return nums[l-1] + k - missing(l-1)
}
```

### Rust

> 源码：[1060 Missing Element in Sorted Array.rs](./1060%20Missing%20Element%20in%20Sorted%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/missing-element-in-sorted-array/description/

impl Solution {
    pub fn missing_element(nums: Vec<i32>, k: i32) -> i32 {
        let mut l = 0;
        let mut h = nums.len();
        while l < h {
            let m = l + (h - l) / 2;
            if nums[m] - nums[0] < k + m as i32 {
                l = m + 1;
            } else {
                h = m;
            }
        }
        nums[0] + l as i32 + k - 1
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #1060](https://leetcode.cn/problems/missing-element-in-sorted-array/description/) · [LeetCode #1060](https://leetcode.com/problems/missing-element-in-sorted-array/description/)。
