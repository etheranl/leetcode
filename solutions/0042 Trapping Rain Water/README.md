# [42. 接雨水 (Trapping Rain Water)](https://leetcode.cn/problems/trapping-rain-water/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`栈`、`数组`、`双指针`、`动态规划`、`单调栈`
>
> [力扣中文题面](https://leetcode.cn/problems/trapping-rain-water/description/) · [LeetCode 英文题面](https://leetcode.com/problems/trapping-rain-water/description/) | 源码：[JavaScript](./42%20Trapping%20Rain%20Water.js) · [Go](./42%20Trapping%20Rain%20Water.go) · [Rust](./42%20Trapping%20Rain%20Water.rs)

## 题目描述

<p>给定&nbsp;<code>n</code> 个非负整数表示每个宽度为 <code>1</code> 的柱子的高度图，计算按此排列的柱子，下雨之后能接多少雨水。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img src="./images/rainwatertrap.png" style="height: 161px; width: 412px;" /></p>

<pre>
<strong>输入：</strong>height = [0,1,0,2,1,0,1,3,2,1,2,1]
<strong>输出：</strong>6
<strong>解释：</strong>上面是由数组 [0,1,0,2,1,0,1,3,2,1,2,1] 表示的高度图，在这种情况下，可以接 6 个单位的雨水（蓝色部分表示雨水）。 
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>height = [4,2,0,3,2,5]
<strong>输出：</strong>9
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == height.length</code></li>
	<li><code>1 &lt;= n &lt;= 2 * 10<sup>4</sup></code></li>
	<li><code>0 &lt;= height[i] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 位置 $i$ 能接的雨水量等于 $\min(\textit{leftMax}, \textit{rightMax}) - \textit{height}[i]$。若对每个 $i$ 都向左右重新扫描最高柱，时间复杂度为 $O(n^2)$。 $n \le 2 \times 10^4$，容易超时。
>
> 左侧最高只取决于 $i$ 及其左边，右侧最高只取决于 $i$ 及其右边，都可以线性预处理。用两个数组分别记录每个位置「含自身」的左侧最高柱与右侧最高柱，再对每个位置取两侧最小值减去自身高度并求和。

我们定义 $\textit{left}[i]$ 表示下标 $i$ 位置及其左边的最高柱子的高度，定义 $\textit{right}[i]$ 表示下标 $i$ 位置及其右边的最高柱子的高度。那么下标 $i$ 位置能接的雨水量为 $\min(\textit{left}[i], \textit{right}[i]) - \textit{height}[i]$。我们遍历数组，计算出 $\textit{left}[i]$ 和 $\textit{right}[i]$，最后答案为 $\sum_{i=0}^{n-1} \min(\textit{left}[i], \textit{right}[i]) - \textit{height}[i]$。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为数组的长度。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> The first idea is, for each $i$, scan left and right for the tallest bars; water is $\min(\textit{leftMax}, \textit{rightMax}) - \textit{height}[i]$. Correct, but $O(n^2)$. $n \le 2 \times 10^4$ can time out.
>
> The bottleneck is recomputing left/right maxima at every $i$. Those maxima only depend on one side and can be precomputed in linear time.
>
> Store, at each index, the highest bar to the left (inclusive) and to the right (inclusive), then sum. The water level is the shorter of the two walls — that is the DP state.

We define $\textit{left}[i]$ as the height of the highest bar to the left of and including the position at index $i$, and $\textit{right}[i]$ as the height of the highest bar to the right of and including the position at index $i$. Therefore, the amount of rainwater that can be trapped at index $i$ is $\min(\textit{left}[i], \textit{right}[i]) - \textit{height}[i]$. We traverse the array to calculate $\textit{left}[i]$ and $\textit{right}[i]$, and the final answer is $\sum_{i=0}^{n-1} \min(\textit{left}[i], \textit{right}[i]) - \textit{height}[i]$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入柱高数组 height"]) --> A["预处理每个位置左侧最高柱 leftMax[i]"]
    A --> B["预处理每个位置右侧最高柱 rightMax[i]"]
    B --> C["遍历下标 i = 0..n-1"]
    C --> D["累加水量 min(leftMax[i], rightMax[i]) - height[i]"]
    D --> C
    C -->|"遍历结束"| Z(["返回接雨水总量"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[42 Trapping Rain Water.js](./42%20Trapping%20Rain%20Water.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/trapping-rain-water/description/
 */

/**
 * @param {number[]} height
 * @return {number}
 */
var trap = function (height) {
  let l = 0, r = height.length - 1, leftMax = 0, rightMax = 0, water = 0;
  while (l < r) {
    if (height[l] < height[r]) {
      leftMax = Math.max(leftMax, height[l]);
      water += leftMax - height[l++];
    } else {
      rightMax = Math.max(rightMax, height[r]);
      water += rightMax - height[r--];
    }
  }
  return water;
};
```

### Go

> 源码：[42 Trapping Rain Water.go](./42%20Trapping%20Rain%20Water.go)

```go
// @desc see:https://leetcode.com/problems/trapping-rain-water/description/

func trap(height []int) (ans int) {
	n := len(height)
	left := make([]int, n)
	right := make([]int, n)
	left[0], right[n-1] = height[0], height[n-1]
	for i := 1; i < n; i++ {
		left[i] = max(left[i-1], height[i])
		right[n-i-1] = max(right[n-i], height[n-i-1])
	}
	for i, h := range height {
		ans += min(left[i], right[i]) - h
	}
	return
}
```

### Rust

> 源码：[42 Trapping Rain Water.rs](./42%20Trapping%20Rain%20Water.rs)

```rust
// @desc see:https://leetcode.com/problems/trapping-rain-water/description/

impl Solution {
    #[allow(dead_code)]
    pub fn trap(height: Vec<i32>) -> i32 {
        let n = height.len();
        let mut left: Vec<i32> = vec![0; n];
        let mut right: Vec<i32> = vec![0; n];

        left[0] = height[0];
        right[n - 1] = height[n - 1];

        // Initialize the left & right vector
        for i in 1..n {
            left[i] = std::cmp::max(left[i - 1], height[i]);
            right[n - i - 1] = std::cmp::max(right[n - i], height[n - i - 1]);
        }

        let mut ans = 0;

        // Calculate the ans
        for i in 0..n {
            ans += std::cmp::min(left[i], right[i]) - height[i];
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #42](https://leetcode.cn/problems/trapping-rain-water/description/) · [LeetCode #42](https://leetcode.com/problems/trapping-rain-water/description/)。
