# [644. 子数组最大平均数 II (Maximum Average Subarray II) 🔒](https://leetcode.cn/problems/maximum-average-subarray-ii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`二分查找`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-average-subarray-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-average-subarray-ii/description/) | 源码：[JavaScript](./644%20Maximum%20Average%20Subarray%20II.js) · [Go](./644%20Maximum%20Average%20Subarray%20II.go) · [Rust](./644%20Maximum%20Average%20Subarray%20II.rs)

## 题目描述

<p>给你一个包含 <code>n</code> 个整数的数组 <code>nums</code> ，和一个整数 <code>k</code> 。</p>

<p>请你找出<strong> 长度大于等于</strong> <code>k</code> 且含最大平均值的连续子数组。并输出这个最大平均值。任何计算误差小于 <code>10<sup>-5</sup></code> 的结果都将被视为正确答案。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,12,-5,-6,50,3], k = 4
<strong>输出：</strong>12.75000
<strong>解释：
</strong>- 当长度为 4 的时候，连续子数组平均值分别为 [0.5, 12.75, 10.5] ，其中最大平均值是 12.75 。
- 当长度为 5 的时候，连续子数组平均值分别为 [10.4, 10.8] ，其中最大平均值是 10.8 。
- 当长度为 6 的时候，连续子数组平均值分别为 [9.16667] ，其中最大平均值是 9.16667 。
当取长度为 4 的子数组（即，子数组 [12, -5, -6, 50]）的时候，可以得到最大的连续子数组平均值 12.75 ，所以返回 12.75 。
根据题目要求，无需考虑长度小于 4 的子数组。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [5], k = 1
<strong>输出：</strong>5.00000
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == nums.length</code></li>
	<li><code>1 <= k <= n <= 10<sup>4</sup></code></li>
	<li><code>-10<sup>4</sup> <= nums[i] <= 10<sup>4</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：二分查找

> **思考**
>
> 长度至少为 $k$ 的子数组最大平均值，枚举区间是平方级， $n$ 可达 $10^4$。平均值对阈值单调：存在均值 $\ge v$ 则答案不小于 $v$。
>
> 对 $v$ 二分，把每个元素减 $v$ 后问是否存在长度 $\ge k$ 的非负和子数组。用前缀和减去此前最短合法前缀的最小值即可判定。

我们注意到，如果一个长度大于等于 $k$ 的子数组的平均值为 $v$，那么最大平均数一定大于等于 $v$，否则最大平均数一定小于 $v$。因此，我们可以使用二分查找的方法找出最大平均数。

我们考虑二分查找的左右边界分别是什么？左边界 $l$ 一定是数组中的最小值，而右边界 $r$ 则是数组中的最大值。接下来，我们二分查找中点 $\textit{mid}$，判断是否存在长度大于等于 $k$ 的子数组的平均值大于等于 $\textit{mid}$。如果存在，那么我们就将左边界 $l$ 更新为 $\textit{mid}$，否则我们就将右边界 $r$ 更新为 $\textit{mid}$。当左边界和右边界的差小于一个极小的非负数，即 $r - l < \epsilon$ 时，我们就可以得到最大平均数，其中 $\epsilon$ 表示一个极小的正数，可以取 $10^{-5}$。

问题的关键在于如何判断一个长度大于等于 $k$ 的子数组的平均值是否大于等于 $v$。

我们假设在数组 $\textit{nums}$ 中，存在一个长度为 $j$ 的子数组，元素分别为 $a_1, a_2, \cdots, a_j$，满足其平均值大于等于 $v$，即：

$$
\frac{a_1 + a_2 + \cdots + a_j}{j} \geq v
$$

那么：

$$
a_1 + a_2 + \cdots + a_j \geq v \times j
$$

即：

$$
(a_1 - v) + (a_2 - v) + \cdots + (a_j - v) \geq 0
$$

