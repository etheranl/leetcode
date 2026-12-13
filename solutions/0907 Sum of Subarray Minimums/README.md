# [907. 子数组的最小值之和 (Sum of Subarray Minimums)](https://leetcode.cn/problems/sum-of-subarray-minimums/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`栈`、`数组`、`动态规划`、`单调栈`
>
> [力扣中文题面](https://leetcode.cn/problems/sum-of-subarray-minimums/description/) · [LeetCode 英文题面](https://leetcode.com/problems/sum-of-subarray-minimums/description/) | 源码：[JavaScript](./907%20Sum%20of%20Subarray%20Minimums.js) · [Go](./907%20Sum%20of%20Subarray%20Minimums.go) · [Rust](./907%20Sum%20of%20Subarray%20Minimums.rs)

## 题目描述

<p>给定一个整数数组 <code>arr</code>，找到 <code>min(b)</code> 的总和，其中 <code>b</code> 的范围为 <code>arr</code> 的每个（连续）子数组。</p>

<p>由于答案可能很大，因此<strong> 返回答案模 <code>10^9 + 7</code></strong> 。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>arr = [3,1,2,4]
<strong>输出：</strong>17
<strong>解释：
</strong>子数组为<strong> </strong>[3]，[1]，[2]，[4]，[3,1]，[1,2]，[2,4]，[3,1,2]，[1,2,4]，[3,1,2,4]。 
最小值为 3，1，2，4，1，1，2，1，1，1，和为 17。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>arr = [11,81,94,43,3]
<strong>输出：</strong>444
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= arr.length <= 3 * 10<sup>4</sup></code></li>
	<li><code>1 <= arr[i] <= 3 * 10<sup>4</sup></code></li>
</ul>

<p> </p>

## 解题思路（中文）

### 方法一：单调栈

> **思考**
>
> 对每个子数组取最小值再求和，区间数为平方级，直接枚举不可行。改为贡献法：每个 $\textit{arr}[i]$ 作为最小值出现的次数乘以自身。
>
> 用单调栈求左侧第一个更小、右侧第一个小于等于的边界，使相等元素只被一侧认领，避免重复。次数即为两侧跨度之积。

题目要求的是每个子数组的最小值之和，实际上相当于，对于每个元素 $\textit{arr}[i]$，求以 $\textit{arr}[i]$ 为最小值的子数组的个数，然后乘以 $\textit{arr}[i]$，最后求和。

因此，题目的重点转换为：求以 $\textit{arr}[i]$ 为最小值的子数组的个数。对于 $\textit{arr}[i]$，我们找出其左边第一个小于 $\textit{arr}[i]$ 的位置 $\textit{left}[i]$，右侧第一个小于等于 $\textit{arr}[i]$ 的位置 $\textit{right}[i]$，则以 $\textit{arr}[i]$ 为最小值的子数组的个数为 $(i - \textit{left}[i]) \times (\textit{right}[i] - i)$。

注意，这里为什么要求右侧第一个小于等于 $\textit{arr}[i]$ 的位置 $\textit{right}[i]$，而不是小于 $\textit{arr}[i]$ 的位置呢？这是因为，如果是右侧第一个小于 $\textit{arr}[i]$ 的位置 $\textit{right}[i]$，则会导致重复计算。

我们可以举个例子来说明，对于以下数组：

下标为 $3$ 的元素大小为 $2$，左侧第一个小于 $2$ 的元素下标为 $0$，如果我们求右侧第一个小于 $2$ 的元素下标，可以得到下标为 $7$。也即是说，子数组区间为 $(0, 7)$。注意，这里是开区间。

```
0 4 3 2 5 3 2 1
*     ^       *
```

按照同样的方法，我们可以求出下标为 $6$ 的元素的子数组区间，可以发现，其子数组区间也为 $(0, 7)$，也即是说，下标为 $3$ 和下标为 $6$ 的元素的子数组区间是重复的。这样就造成了重复计算。

```
0 4 3 2 5 3 2 1
*           ^ *
```

如果我们求的是右侧第一个小于等于其值的下标，就不会有重复问题，因为下标为 $3$ 的子数组区间变为 $(0, 6)$，下标为 $6$ 的子数组区间为 $(0, 7)$，两者不重复。

回到这道题上，我们只需要遍历数组，对于每个元素 $\textit{arr}[i]$，利用单调栈求出其左侧第一个小于 $\textit{arr}[i]$ 的位置 $\textit{left}[i]$，右侧第一个小于等于 $\textit{arr}[i]$ 的位置 $\textit{right}[i]$，则以 $\textit{arr}[i]$ 为最小值的子数组的个数为 $(i - \textit{left}[i]) \times (\textit{right}[i] - i)$，然后乘以 $\textit{arr}[i]$，最后求和即可。

注意数据的溢出以及取模操作。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{arr}$ 的长度。

## Solution Explanation (English)

### Solution 1: Monotonic Stack

> **Thinking**
>
> Summing the minimum of every subarray is quadratic if we enumerate intervals. Switch to contribution: multiply $\textit{arr}[i]$ by how often it is the minimum.
>
> Monotonic stacks find the previous strictly smaller value on the left and the next smaller-or-equal on the right, so equal values are credited once. The product of the two spans is the number of subarrays.

The problem asks for the sum of the minimum values of each subarray, which is equivalent to finding the number of subarrays for which each element $\textit{arr}[i]$ is the minimum, then multiplying by $\textit{arr}[i]$, and finally summing these up.

Therefore, the focus of the problem is to find the number of subarrays for which $\textit{arr}[i]$ is the minimum. For $\textit{arr}[i]$, we find the first position $\textit{left}[i]$ to its left that is less than $\textit{arr}[i]$, and the first position $\textit{right}[i]$ to its right that is less than or equal to $\textit{arr}[i]$. The number of subarrays for which $\textit{arr}[i]$ is the minimum is $(i - \textit{left}[i]) \times (\textit{right}[i] - i)$.

Note, why do we find the first position $\textit{right}[i]$ to the right that is less than or equal to $\textit{arr}[i]$, rather than less than $\textit{arr}[i]$? This is because if we find the first position $\textit{right}[i]$ to the right that is less than $\textit{arr}[i]$, it will lead to duplicate calculations.

Let's take an example to illustrate. For the following array:

The element at index $3$ is $2$, the first element to its left that is less than $2$ is at index $0$. If we find the first element to its right that is less than $2$, we get index $7$. That is, the subarray interval is $(0, 7)$. Note that this is an open interval.

```
0 4 3 2 5 3 2 1
*     ^       *
```

In the same way, we can find the subarray interval for the element at index $6$, and find that its subarray interval is also $(0, 7)$. That is, the subarray intervals for the elements at index $3$ and index $6$ are the same. This leads to duplicate calculations.

```
0 4 3 2 5 3 2 1
*           ^ *
```

If we find the first element to its right that is less than or equal to its value, there will be no duplication, because the subarray interval for the element at index $3$ becomes $(0, 6)$, and the subarray interval for the element at index $6$ is $(0, 7)$, which are not the same.

Back to this problem, we just need to traverse the array, for each element $\textit{arr}[i]$, use a monotonic stack to find the first position $\textit{left}[i]$ to its left that is less than $\textit{arr}[i]$, and the first position $\textit{right}[i]$ to its right that is less than or equal to $\textit{arr}[i]$. The number of subarrays for which $\textit{arr}[i]$ is the minimum is $(i - \textit{left}[i]) \times (\textit{right}[i] - i)$, then multiply by $\textit{arr}[i]$, and finally sum these up.

Be aware of data overflow and modulo operations.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{arr}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 arr，建边界数组 left, right 与单调栈"]) --> A["正序单调栈找左侧首个严格小于 arr[i] 的下标 left[i]"]
    A --> B["逆序单调栈找右侧首个小于等于 arr[i] 的下标 right[i]"]
    B --> C["枚举元素 arr[i] 计算跨度 (i - left[i]) × (right[i] - i)"]
    C --> D["累加贡献 arr[i] × 跨度 对 10^9 + 7 取模"]
    D --> Z(["返回子数组最小值总和 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[907 Sum of Subarray Minimums.js](./907%20Sum%20of%20Subarray%20Minimums.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/sum-of-subarray-minimums/description/
 */

/**
 * @param {number[]} arr
 * @return {number}
 */
function sumSubarrayMins(arr) {
    const n = arr.length;
    const left = Array(n).fill(-1);
    const right = Array(n).fill(n);
    const stk = [];
    for(let i = 0; i < n; ++i){
        while(stk.length > 0 && arr[stk.at(-1)] >= arr[i]){
            stk.pop();
        }
        if (stk.length > 0) {
            left[i] = stk.at(-1);
        }
        stk.push(i);
    }
    stk.length = 0;
    for(let i = n - 1; ~i; --i){
        while(stk.length > 0 && arr[stk.at(-1)] > arr[i]){
            stk.pop();
        }
        if (stk.length > 0) {
            right[i] = stk.at(-1);
        }
        stk.push(i);
    }
    const mod = 1e9 + 7;
    let ans = 0;
    for(let i = 0; i < n; ++i){
        ans += (i - left[i]) * (right[i] - i) % mod * arr[i] % mod;
        ans %= mod;
    }
    return ans;
}
```

### Go

> 源码：[907 Sum of Subarray Minimums.go](./907%20Sum%20of%20Subarray%20Minimums.go)

```go
// @desc see:https://leetcode.com/problems/sum-of-subarray-minimums/description/

func sumSubarrayMins(arr []int) (ans int) {
	n := len(arr)
	left := make([]int, n)
	right := make([]int, n)
	for i := range left {
		left[i] = -1
		right[i] = n
	}
	stk := []int{}
	for i, v := range arr {
		for len(stk) > 0 && arr[stk[len(stk)-1]] >= v {
			stk = stk[:len(stk)-1]
		}
		if len(stk) > 0 {
			left[i] = stk[len(stk)-1]
		}
		stk = append(stk, i)
	}
	stk = []int{}
	for i := n - 1; i >= 0; i-- {
		for len(stk) > 0 && arr[stk[len(stk)-1]] > arr[i] {
			stk = stk[:len(stk)-1]
		}
		if len(stk) > 0 {
			right[i] = stk[len(stk)-1]
		}
		stk = append(stk, i)
	}
	const mod int = 1e9 + 7
	for i, v := range arr {
		ans += (i - left[i]) * (right[i] - i) * v % mod
		ans %= mod
	}
	return
}
```

### Rust

> 源码：[907 Sum of Subarray Minimums.rs](./907%20Sum%20of%20Subarray%20Minimums.rs)

```rust
// @desc see:https://leetcode.com/problems/sum-of-subarray-minimums/description/

use std::collections::VecDeque;

impl Solution {
    pub fn sum_subarray_mins(arr: Vec<i32>) -> i32 {
        let n = arr.len();
        let mut left = vec![-1; n];
        let mut right = vec![n as i32; n];
        let mut stk: VecDeque<usize> = VecDeque::new();

        for i in 0..n {
            while !stk.is_empty() && arr[*stk.back().unwrap()] >= arr[i] {
                stk.pop_back();
            }
            if let Some(&top) = stk.back() {
                left[i] = top as i32;
            }
            stk.push_back(i);
        }

        stk.clear();
        for i in (0..n).rev() {
            while !stk.is_empty() && arr[*stk.back().unwrap()] > arr[i] {
                stk.pop_back();
            }
            if let Some(&top) = stk.back() {
                right[i] = top as i32;
            }
            stk.push_back(i);
        }

        let MOD = 1_000_000_007;
        let mut ans: i64 = 0;
        for i in 0..n {
            ans += ((((right[i] - (i as i32)) * ((i as i32) - left[i])) as i64) * (arr[i] as i64))
                % MOD;
            ans %= MOD;
        }
        ans as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #907](https://leetcode.cn/problems/sum-of-subarray-minimums/description/) · [LeetCode #907](https://leetcode.com/problems/sum-of-subarray-minimums/description/)。
