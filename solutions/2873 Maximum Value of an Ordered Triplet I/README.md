# [2873. 有序三元组中的最大值 I (Maximum Value of an Ordered Triplet I)](https://leetcode.cn/problems/maximum-value-of-an-ordered-triplet-i/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-value-of-an-ordered-triplet-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-value-of-an-ordered-triplet-i/description/) | 源码：[JavaScript](./2873%20Maximum%20Value%20of%20an%20Ordered%20Triplet%20I.js) · [Go](./2873%20Maximum%20Value%20of%20an%20Ordered%20Triplet%20I.go) · [Rust](./2873%20Maximum%20Value%20of%20an%20Ordered%20Triplet%20I.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong> 开始的整数数组 <code>nums</code> 。</p>

<p>请你从所有满足&nbsp;<code>i &lt; j &lt; k</code> 的下标三元组 <code>(i, j, k)</code> 中，找出并返回下标三元组的最大值。如果所有满足条件的三元组的值都是负数，则返回 <code>0</code> 。</p>

<p><strong>下标三元组</strong> <code>(i, j, k)</code> 的值等于 <code>(nums[i] - nums[j]) * nums[k]</code> 。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [12,6,1,2,7]
<strong>输出：</strong>77
<strong>解释：</strong>下标三元组 (0, 2, 4) 的值是 (nums[0] - nums[2]) * nums[4] = 77 。
可以证明不存在值大于 77 的有序下标三元组。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,10,3,4,19]
<strong>输出：</strong>133
<strong>解释：</strong>下标三元组 (1, 2, 4) 的值是 (nums[1] - nums[2]) * nums[4] = 133 。
可以证明不存在值大于 133 的有序下标三元组。 
</pre>

<p><strong class="example">示例 3：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,2,3]
<strong>输出：</strong>0
<strong>解释：</strong>唯一的下标三元组 (0, 1, 2) 的值是一个负数，(nums[0] - nums[1]) * nums[2] = -3 。因此，答案是 0 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>3 &lt;= nums.length &lt;= 100</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>6</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：维护前缀最大值和最大差值

> **思考**
>
> 三元组值为 $(\textit{nums}[i]-\textit{nums}[j])\times \textit{nums}[k]$ 且 $i<j<k$。 $n$ 虽小，仍可一次扫描：枚举 $k$ 时维护此前的最大值 $mx$ 与最大差值 $mx-\textit{nums}[j]$，当前贡献即为该差值乘以 $\textit{nums}[k]$。

我们用两个变量 $mx$ 和 $\textit{mxDiff}$ 分别维护前缀最大值和最大差值，用一个变量 $\textit{ans}$ 维护答案。初始时，这些变量都为 $0$。

接下来，我们枚举数组的每个元素 $x$ 作为 $\textit{nums}[k]$，首先更新答案 $\textit{ans} = \max(\textit{ans}, \textit{mxDiff} \times x)$，然后我们更新最大差值 $\textit{mxDiff} = \max(\textit{mxDiff}, mx - x)$，最后更新前缀最大值 $mx = \max(mx, x)$。

枚举完所有元素后，返回答案 $\textit{ans}$。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组长度。

## Solution Explanation (English)

### Solution 1: Maintaining Prefix Maximum and Maximum Difference

> **Thinking**
>
> The value is $(\textit{nums}[i]-\textit{nums}[j])\times \textit{nums}[k]$ with $i<j<k$. Even though $n$ is small, one pass suffices: while treating the current element as $k$, keep the prefix maximum $mx$ and the best difference $mx-\textit{nums}[j]$, then multiply that difference by $\textit{nums}[k]$.

We use two variables $mx$ and $\textit{mxDiff}$ to maintain the prefix maximum value and maximum difference, respectively, and use a variable $\textit{ans}$ to maintain the answer. Initially, these variables are all $0$.

Next, we iterate through each element $x$ in the array as $\textit{nums}[k]$. First, we update the answer $\textit{ans} = \max(\textit{ans}, \textit{mxDiff} \times x)$. Then we update the maximum difference $\textit{mxDiff} = \max(\textit{mxDiff}, mx - x)$. Finally, we update the prefix maximum value $mx = \max(mx, x)$.

After iterating through all elements, we return the answer $\textit{ans}$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["初始化 ans=0, mx=0, mxDiff=0"]
    A --> B["依次枚举元素 x 作为 nums[k]"]
    B --> C["更新 ans = max(ans, mxDiff * x)"]
    C --> D["更新 mxDiff = max(mxDiff, mx - x)"]
    D --> E["更新前缀最大值 mx = max(mx, x)"]
    E --> F{"还有下一元素?"}
    F -->|"是"| B
    F -->|"否"| Z(["返回最大值 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2873 Maximum Value of an Ordered Triplet I.js](./2873%20Maximum%20Value%20of%20an%20Ordered%20Triplet%20I.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-value-of-an-ordered-triplet-i/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function maximumTripletValue(nums) {
    let [ans, mx, mxDiff] = [
        0,
        0,
        0
    ];
    for (const x of nums){
        ans = Math.max(ans, mxDiff * x);
        mxDiff = Math.max(mxDiff, mx - x);
        mx = Math.max(mx, x);
    }
    return ans;
}
```

### Go

> 源码：[2873 Maximum Value of an Ordered Triplet I.go](./2873%20Maximum%20Value%20of%20an%20Ordered%20Triplet%20I.go)

```go
// @desc see:https://leetcode.com/problems/maximum-value-of-an-ordered-triplet-i/description/

func maximumTripletValue(nums []int) int64 {
	ans, mx, mxDiff := 0, 0, 0
	for _, x := range nums {
		ans = max(ans, mxDiff*x)
		mxDiff = max(mxDiff, mx-x)
		mx = max(mx, x)
	}
	return int64(ans)
}
```

### Rust

> 源码：[2873 Maximum Value of an Ordered Triplet I.rs](./2873%20Maximum%20Value%20of%20an%20Ordered%20Triplet%20I.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-value-of-an-ordered-triplet-i/description/

impl Solution {
    pub fn maximum_triplet_value(nums: Vec<i32>) -> i64 {
        let mut ans: i64 = 0;
        let mut mx: i32 = 0;
        let mut mx_diff: i32 = 0;

        for &x in &nums {
            ans = ans.max(mx_diff as i64 * x as i64);
            mx_diff = mx_diff.max(mx - x);
            mx = mx.max(x);
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2873](https://leetcode.cn/problems/maximum-value-of-an-ordered-triplet-i/description/) · [LeetCode #2873](https://leetcode.com/problems/maximum-value-of-an-ordered-triplet-i/description/)。