可以发现，如果我们将数组 $\textit{nums}$ 中的每个元素都减去 $v$，那么原问题就转换成了一个求长度大于等于 $k$ 的子数组的元素和是否大于等于 $0$ 的问题。我们可以使用滑动窗口来解决这个问题。

我们先计算得到数组前 $k$ 个元素与 $v$ 的差值之和 $s$，如果 $s \geq 0$，那么就说明存在长度大于等于 $k$ 的子数组的元素和大于等于 $0$。

否则，我们继续往后遍历元素 $\textit{nums}[j]$，假设当前前 $j$ 项元素与 $v$ 的差值之和为 $s_j$，那么我们可以维护在 $[0,..j-k]$ 范围内元素的前缀和与 $v$ 的差值之和的最小值 $mi$，如果存在 $s_j \geq mi$，那么就说明存在长度大于等于 $k$ 的子数组的元素和大于等于 $0$，返回 $\textit{true}$。

否则，我们继续往后遍历元素 $\textit{nums}[j]$，直到遍历完整个数组。

时间复杂度 $O(n \log M)$，空间复杂度 $O(1)$。其中 $n$ 和 $M$ 分别是数组 $\textit{nums}$ 的长度以及数组中的最大值和最小值的差值。

## Solution Explanation (English)

### Solution 1: Binary Search

> **Thinking**
>
> The maximum average over subarrays of length at least $k$ is quadratic to enumerate. Feasibility of average $\ge v$ is monotone in $v$.
>
> Binary-search $v$, subtract $v$ from every element, and test for a length-$\ge k$ subarray with nonnegative sum via prefix minima.

We note that if the average value of a subarray with length greater than or equal to $k$ is $v$, then the maximum average number must be greater than or equal to $v$, otherwise the maximum average number must be less than $v$. Therefore, we can use binary search to find the maximum average number.

What are the left and right boundaries of binary search? The left boundary $l$ must be the minimum value in the array, and the right boundary $r$ is the maximum value in the array. Next, we binary search the midpoint $\textit{mid}$, and judge whether there exists a subarray with length greater than or equal to $k$ whose average value is greater than or equal to $\textit{mid}$. If it exists, then we update the left boundary $l$ to $\textit{mid}$, otherwise we update the right boundary $r$ to $\textit{mid}$. When the difference between the left and right boundaries is less than a very small non-negative number, i.e., $r - l < \epsilon$, we can get the maximum average number, where $\epsilon$ represents a very small positive number, which can be $10^{-5}$.

The key to the problem is how to judge whether the average value of a subarray with length greater than or equal to $k$ is greater than or equal to $v$.

We assume that in the array $\textit{nums}$, there is a subarray with length $j$, the elements are $a_1, a_2, \cdots, a_j$, and its average value is greater than or equal to $v$, i.e.,

$$
\frac{a_1 + a_2 + \cdots + a_j}{j} \geq v
$$

Then,

$$
a_1 + a_2 + \cdots + a_j \geq v \times j
$$

That is,

$$
(a_1 - v) + (a_2 - v) + \cdots + (a_j - v) \geq 0
$$

We can find that if we subtract $v$ from each element in the array $\textit{nums}$, the original problem is transformed into a problem of whether the sum of the elements of a subarray with length greater than or equal to $k$ is greater than or equal to $0$. We can use a sliding window to solve this problem.

First, we calculate the sum $s$ of the differences between the first $k$ elements and $v$. If $s \geq 0$, it means that there exists a subarray with length greater than or equal to $k$ whose element sum is greater than or equal to $0$.

Otherwise, we continue to traverse the element $\textit{nums}[j]$. Suppose the current sum of the differences between the first $j$ elements and $v$ is $s_j$. Then we can maintain the minimum value $mi$ of the sum of the differences between the prefix sum and $v$ in the range $[0,..j-k]$. If $s_j \geq mi$ exists, it means that there exists a subarray with length greater than or equal to $k$ whose element sum is greater than or equal to $0$, and we return $\textit{true}$.

Otherwise, we continue to traverse the element $\textit{nums}[j]$ until the entire array is traversed.

