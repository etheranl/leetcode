# [1818. 绝对差值和 (Minimum Absolute Sum Difference)](https://leetcode.cn/problems/minimum-absolute-sum-difference/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`二分查找`、`有序集合`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-absolute-sum-difference/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-absolute-sum-difference/description/) | 源码：[JavaScript](./1818%20Minimum%20Absolute%20Sum%20Difference.js) · [Go](./1818%20Minimum%20Absolute%20Sum%20Difference.go) · [Rust](./1818%20Minimum%20Absolute%20Sum%20Difference.rs)

## 题目描述

<p>给你两个正整数数组 <code>nums1</code> 和 <code>nums2</code> ，数组的长度都是 <code>n</code> 。</p>

<p>数组 <code>nums1</code> 和 <code>nums2</code> 的 <strong>绝对差值和</strong> 定义为所有 <code>|nums1[i] - nums2[i]|</code>（<code>0 <= i < n</code>）的 <strong>总和</strong>（<strong>下标从 0 开始</strong>）。</p>

<p>你可以选用 <code>nums1</code> 中的 <strong>任意一个</strong> 元素来替换 <code>nums1</code> 中的 <strong>至多</strong> 一个元素，以 <strong>最小化</strong> 绝对差值和。</p>

<p>在替换数组 <code>nums1</code> 中最多一个元素 <strong>之后</strong> ，返回最小绝对差值和。因为答案可能很大，所以需要对 <code>10<sup>9</sup> + 7</code> <strong>取余 </strong>后返回。</p>

<p><code>|x|</code> 定义为：</p>

<ul>
	<li>如果 <code>x >= 0</code> ，值为 <code>x</code> ，或者</li>
	<li>如果 <code>x <= 0</code> ，值为 <code>-x</code></li>
</ul>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums1 = [1,7,5], nums2 = [2,3,5]
<strong>输出：</strong>3
<strong>解释：</strong>有两种可能的最优方案：
- 将第二个元素替换为第一个元素：[1,<strong>7</strong>,5] => [1,<strong>1</strong>,5] ，或者
- 将第二个元素替换为第三个元素：[1,<strong>7</strong>,5] => [1,<strong>5</strong>,5]
两种方案的绝对差值和都是 <code>|1-2| + (|1-3| 或者 |5-3|) + |5-5| = </code>3
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums1 = [2,4,6,8,10], nums2 = [2,4,6,8,10]
<strong>输出：</strong>0
<strong>解释：</strong>nums1 和 nums2 相等，所以不用替换元素。绝对差值和为 0
</pre>

<p><strong>示例 3</strong><strong>：</strong></p>

<pre>
<strong>输入：</strong>nums1 = [1,10,4,4,2,7], nums2 = [9,3,5,1,7,4]
<strong>输出：</strong>20
<strong>解释：</strong>将第一个元素替换为第二个元素：[<strong>1</strong>,10,4,4,2,7] => [<strong>10</strong>,10,4,4,2,7]
绝对差值和为 <code>|10-9| + |10-3| + |4-5| + |4-1| + |2-7| + |7-4| = 20</code>
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == nums1.length</code></li>
	<li><code>n == nums2.length</code></li>
	<li><code>1 <= n <= 10<sup>5</sup></code></li>
	<li><code>1 <= nums1[i], nums2[i] <= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：排序 + 二分查找

> **思考**
>
> 至多替换 $\textit{nums1}$ 中一个位置，使 $\sum|\textit{nums1}[i]-\textit{nums2}[i]|$ 最小。若对每个位置枚举所有可替换值，时间为 $O(n^2)$。 $n\le 10^5$，无法通过。
>
> 先算出不替换时的总和 $s$。替换 $i$ 的收益是 $|\textit{nums1}[i]-\textit{nums2}[i]|$ 与「 $\textit{nums1}$ 中最接近 $\textit{nums2}[i]$ 的值」之差的差。把 $\textit{nums1}$ 排序后对每个 $\textit{nums2}[i]$ 二分相邻候选，记录最大收益 $mx$，答案为 $s-mx$。

根据题意，我们可以先计算出在不进行替换的情况下， $\textit{nums1}$ 和 $\textit{nums2}$ 的绝对差值和，记为 $s$。

接下来，我们枚举 $\textit{nums1}$ 中的每个元素 $\textit{nums1}[i]$，将其替换为与 $\textit{nums2}[i]$ 最接近的元素，并且这个最接近的元素在 $\textit{nums1}$ 中。因此，我们可以在枚举之前，先复制一份 $\textit{nums1}$，得到数组 $\textit{nums}$，并将 $\textit{nums}$ 排序。接下来，就在 $\textit{nums}$ 中二分查找与 $\textit{nums2}[i]$ 最接近的元素，记为 $\textit{nums}[j]$，并计算 $|\textit{nums1}[i] - \textit{nums2}[i]| - |\textit{nums}[j] - \textit{nums2}[i]|$，更新差值 $mx$ 的最大值。

最后，我们将 $s$ 减去 $mx$，即为答案。注意取模操作。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{nums1}$ 的长度。

## Solution Explanation (English)

### Solution 1: Sorting + Binary Search

> **Thinking**
>
> We may replace at most one entry of $\textit{nums1}$ to minimize $\sum|\textit{nums1}[i]-\textit{nums2}[i]|$. Trying every replacement value at every index is $O(n^2)$. With $n\le 10^5$ this will not pass.
>
> Compute the unreplaced sum $s$. The gain of replacing index $i$ is the drop from $|\textit{nums1}[i]-\textit{nums2}[i]|$ to the distance between $\textit{nums2}[i]$ and the closest value that already occurs in $\textit{nums1}$. Sort a copy of $\textit{nums1}$, binary-search the two neighbors of each $\textit{nums2}[i]$, keep the best gain $mx$, and return $s-mx$.

