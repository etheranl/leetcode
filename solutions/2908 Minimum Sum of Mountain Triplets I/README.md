# [2908. 元素和最小的山形三元组 I (Minimum Sum of Mountain Triplets I)](https://leetcode.cn/problems/minimum-sum-of-mountain-triplets-i/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-sum-of-mountain-triplets-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-sum-of-mountain-triplets-i/description/) | 源码：[JavaScript](./2908%20Minimum%20Sum%20of%20Mountain%20Triplets%20I.js) · [Go](./2908%20Minimum%20Sum%20of%20Mountain%20Triplets%20I.go) · [Rust](./2908%20Minimum%20Sum%20of%20Mountain%20Triplets%20I.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong> 开始的整数数组 <code>nums</code> 。</p>

<p>如果下标三元组 <code>(i, j, k)</code> 满足下述全部条件，则认为它是一个 <strong>山形三元组</strong> ：</p>

<ul>
	<li><code>i &lt; j &lt; k</code></li>
	<li><code>nums[i] &lt; nums[j]</code> 且 <code>nums[k] &lt; nums[j]</code></li>
</ul>

<p>请你找出 <code>nums</code> 中 <strong>元素和最小</strong> 的山形三元组，并返回其 <strong>元素和</strong> 。如果不存在满足条件的三元组，返回 <code>-1</code> 。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [8,6,1,5,3]
<strong>输出：</strong>9
<strong>解释：</strong>三元组 (2, 3, 4) 是一个元素和等于 9 的山形三元组，因为： 
- 2 &lt; 3 &lt; 4
- nums[2] &lt; nums[3] 且 nums[4] &lt; nums[3]
这个三元组的元素和等于 nums[2] + nums[3] + nums[4] = 9 。可以证明不存在元素和小于 9 的山形三元组。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [5,4,8,7,10,2]
<strong>输出：</strong>13
<strong>解释：</strong>三元组 (1, 3, 5) 是一个元素和等于 13 的山形三元组，因为： 
- 1 &lt; 3 &lt; 5 
- nums[1] &lt; nums[3] 且 nums[5] &lt; nums[3]
这个三元组的元素和等于 nums[1] + nums[3] + nums[5] = 13 。可以证明不存在元素和小于 13 的山形三元组。
</pre>

<p><strong class="example">示例 3：</strong></p>

<pre>
<strong>输入：</strong>nums = [6,5,4,3,4,5]
<strong>输出：</strong>-1
<strong>解释：</strong>可以证明 nums 中不存在山形三元组。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>3 &lt;= nums.length &lt;= 50</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 50</code></li>
</ul>

## 解题思路（中文）

### 方法一：预处理 + 枚举

> **思考**
>
> 山形要求 $i<j<k$ 且 $\textit{nums}[i]<\textit{nums}[j]>\textit{nums}[k]$，目标和最小。 $n \le 50$，三重循环可行。固定峰顶 $j$ 后，真正需要的只是左侧最小值与右侧最小值，前提是二者都严格小于 $\textit{nums}[j]$。
>
> 为此先预处理 $\textit{right}[i]$ 为后缀最小值，再从左扫描同时维护 $\textit{left}$。对每个峰顶检验两侧是否更小，并更新三数之和。不存在则返回 $-1$。

我们可以预处理出每个位置右侧的最小值，记录在数组 $\textit{right}[i]$ 中，即 $\textit{right}[i]$ 表示 $\textit{nums}[i+1..n-1]$ 中的最小值。

接下来，我们从左到右枚举山形三元组的中间元素 $\textit{nums}[i]$，用一个变量 $\textit{left}$ 表示 $\textit{nums}[0..i-1]$ 中的最小值，用一个变量 $\textit{ans}$ 表示当前找到的最小元素和。对于每个 $i$，我们需要找到满足 $\textit{left} < \textit{nums}[i]$ 且 $\textit{right}[i+1] < \textit{nums}[i]$ 的元素 $\textit{nums}[i]$，并更新 $\textit{ans}$。

最后，如果 $\textit{ans}$ 仍然为初始值，则说明不存在山形三元组，返回 $-1$。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为数组长度。

## Solution Explanation (English)

### Solution 1: Preprocessing + Enumeration

