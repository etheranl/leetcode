# [1918. 第 K 小的子数组和 (Kth Smallest Subarray Sum) 🔒](https://leetcode.cn/problems/kth-smallest-subarray-sum/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`二分查找`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/kth-smallest-subarray-sum/description/) · [LeetCode 英文题面](https://leetcode.com/problems/kth-smallest-subarray-sum/description/) | 源码：[JavaScript](./1918%20Kth%20Smallest%20Subarray%20Sum.js) · [Go](./1918%20Kth%20Smallest%20Subarray%20Sum.go) · [Rust](./1918%20Kth%20Smallest%20Subarray%20Sum.rs)

## 题目描述

<p>给你一个 长度为&nbsp;<code>n</code>&nbsp;的整型数组&nbsp;<code>nums</code>&nbsp;和一个数值&nbsp;<code>k</code>&nbsp;，返回<strong> 第<em>&nbsp;</em><code>k</code>&nbsp;小的子数组和<i>。</i></strong></p>

<p><b>子数组</b> 是指数组中一个 <b>非空</b>&nbsp;且不间断的子序列。&nbsp; <b>子数组和</b> 则指子数组中所有元素的和。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入:</strong> nums = [2,1,3], k = 4
<strong>输出:</strong> 3
<strong>解释: </strong>[2,1,3] 的子数组为：
- [2] 和为 2
- [1] 和为 1
- [3] 和为 3
- [2,1] 和为 3
- [1,3] 和为 4
- [2,1,3] 和为 6 
最小子数组和的升序排序为 1, 2, 3, <strong><em>3</em></strong>, 4, 6。 第 4 小的子数组和为 3 。
</pre>

<strong>示例 2：</strong>

<pre>
<strong>输入：</strong>nums = [3,3,5,5], k = 7
<strong>输出：</strong>10
<strong>解释：</strong>[3,3,5,5] 的子数组为：
- [3] 和为 3
- [3] 和为 3
- [5] 和为 5
- [5] 和为 5
- [3,3] 和为 6
- [3,5] 和为 8
- [5,5] 和为 10
- [3,3,5], 和为 11
- [3,5,5] 和为 13
- [3,3,5,5] 和为 16
最小子数组和的升序排序为 3, 3, 5, 5, 6, 8, <strong><em>10</em></strong>, 11, 13, 16。第 7 小的子数组和为 10 。
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>n == nums.length</code></li>
	<li><code>1 &lt;= n&nbsp;&lt;= 2 * 10<sup>4</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 5 * 10<sup>4</sup></code></li>
	<li><code>1 &lt;= k &lt;= n * (n + 1) / 2</code></li>
</ul>

## 解题思路（中文）

### 方法一：二分查找 + 双指针

> **思考**
>
> 子数组有 $O(n^2)$ 个，全部求出再选第 $k$ 小在 $n\le 2\times 10^4$ 时空间与时间都紧张。元素均为正，子数组和具有单调性。
>
> 和不超过 $s$ 的子数组个数随 $s$ 不减。二分 $s$，用双指针在线性时间内统计个数，与 $k$ 比较以收缩区间。
>
> 左端取数组最小值、右端取总和，二分结束后左界即为第 $k$ 小和。

我们注意到，题目中数组元素均为正整数，子数组的和 $s$ 越大，那么数组中子数组和小于等于 $s$ 的个数就越多。这存在一个单调性，因此我们可以考虑使用使用二分查找的方法来求解。

我们二分枚举子数组的和，初始化左右边界分别为数组 $\textit{nums}$ 中的最小值以及所有元素之和。每次我们计算数组中子数组和小于等于当前枚举值的个数，如果个数大于等于 $k$，则说明当前枚举值 $s$ 可能是第 $k$ 小的子数组和，我们缩小右边界，否则我们增大左边界。枚举结束后，左边界即为第 $k$ 小的子数组和。

问题转换为计算一个数组中，有多少个子数组的和小于等于 $s$，我们可以通过函数 $f(s)$ 来计算。

函数 $f(s)$ 的计算方法如下：

- 初始化双指针 $j$ 和 $i$，分别指向当前窗口的左右边界，初始时 $j = i = 0$。初始化窗口内元素的和 $t = 0$。
- 用变量 $\textit{cnt}$ 记录子数组和小于等于 $s$ 的个数，初始时 $\textit{cnt} = 0$。
- 遍历数组 $\textit{nums}$，每次遍历到一个元素 $\textit{nums}[i]$，我们将其加入窗口，即 $t = t + \textit{nums}[i]$。如果此时 $t \gt s$，我们需要不断地将窗口的左边界右移，直到 $t \le s$ 为止，即不断地执行 $t -= \textit{nums}[j]$，并且 $j = j + 1$。接下来我们更新 $\textit{cnt}$，即 $\textit{cnt} = \textit{cnt} + i - j + 1$。继续遍历下一个元素，直到遍历完整个数组。

最后将 $\textit{cnt}$ 作为函数 $f(s)$ 的返回值。

时间复杂度 $O(n \log S)$，空间复杂度 $O(1)$。其中 $n$ 为数组 $\textit{nums}$ 的长度，而 $S$ 为数组 $\textit{nums}$ 中所有元素之和。

## Solution Explanation (English)

### Solution 1: Binary Search + Two Pointers