According to the problem, we can first calculate the absolute difference sum of $\textit{nums1}$ and $\textit{nums2}$ without any replacements, denoted as $s$.

Next, we enumerate each element $\textit{nums1}[i]$ in $\textit{nums1}$, replacing it with the element closest to $\textit{nums2}[i]$ that also exists in $\textit{nums1}$. Therefore, before the enumeration, we can make a copy of $\textit{nums1}$, resulting in the array $\textit{nums}$, and sort $\textit{nums}$. Then, we perform a binary search in $\textit{nums}$ for the element closest to $\textit{nums2}[i]$, denoted as $\textit{nums}[j]$, and calculate $|\textit{nums1}[i] - \textit{nums2}[i]| - |\textit{nums}[j] - \textit{nums2}[i]|$, updating the maximum value of the difference $mx$.

Finally, we subtract $mx$ from $s$, which is the answer. Note the modulus operation.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums1}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums1 与 nums2"]) --> A["复制 nums1 并升序排序为 sorted"]
    A --> B["计算不替换时的绝对差总和 s，初始化最大收益 mx = 0"]
    B --> C["遍历下标 i，在 sorted 中二分查找最接近 nums2[i] 的值"]
    C --> D["用相邻候选计算替换后新差值 d2，计算收益 d1 - d2"]
    D --> E["更新最大缩减收益 mx = max(mx, d1 - d2)"]
    E --> Z(["返回 (s - mx + mod) % mod"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1818 Minimum Absolute Sum Difference.js](./1818%20Minimum%20Absolute%20Sum%20Difference.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-absolute-sum-difference/description/
 */

/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number}
 */
var minAbsoluteSumDiff = function (nums1, nums2) {
    const mod = 10 ** 9 + 7;
    const nums = [...nums1];
    nums.sort((a, b) => a - b);
    const n = nums.length;
    let s = 0;
    for (let i = 0; i < n; ++i) {
        s = (s + Math.abs(nums1[i] - nums2[i])) % mod;
    }
    let mx = 0;
    for (let i = 0; i < n; ++i) {
        const d1 = Math.abs(nums1[i] - nums2[i]);
        let d2 = 1 << 30;
        let j = search(nums, nums2[i]);
        if (j < n) {
            d2 = Math.min(d2, Math.abs(nums[j] - nums2[i]));
        }
        if (j) {
            d2 = Math.min(d2, Math.abs(nums[j - 1] - nums2[i]));
        }
        mx = Math.max(mx, d1 - d2);
    }
    return (s - mx + mod) % mod;
};

function search(nums, x) {
    let left = 0;
    let right = nums.length;
    while (left < right) {
        const mid = (left + right) >> 1;
        if (nums[mid] >= x) {
            right = mid;
        } else {
            left = mid + 1;
        }
    }
    return left;
}
```

### Go

> 源码：[1818 Minimum Absolute Sum Difference.go](./1818%20Minimum%20Absolute%20Sum%20Difference.go)

```go
// @desc see:https://leetcode.com/problems/minimum-absolute-sum-difference/description/

func minAbsoluteSumDiff(nums1 []int, nums2 []int) int {
	n := len(nums1)
	nums := make([]int, n)
	copy(nums, nums1)
	sort.Ints(nums)
	s, mx := 0, 0
	const mod int = 1e9 + 7
	for i, a := range nums1 {
		b := nums2[i]
		s = (s + abs(a-b)) % mod
	}
	for i, a := range nums1 {
		b := nums2[i]
		d1, d2 := abs(a-b), 1<<30
		j := sort.SearchInts(nums, b)
		if j < n {
			d2 = min(d2, abs(nums[j]-b))
		}
		if j > 0 {
			d2 = min(d2, abs(nums[j-1]-b))
		}
		mx = max(mx, d1-d2)
	}
	return (s - mx + mod) % mod
}

func abs(x int) int {
	if x < 0 {
		return -x
	}
	return x
}
```

### Rust

> 源码：[1818 Minimum Absolute Sum Difference.rs](./1818%20Minimum%20Absolute%20Sum%20Difference.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-absolute-sum-difference/description/

impl Solution {
    pub fn min_absolute_sum_diff(nums1: Vec<i32>, nums2: Vec<i32>) -> i32 {
        let nums_1_sorted = {
            let mut nums_1_sorted = nums1.clone().into_boxed_slice();

            nums_1_sorted.sort_unstable();

            nums_1_sorted
        };

        let mut original_sum = 0;
        let mut max_diff = 0;

        for (&num_1, &num_2) in nums1.iter().zip(&nums2) {
            let original_diff = (num_1 - num_2).abs();

            original_sum += i64::from(original_diff);

            let i = nums_1_sorted.partition_point(|&x| x < num_2);

            if let Some(left) = nums_1_sorted.get(i.wrapping_sub(1)) {
                max_diff = max_diff.max(original_diff - (num_2 - left));
            }

            if let Some(right) = nums_1_sorted.get(i) {
                max_diff = max_diff.max(original_diff - (right - num_2));
            }
        }

        ((original_sum - i64::from(max_diff)) % 1_000_000_007) as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1818](https://leetcode.cn/problems/minimum-absolute-sum-difference/description/) · [LeetCode #1818](https://leetcode.com/problems/minimum-absolute-sum-difference/description/)。