> **Thinking**
>
> A mountain needs $i<j<k$ and $\textit{nums}[i]<\textit{nums}[j]>\textit{nums}[k]$, minimizing the sum. $n \le 50$ allows a triple loop. After fixing the peak $j$, only the left and right minima matter, and both must be strictly smaller than $\textit{nums}[j]$.
>
> Precompute suffix minima in $\textit{right}$, then scan left to right while tracking $\textit{left}$. Test each peak and update the triple sum, or return $-1$ if none exists.

We can preprocess the minimum value on the right side of each position and record it in the array $\textit{right}[i]$, where $\textit{right}[i]$ represents the minimum value in $\textit{nums}[i+1..n-1]$.

Next, we enumerate the middle element $\textit{nums}[i]$ of the mountain triplet from left to right, and use a variable $\textit{left}$ to represent the minimum value in $\textit{ums}[0..i-1]$, and a variable $\textit{ans}$ to represent the current minimum element sum found. For each $i$, we need to find the element $\textit{nums}[i]$ that satisfies $\textit{left} < \textit{nums}[i]$ and $\textit{right}[i+1] < \textit{nums}[i]$, and update $\textit{ans}$.

Finally, if $\textit{ans}$ is still the initial value, it means that there is no mountain triplet, and we return $-1$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入小规模数组 nums"]) --> A["倒序预处理后缀最小值 right[i]"]
    A --> B["初始化 ans=Infinity, left=Infinity"]
    B --> C["从左到右枚举峰顶 nums[i]"]
    C --> D{"left 小于 nums[i] 且 right[i+1] 小于 nums[i]?"}
    D -->|"是"| E["更新最小山形和 ans"]
    D -->|"否"| F["更新前缀最小值 left = min(left, nums[i])"]
    E --> F
    F --> Z(["返回 ans 或无解 -1"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2908 Minimum Sum of Mountain Triplets I.js](./2908%20Minimum%20Sum%20of%20Mountain%20Triplets%20I.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-sum-of-mountain-triplets-i/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function minimumSum(nums) {
    const n = nums.length;
    const right = Array(n + 1).fill(Infinity);
    for(let i = n - 1; ~i; --i){
        right[i] = Math.min(right[i + 1], nums[i]);
    }
    let [ans, left] = [
        Infinity,
        Infinity
    ];
    for(let i = 0; i < n; ++i){
        if (left < nums[i] && right[i + 1] < nums[i]) {
            ans = Math.min(ans, left + nums[i] + right[i + 1]);
        }
        left = Math.min(left, nums[i]);
    }
    return ans === Infinity ? -1 : ans;
}
```

### Go

> 源码：[2908 Minimum Sum of Mountain Triplets I.go](./2908%20Minimum%20Sum%20of%20Mountain%20Triplets%20I.go)

```go
// @desc see:https://leetcode.com/problems/minimum-sum-of-mountain-triplets-i/description/

func minimumSum(nums []int) int {
	n := len(nums)
	const inf = 1 << 30
	right := make([]int, n+1)
	right[n] = inf
	for i := n - 1; i >= 0; i-- {
		right[i] = min(right[i+1], nums[i])
	}
	ans, left := inf, inf
	for i, x := range nums {
		if left < x && right[i+1] < x {
			ans = min(ans, left+x+right[i+1])
		}
		left = min(left, x)
	}
	if ans == inf {
		return -1
	}
	return ans
}
```

### Rust

> 源码：[2908 Minimum Sum of Mountain Triplets I.rs](./2908%20Minimum%20Sum%20of%20Mountain%20Triplets%20I.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-sum-of-mountain-triplets-i/description/

impl Solution {
    pub fn minimum_sum(nums: Vec<i32>) -> i32 {
        let nums = nums.into_iter().map(i32::cast_unsigned).collect::<Vec<_>>();
        let mut min = u32::MAX;

        let left_mins = nums[..nums.len() - 2]
            .iter()
            .map(|&num| {
                min = min.min(num);

                min
            })
            .collect::<Box<_>>();

        let mut iter = nums[1..].iter();
        let mut right_min = *iter.next_back().unwrap();
        let mut result = u32::MAX;

        iter.zip(&*left_mins).rev().for_each(|(&num, &left_min)| {
            if left_min < num && right_min < num {
                result = result.min(left_min + right_min + num);
            }

            right_min = right_min.min(num);
        });

        result as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2908](https://leetcode.cn/problems/minimum-sum-of-mountain-triplets-i/description/) · [LeetCode #2908](https://leetcode.com/problems/minimum-sum-of-mountain-triplets-i/description/)。
