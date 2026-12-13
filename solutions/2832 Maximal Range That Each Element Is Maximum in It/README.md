# [2832. 每个元素为最大值的最大范围 (Maximal Range That Each Element Is Maximum in It) 🔒](https://leetcode.cn/problems/maximal-range-that-each-element-is-maximum-in-it/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`栈`、`数组`、`单调栈`
>
> [力扣中文题面](https://leetcode.cn/problems/maximal-range-that-each-element-is-maximum-in-it/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximal-range-that-each-element-is-maximum-in-it/description/) | 源码：[JavaScript](./2832%20Maximal%20Range%20That%20Each%20Element%20Is%20Maximum%20in%20It.js) · [Go](./2832%20Maximal%20Range%20That%20Each%20Element%20Is%20Maximum%20in%20It.go) · [Rust](./2832%20Maximal%20Range%20That%20Each%20Element%20Is%20Maximum%20in%20It.rs)

## 题目描述

<p>现给定一个由 <strong>不同</strong> 整数构成的 <strong>0</strong> 索引数组 <code>nums</code> 。</p>

<p>我们用以下方式定义与 <code>nums</code> 长度相同的 <strong>0</strong> 索引数组 <code>ans</code> ：</p>

<ul>
	<li><code>ans[i]</code> 是子数组 <code>nums[l..r]</code> 的 <strong>最大</strong> 长度，该子数组中的最大元素等于 <code>nums[i]</code> 。</li>
</ul>

<p>返回数组 <code>ans</code> 。</p>

<p><strong>注意</strong>，<strong>子数组</strong> 是数组的连续部分。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<b>输入：</b>nums = [1,5,4,3,6]
<b>输出：</b>[1,4,2,1,5]
<b>解释：</b>对于 nums[0]，最长的子数组，其中最大值为 1，是 nums[0..0]，所以 ans[0] = 1。 
对于 nums[1]，最长的子数组，是 nums[0..3]，其中最大值为 5，所以 ans[1] = 4。 
对于 nums[2]，最长的子数组，是 nums[2..3]，其中最大值为 4，所以 ans[2] = 2。 
对于 nums[3]，最长的子数组，是 nums[3..3]，其中最大值为 3，所以 ans[3] = 1。 
对于 nums[4]，最长的子数组，是 nums[0..4]，其中最大值为 6，所以 ans[4] = 5。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<b>输入：</b>nums = [1,2,3,4,5]
<b>输出：</b>[1,2,3,4,5]
<b>解释：</b>对于 nums[i]，最长的子数组，是 nums[0..i]，其中最大值与 nums[i] 相等，所以 ans[i] = i + 1。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
	<li>所有&nbsp;<code>nums</code> 中的元素都是不重复的。</li>
</ul>

## 解题思路（中文）

### 方法一：单调栈

> **思考**
>
> 每个位置作为区间最大值的最长范围，由左右第一个严格更大的元素决定。单调栈一次扫描即可得到两侧边界， $\textit{right}[i]-\textit{left}[i]-1$ 即为所求长度。

本题属于单调栈的模板题，我们只需要利用单调栈，求出每个元素 $\textit{nums}[i]$ 左边和右边第一个比它大的元素的位置，分别记为 $\textit{left}[i]$ 和 $\textit{right}[i]$，那么 $\textit{nums}[i]$ 作为最大值的区间长度就是 $\textit{right}[i] - \textit{left}[i] - 1$。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为数组长度。

## Solution Explanation (English)

### Solution 1: Monotonic Stack

> **Thinking**
>
> The longest range where $\textit{nums}[i]$ is the maximum is bounded by the nearest strictly larger elements on both sides. Two monotonic-stack passes produce those bounds; the length is $\textit{right}[i]-\textit{left}[i]-1$.

This problem is a template for monotonic stack. We only need to use the monotonic stack to find the position of the first element larger than $\textit{nums}[i]$ on the left and right, denoted as $\textit{left}[i]$ and $\textit{right}[i]$. Then, the interval length with $\textit{nums}[i]$ as the maximum value is $\textit{right}[i] - \textit{left}[i] - 1$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["初始化 left 为 -1，right 为 n，单调栈 stk"]
    A --> B["从左向右维护单调递减栈，求左侧首个更大位置 left[i]"]
    B --> C["清空栈，从右向左求右侧首个更大位置 right[i]"]
    C --> D["对每个 i 计算长度 right[i] - left[i] - 1"]
    D --> Z(["返回结果数组"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2832 Maximal Range That Each Element Is Maximum in It.js](./2832%20Maximal%20Range%20That%20Each%20Element%20Is%20Maximum%20in%20It.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximal-range-that-each-element-is-maximum-in-it/description/
 */

function maximumLengthOfRanges(nums) {
    const n = nums.length;
    const left = Array(n).fill(-1);
    const right = Array(n).fill(n);
    const stk = [];
    for(let i = 0; i < n; ++i){
        while(stk.length && nums[stk.at(-1)] <= nums[i]){
            stk.pop();
        }
        if (stk.length) {
            left[i] = stk.at(-1);
        }
        stk.push(i);
    }
    stk.length = 0;
    for(let i = n - 1; i >= 0; --i){
        while(stk.length && nums[stk.at(-1)] <= nums[i]){
            stk.pop();
        }
        if (stk.length) {
            right[i] = stk.at(-1);
        }
        stk.push(i);
    }
    return left.map((l, i)=>right[i] - l - 1);
}
```

### Go

> 源码：[2832 Maximal Range That Each Element Is Maximum in It.go](./2832%20Maximal%20Range%20That%20Each%20Element%20Is%20Maximum%20in%20It.go)

```go
// @desc see:https://leetcode.com/problems/maximal-range-that-each-element-is-maximum-in-it/description/

func maximumLengthOfRanges(nums []int) []int {
	n := len(nums)
	left := make([]int, n)
	right := make([]int, n)
	for i := range left {
		left[i] = -1
		right[i] = n
	}
	stk := []int{}
	for i, x := range nums {
		for len(stk) > 0 && nums[stk[len(stk)-1]] <= x {
			stk = stk[:len(stk)-1]
		}
		if len(stk) > 0 {
			left[i] = stk[len(stk)-1]
		}
		stk = append(stk, i)
	}
	stk = []int{}
	for i := n - 1; i >= 0; i-- {
		x := nums[i]
		for len(stk) > 0 && nums[stk[len(stk)-1]] <= x {
			stk = stk[:len(stk)-1]
		}
		if len(stk) > 0 {
			right[i] = stk[len(stk)-1]
		}
		stk = append(stk, i)
	}
	ans := make([]int, n)
	for i := range ans {
		ans[i] = right[i] - left[i] - 1
	}
	return ans
}
```

### Rust

> 源码：[2832 Maximal Range That Each Element Is Maximum in It.rs](./2832%20Maximal%20Range%20That%20Each%20Element%20Is%20Maximum%20in%20It.rs)

```rust
// @desc see:https://leetcode.com/problems/maximal-range-that-each-element-is-maximum-in-it/description/

impl Solution {
    pub fn maximum_length_of_ranges(nums: Vec<i32>) -> Vec<i32> {
        let n = nums.len();
        let mut left = vec![-1isize; n];
        let mut right = vec![n as isize; n];
        let mut stk: Vec<usize> = Vec::new();
        for (i, &x) in nums.iter().enumerate() {
            while let Some(&top) = stk.last() {
                if nums[top] <= x {
                    stk.pop();
                } else {
                    break;
                }
            }
            if let Some(&top) = stk.last() {
                left[i] = top as isize;
            }
            stk.push(i);
        }
        stk.clear();
        for i in (0..n).rev() {
            let x = nums[i];
            while let Some(&top) = stk.last() {
                if nums[top] <= x {
                    stk.pop();
                } else {
                    break;
                }
            }
            if let Some(&top) = stk.last() {
                right[i] = top as isize;
            }
            stk.push(i);
        }
        (0..n).map(|i| (right[i] - left[i] - 1) as i32).collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2832](https://leetcode.cn/problems/maximal-range-that-each-element-is-maximum-in-it/description/) · [LeetCode #2832](https://leetcode.com/problems/maximal-range-that-each-element-is-maximum-in-it/description/)。
