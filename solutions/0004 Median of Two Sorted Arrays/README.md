# [4. 寻找两个正序数组的中位数 (Median of Two Sorted Arrays)](https://leetcode.cn/problems/median-of-two-sorted-arrays/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`二分查找`、`分治`
>
> [力扣中文题面](https://leetcode.cn/problems/median-of-two-sorted-arrays/description/) · [LeetCode 英文题面](https://leetcode.com/problems/median-of-two-sorted-arrays/description/) | 源码：[JavaScript](./4%20Median%20of%20Two%20Sorted%20Arrays.js) · [Go](./4%20Median%20of%20Two%20Sorted%20Arrays.go) · [Rust](./4%20Median%20of%20Two%20Sorted%20Arrays.rs)

## 题目描述

<p>给定两个大小分别为 <code>m</code> 和 <code>n</code> 的正序（从小到大）数组&nbsp;<code>nums1</code> 和&nbsp;<code>nums2</code>。请你找出并返回这两个正序数组的 <strong>中位数</strong> 。</p>

<p>算法的时间复杂度应该为 <code>O(log (m+n))</code> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums1 = [1,3], nums2 = [2]
<strong>输出：</strong>2.00000
<strong>解释：</strong>合并数组 = [1,2,3] ，中位数 2
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums1 = [1,2], nums2 = [3,4]
<strong>输出：</strong>2.50000
<strong>解释：</strong>合并数组 = [1,2,3,4] ，中位数 (2 + 3) / 2 = 2.5
</pre>

<p>&nbsp;</p>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>nums1.length == m</code></li>
	<li><code>nums2.length == n</code></li>
	<li><code>0 &lt;= m &lt;= 1000</code></li>
	<li><code>0 &lt;= n &lt;= 1000</code></li>
	<li><code>1 &lt;= m + n &lt;= 2000</code></li>
	<li><code>-10<sup>6</sup> &lt;= nums1[i], nums2[i] &lt;= 10<sup>6</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：分治

> **思考**
>
> 若将两个有序数组合并后再取中位数，时间复杂度为 $O(m+n)$。在 $m,n \le 10^3$ 的范围内可以接受，但题目要求 $O(\log(m+n))$，因此不能线性扫描。
>
> 注意到中位数只取决于合并后正中间的一两个位置，比它更小的元素只需知道个数，而不必真正列出。两数组均有序，比较各自第 $\left\lfloor k/2 \right\rfloor$ 个数，即可判断其中一侧的前一半不可能是第 $k$ 小，从而一次排除一半候选。
>
> 因此我们在剩余区间上求第 $k$ 小，而不构造合并数组。将中位数统一为第 $\left\lfloor (m+n+1)/2 \right\rfloor$ 与第 $\left\lfloor (m+n+2)/2 \right\rfloor$ 个数的平均，奇数与偶数长度可以共用同一套逻辑。若某一侧不足 $\left\lfloor k/2 \right\rfloor$ 个元素，则将该侧视为 $+\infty$，只会排除另一侧。

题目要求算法的时间复杂度为 $O(\log (m + n))$，因此不能直接遍历两个数组，而是需要使用二分查找的方法。

如果 $m + n$ 是奇数，那么中位数就是第 $\left\lfloor\frac{m + n + 1}{2}\right\rfloor$ 个数；如果 $m + n$ 是偶数，那么中位数就是第 $\left\lfloor\frac{m + n + 1}{2}\right\rfloor$ 和第 $\left\lfloor\frac{m + n + 2}{2}\right\rfloor$ 个数的平均数。实际上，我们可以统一为求第 $\left\lfloor\frac{m + n + 1}{2}\right\rfloor$ 个数和第 $\left\lfloor\frac{m + n + 2}{2}\right\rfloor$ 个数的平均数。

因此，我们可以设计一个函数 $f(i, j, k)$，表示在数组 $\textit{nums1}$ 的区间 $[i, m)$ 和数组 $\textit{nums2}$ 的区间 $[j, n)$ 中，求第 $k$ 小的数。那么中位数就是 $f(0, 0, \left\lfloor\frac{m + n + 1}{2}\right\rfloor)$ 和 $f(0, 0, \left\lfloor\frac{m + n + 2}{2}\right\rfloor)$ 的平均数。

函数 $f(i, j, k)$ 的实现思路如下：

- 如果 $i \geq m$，说明数组 $\textit{nums1}$ 的区间 $[i, m)$ 为空，因此直接返回 $\textit{nums2}[j + k - 1]$；
- 如果 $j \geq n$，说明数组 $\textit{nums2}$ 的区间 $[j, n)$ 为空，因此直接返回 $\textit{nums1}[i + k - 1]$；
- 如果 $k = 1$，说明要找第一个数，因此只需要返回 $\textit{nums1}[i]$ 和 $\textit{nums2}[j]$ 中的最小值；
- 否则，我们分别在两个数组中查找第 $\left\lfloor\frac{k}{2}\right\rfloor$ 个数，设为 $x$ 和 $y$。（注意，如果某个数组不存在第 $\left\lfloor\frac{k}{2}\right\rfloor$ 个数，那么我们将第 $\left\lfloor\frac{k}{2}\right\rfloor$ 个数视为 $+\infty$。）比较 $x$ 和 $y$ 的大小：
    - 如果 $x \leq y$，则说明数组 $\textit{nums1}$ 的第 $\left\lfloor\frac{k}{2}\right\rfloor$ 个数不可能是第 $k$ 小的数，因此我们可以排除数组 $\textit{nums1}$ 的区间 $[i, i + \left\lfloor\frac{k}{2}\right\rfloor)$，递归调用 $f(i + \left\lfloor\frac{k}{2}\right\rfloor, j, k - \left\lfloor\frac{k}{2}\right\rfloor)$。
    - 如果 $x > y$，则说明数组 $\textit{nums2}$ 的第 $\left\lfloor\frac{k}{2}\right\rfloor$ 个数不可能是第 $k$ 小的数，因此我们可以排除数组 $\textit{nums2}$ 的区间 $[j, j + \left\lfloor\frac{k}{2}\right\rfloor)$，递归调用 $f(i, j + \left\lfloor\frac{k}{2}\right\rfloor, k - \left\lfloor\frac{k}{2}\right\rfloor)$。

时间复杂度 $O(\log(m + n))$，空间复杂度 $O(\log(m + n))$。其中 $m$ 和 $n$ 分别是数组 $\textit{nums1}$ 和 $\textit{nums2}$ 的长度。

## Solution Explanation (English)

### Solution 1: Divide and Conquer

> **Thinking**
>
> Merging the two sorted arrays and then reading the median is the direct approach, in $O(m+n)$. $m,n \le 10^3$ would pass, but the problem asks for $O(\log(m+n))$, so a linear scan is out.
>
> The bottleneck: the median only cares about the one or two middle positions after a merge. Smaller values need only be counted, not listed. Both arrays are sorted, so comparing each side’s $\left\lfloor k/2 \right\rfloor$-th element tells us which side’s first half cannot contain the $k$-th smallest, and we can drop that half at once.
>
> So we never build a merged array; we search for the $k$-th remaining element. The median is the average of the $\left\lfloor (m+n+1)/2 \right\rfloor$-th and the $\left\lfloor (m+n+2)/2 \right\rfloor$-th, covering odd and even length with the same code. If one side has fewer than $\left\lfloor k/2 \right\rfloor$ elements, treat it as $+\infty$ and discard from the other side.

The problem requires the time complexity of the algorithm to be $O(\log (m + n))$, so we cannot directly traverse the two arrays, but need to use the binary search method.

If $m + n$ is odd, then the median is the $\left\lfloor\frac{m + n + 1}{2}\right\rfloor$-th number; if $m + n$ is even, then the median is the average of the $\left\lfloor\frac{m + n + 1}{2}\right\rfloor$-th and the $\left\lfloor\frac{m + n + 2}{2}\right\rfloor$-th numbers. In fact, we can unify it as the average of the $\left\lfloor\frac{m + n + 1}{2}\right\rfloor$-th and the $\left\lfloor\frac{m + n + 2}{2}\right\rfloor$-th numbers.

Therefore, we can design a function $f(i, j, k)$, which represents the $k$-th smallest number in the interval $[i, m)$ of array $\textit{nums1}$ and the interval $[j, n)$ of array $\textit{nums2}$. The median is the average of $f(0, 0, \left\lfloor\frac{m + n + 1}{2}\right\rfloor)$ and $f(0, 0, \left\lfloor\frac{m + n + 2}{2}\right\rfloor)$.

The implementation idea of the function $f(i, j, k)$ is as follows:

- If $i \geq m$, it means that the interval $[i, m)$ of array $\textit{nums1}$ is empty, so directly return $\textit{nums2}[j + k - 1]$;
- If $j \geq n$, it means that the interval $[j, n)$ of array $\textit{nums2}$ is empty, so directly return $\textit{nums1}[i + k - 1]$;
- If $k = 1$, it means to find the first number, so just return the minimum of $\textit{nums1}[i]$ and $\textit{nums2}[j]$;
- Otherwise, we find the $\left\lfloor\frac{k}{2}\right\rfloor$-th number in the two arrays, denoted as $x$ and $y$. (Note, if a certain array does not have the $\left\lfloor\frac{k}{2}\right\rfloor$-th number, then we regard the $\left\lfloor\frac{k}{2}\right\rfloor$-th number as $+\infty$.) Compare the size of $x$ and $y$:
    - If $x \leq y$, it means that the $\left\lfloor\frac{k}{2}\right\rfloor$-th number of array $\textit{nums1}$ cannot be the $k$-th smallest number, so we can exclude the interval $[i, i + \left\lfloor\frac{k}{2}\right\rfloor)$ of array $\textit{nums1}$, and recursively call $f(i + \left\lfloor\frac{k}{2}\right\rfloor, j, k - \left\lfloor\frac{k}{2}\right\rfloor)$.
    - If $x > y$, it means that the $\left\lfloor\frac{k}{2}\right\rfloor$-th number of array $\textit{nums2}$ cannot be the $k$-th smallest number, so we can exclude the interval $[j, j + \left\lfloor\frac{k}{2}\right\rfloor)$ of array $\textit{nums2}$, and recursively call $f(i, j + \left\lfloor\frac{k}{2}\right\rfloor, k - \left\lfloor\frac{k}{2}\right\rfloor)$.

The time complexity is $O(\log(m + n))$, and the space complexity is $O(\log(m + n))$, where $m$ and $n$ are the lengths of arrays $\textit{nums1}$ and $\textit{nums2}$ respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入有序数组 nums1, nums2"]) --> A["确保 nums1 较短, 设二分边界 lo, hi"]
    A --> B["取中点切分 i = (lo + hi) / 2, j = half - i"]
    B --> C{"交叉元素均满足左段 ≤ 右段?"}
    C -->|"是"| D(["按总长度奇偶计算并返回中位数"])
    C -->|"nums1 左段偏大"| E["收缩右界 hi = i - 1"]
    C -->|"nums1 左段偏小"| F["收缩左界 lo = i + 1"]
    E --> B
    F --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[4 Median of Two Sorted Arrays.js](./4%20Median%20of%20Two%20Sorted%20Arrays.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/median-of-two-sorted-arrays/description/
 */

/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number}
 */
var findMedianSortedArrays = function (nums1, nums2) {
  if (nums1.length > nums2.length) return findMedianSortedArrays(nums2, nums1);
  const m = nums1.length, n = nums2.length, half = (m + n + 1) >> 1;
  let lo = 0, hi = m;
  while (lo <= hi) {
    const i = (lo + hi) >> 1, j = half - i;
    const aLeft = i > 0 ? nums1[i - 1] : -Infinity;
    const aRight = i < m ? nums1[i] : Infinity;
    const bLeft = j > 0 ? nums2[j - 1] : -Infinity;
    const bRight = j < n ? nums2[j] : Infinity;
    if (aLeft > bRight) hi = i - 1;
    else if (bLeft > aRight) lo = i + 1;
    else {
      const left = Math.max(aLeft, bLeft);
      return (m + n) % 2 ? left : (left + Math.min(aRight, bRight)) / 2;
    }
  }
  return 0;
};
```

### Go

> 源码：[4 Median of Two Sorted Arrays.go](./4%20Median%20of%20Two%20Sorted%20Arrays.go)

```go
// @desc see:https://leetcode.com/problems/median-of-two-sorted-arrays/description/

func findMedianSortedArrays(nums1 []int, nums2 []int) float64 {
	m, n := len(nums1), len(nums2)
	var f func(i, j, k int) int
	f = func(i, j, k int) int {
		if i >= m {
			return nums2[j+k-1]
		}
		if j >= n {
			return nums1[i+k-1]
		}
		if k == 1 {
			return min(nums1[i], nums2[j])
		}
		p := k / 2
		x, y := 1<<30, 1<<30
		if ni := i + p - 1; ni < m {
			x = nums1[ni]
		}
		if nj := j + p - 1; nj < n {
			y = nums2[nj]
		}
		if x < y {
			return f(i+p, j, k-p)
		}
		return f(i, j+p, k-p)
	}
	a, b := f(0, 0, (m+n+1)/2), f(0, 0, (m+n+2)/2)
	return float64(a+b) / 2.0
}
```

### Rust

> 源码：[4 Median of Two Sorted Arrays.rs](./4%20Median%20of%20Two%20Sorted%20Arrays.rs)

```rust
// @desc see:https://leetcode.com/problems/median-of-two-sorted-arrays/description/

impl Solution {
    pub fn find_median_sorted_arrays(nums1: Vec<i32>, nums2: Vec<i32>) -> f64 {
        let (nums1, nums2) = if nums2.len() < nums1.len() {
            (nums2.as_slice(), nums1.as_slice())
        } else {
            (nums1.as_slice(), nums2.as_slice())
        };

        let mut left = 0;
        let mut right = nums1.len();
        let total = nums1.len() + nums2.len();
        let half = total / 2;
        let half_minus_1 = half - 1;

        while left < right {
            let middle = left + (right - left) / 2;

            if nums1[middle] < nums2[half_minus_1 - middle] {
                left = middle + 1;
            } else {
                right = middle;
            }
        }

        let index = left;
        let other = half - index;

        let right_min = f64::from(i32::min(
            nums1.get(index).copied().unwrap_or(i32::MAX),
            nums2.get(other).copied().unwrap_or(i32::MAX),
        ));

        if total % 2 == 0 {
            let left_max = f64::from(i32::max(
                nums1.get(index.wrapping_sub(1)).copied().unwrap_or(i32::MIN),
                nums2.get(other.wrapping_sub(1)).copied().unwrap_or(i32::MIN),
            ));

            f64::midpoint(left_max, right_min)
        } else {
            right_min
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #4](https://leetcode.cn/problems/median-of-two-sorted-arrays/description/) · [LeetCode #4](https://leetcode.com/problems/median-of-two-sorted-arrays/description/)。