The time complexity is $O(n \log M)$, and the space complexity is $O(1)$, where $n$ and $M$ are the length of the array $\textit{nums}$ and the difference between the maximum and minimum values in the array, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums 与最小长度 k"]) --> A["初始化二分边界 l = min(nums), r = max(nums)"]
    A --> B{"r - l 大于 1e-5?"}
    B -->|"否"| Z(["返回最优平均值 l"])
    B -->|"是"| C["取中值 v，计算前 k 项减 v 之和 s"]
    C --> D["向右滑窗同时维护前 i-k 项最小前缀和 mi"]
    D --> E{"存在 s ≥ 0 或 s - mi ≥ 0?"}
    E -->|"是"| F["存在更优均值，更新 l = v"]
    E -->|"否"| G["均值过高，更新 r = v"]
    F --> B
    G --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[644 Maximum Average Subarray II.js](./644%20Maximum%20Average%20Subarray%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-average-subarray-ii/description/
 */

function findMaxAverage(nums, k) {
    const eps = 1e-5;
    let l = Math.min(...nums);
    let r = Math.max(...nums);
    const check = (v)=>{
        let s = nums.slice(0, k).reduce((a, b)=>a + b) - v * k;
        if (s >= 0) {
            return true;
        }
        let t = 0;
        let mi = 0;
        for(let i = k; i < nums.length; ++i){
            s += nums[i] - v;
            t += nums[i - k] - v;
            mi = Math.min(mi, t);
            if (s >= mi) {
                return true;
            }
        }
        return false;
    };
    while(r - l >= eps){
        const mid = (l + r) / 2;
        if (check(mid)) {
            l = mid;
        } else {
            r = mid;
        }
    }
    return l;
}
```

### Go

> 源码：[644 Maximum Average Subarray II.go](./644%20Maximum%20Average%20Subarray%20II.go)

```go
// @desc see:https://leetcode.com/problems/maximum-average-subarray-ii/description/

func findMaxAverage(nums []int, k int) float64 {
	eps := 1e-5
	l := float64(slices.Min(nums))
	r := float64(slices.Max(nums))
	check := func(v float64) bool {
		s := 0.0
		for _, x := range nums[:k] {
			s += float64(x) - v
		}
		if s >= 0 {
			return true
		}
		t := 0.0
		mi := 0.0
		for i := k; i < len(nums); i++ {
			s += float64(nums[i]) - v
			t += float64(nums[i-k]) - v
			mi = math.Min(mi, t)
			if s >= mi {
				return true
			}
		}
		return false
	}
	for r-l >= eps {
		mid := (l + r) / 2
		if check(mid) {
			l = mid
		} else {
			r = mid
		}
	}
	return l
}
```

### Rust

> 源码：[644 Maximum Average Subarray II.rs](./644%20Maximum%20Average%20Subarray%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-average-subarray-ii/description/

impl Solution {
    pub fn find_max_average(nums: Vec<i32>, k: i32) -> f64 {
        let k = k as usize;
        let eps = 1e-5;
        let mut l = *nums.iter().min().unwrap() as f64;
        let mut r = *nums.iter().max().unwrap() as f64;

        let check = |v: f64| -> bool {
            let mut s: f64 = nums[..k].iter().map(|&x| x as f64 - v).sum();
            if s >= 0.0 {
                return true;
            }
            let mut t = 0.0_f64;
            let mut mi = 0.0_f64;
            for i in k..nums.len() {
                s += nums[i] as f64 - v;
                t += nums[i - k] as f64 - v;
                mi = mi.min(t);
                if s >= mi {
                    return true;
                }
            }
            false
        };

        while r - l >= eps {
            let mid = (l + r) / 2.0;
            if check(mid) {
                l = mid;
            } else {
                r = mid;
            }
        }
        l
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #644](https://leetcode.cn/problems/maximum-average-subarray-ii/description/) · [LeetCode #644](https://leetcode.com/problems/maximum-average-subarray-ii/description/)。