> **Thinking**
>
> There are $O(n^2)$ subarrays; materializing them is too heavy for $n\le 2\times 10^4$. All values are positive, so subarray sums are monotone in length.
>
> The number of subarrays with sum $\le s$ is non-decreasing in $s$. Binary-search $s$ and count that quantity with a two-pointer window in linear time.
>
> The search range is $[\min \textit{nums},\sum \textit{nums}]$; the final left bound is the $k$-th smallest sum.

We observe that all elements in the array are positive integers. The larger the subarray sum $s$, the more subarrays there are with sums less than or equal to $s$. This monotonicity allows us to use binary search to solve the problem.

We perform binary search on the subarray sum, initializing the left and right boundaries as the minimum value in the array $\textit{nums}$ and the sum of all elements in the array, respectively. Each time, we calculate the number of subarrays with sums less than or equal to the current middle value. If the count is greater than or equal to $k$, it means the current middle value $s$ might be the $k$-th smallest subarray sum, so we shrink the right boundary. Otherwise, we increase the left boundary. After the binary search ends, the left boundary will be the $k$-th smallest subarray sum.

The problem reduces to calculating the number of subarrays in an array with sums less than or equal to $s$, which we can compute using a function $f(s)$.

The function $f(s)$ is calculated as follows:

- Initialize two pointers $j$ and $i$, representing the left and right boundaries of the current window, with $j = i = 0$. Also, initialize the sum of elements in the window $t = 0$.
- Use a variable $\textit{cnt}$ to record the number of subarrays with sums less than or equal to $s$, initially $\textit{cnt} = 0$.
- Traverse the array $\textit{nums}$. For each element $\textit{nums}[i]$, add it to the window, i.e., $t = t + \textit{nums}[i]$. If $t > s$, move the left boundary of the window to the right until $t \leq s$, i.e., repeatedly execute $t -= \textit{nums}[j]$ and $j = j + 1$. Then update $\textit{cnt}$ as $\textit{cnt} = \textit{cnt} + i - j + 1$. Continue to the next element until the entire array is traversed.

Finally, return $\textit{cnt}$ as the result of the function $f(s)$.

The time complexity is $O(n \log S)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{nums}$, and $S$ is the sum of all elements in the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入正整数数组 nums 与 k"]) --> A["初始化二分边界 l=min(nums), r=sum(nums)"]
    A --> B{"l 小于 r?"}
    B -->|"否"| Z(["返回第 k 小子数组和 l"])
    B -->|"是"| C["取 mid=(l+r)/2，双指针滑窗统计和 ≤ mid 的子数组数 cnt"]
    C --> D{"cnt ≥ k?"}
    D -->|"是"| E["候选偏大或刚好: r=mid"]
    D -->|"否"| F["个数不足需增大: l=mid+1"]
    E --> B
    F --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1918 Kth Smallest Subarray Sum.js](./1918%20Kth%20Smallest%20Subarray%20Sum.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/kth-smallest-subarray-sum/description/
 */

function kthSmallestSubarraySum(nums, k) {
    let l = Math.min(...nums);
    let r = nums.reduce((sum, x)=>sum + x, 0);
    const f = (s)=>{
        let cnt = 0;
        let t = 0;
        let j = 0;
        for(let i = 0; i < nums.length; i++){
            t += nums[i];
            while(t > s){
                t -= nums[j];
                j++;
            }
            cnt += i - j + 1;
        }
        return cnt;
    };
    while(l < r){
        const mid = l + r >> 1;
        if (f(mid) >= k) {
            r = mid;
        } else {
            l = mid + 1;
        }
    }
    return l;
}
```

### Go

> 源码：[1918 Kth Smallest Subarray Sum.go](./1918%20Kth%20Smallest%20Subarray%20Sum.go)

```go
// @desc see:https://leetcode.com/problems/kth-smallest-subarray-sum/description/

func kthSmallestSubarraySum(nums []int, k int) int {
	l, r := 1<<30, 0
	for _, x := range nums {
		l = min(l, x)
		r += x
	}
	f := func(s int) (cnt int) {
		t := 0
		for i, j := 0, 0; i < len(nums); i++ {
			t += nums[i]
			for t > s {
				t -= nums[j]
				j++
			}
			cnt += i - j + 1
		}
		return
	}
	for l < r {
		mid := (l + r) >> 1
		if f(mid) >= k {
			r = mid
		} else {
			l = mid + 1
		}
	}
	return l
}
```

### Rust

> 源码：[1918 Kth Smallest Subarray Sum.rs](./1918%20Kth%20Smallest%20Subarray%20Sum.rs)

```rust
// @desc see:https://leetcode.com/problems/kth-smallest-subarray-sum/description/

impl Solution {
    pub fn kth_smallest_subarray_sum(nums: Vec<i32>, k: i32) -> i32 {
        let mut l = *nums.iter().min().unwrap();
        let mut r: i32 = nums.iter().sum();

        let f = |s: i32| -> i32 {
            let (mut cnt, mut t, mut j) = (0, 0, 0);

            for i in 0..nums.len() {
                t += nums[i];
                while t > s {
                    t -= nums[j];
                    j += 1;
                }
                cnt += i as i32 - j as i32 + 1;
            }
            cnt
        };

        while l < r {
            let mid = (l + r) / 2;
            if f(mid) >= k {
                r = mid;
            } else {
                l = mid + 1;
            }
        }
        l
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1918](https://leetcode.cn/problems/kth-smallest-subarray-sum/description/) · [LeetCode #1918](https://leetcode.com/problems/kth-smallest-subarray-sum/description/)。
