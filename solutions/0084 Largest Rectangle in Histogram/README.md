# [84. 柱状图中最大的矩形 (Largest Rectangle in Histogram)](https://leetcode.cn/problems/largest-rectangle-in-histogram/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`栈`、`数组`、`单调栈`、`区间最值查询`
>
> [力扣中文题面](https://leetcode.cn/problems/largest-rectangle-in-histogram/description/) · [LeetCode 英文题面](https://leetcode.com/problems/largest-rectangle-in-histogram/description/) | 源码：[JavaScript](./84%20Largest%20Rectangle%20in%20Histogram.js) · [Go](./84%20Largest%20Rectangle%20in%20Histogram.go) · [Rust](./84%20Largest%20Rectangle%20in%20Histogram.rs)

## 题目描述

<p>给定 <em>n</em> 个非负整数，用来表示柱状图中各个柱子的高度。每个柱子彼此相邻，且宽度为 1 。</p>

<p>求在该柱状图中，能够勾勒出来的矩形的最大面积。</p>

<p> </p>

<p><strong>示例 1:</strong></p>

<p><img src="./images/histogram.jpg" /></p>

<pre>
<strong>输入：</strong>heights = [2,1,5,6,2,3]
<strong>输出：</strong>10
<strong>解释：</strong>最大的矩形为图中红色区域，面积为 10
</pre>

<p><strong>示例 2：</strong></p>

<p><img src="./images/histogram-1.jpg" /></p>

<pre>
<strong>输入：</strong> heights = [2,4]
<b>输出：</b> 4</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= heights.length <=10<sup>5</sup></code></li>
	<li><code>0 <= heights[i] <= 10<sup>4</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：单调栈

> **思考**
>
> 若枚举左右边界 $[l, r]$，高度取区间最小值，面积为 $(r - l + 1) \times \min$，时间复杂度为 $O(n^2)$。 $n \le 10^5$，无法通过。
>
> 可以改换枚举对象：以第 $i$ 根柱作为矩形的最矮柱，宽度就是它向左右延伸到第一根更矮柱之间的距离。求每个位置「左右两侧最近的更小值」，适合用单调栈：栈中下标对应的高度单调递增，遇到更矮的柱便弹出，同时得到被弹柱的右边界，栈顶即为左边界。每根柱入栈、出栈各一次，线性即可扫完。

我们可以枚举每根柱子的高度 $h$ 作为矩形的高度，利用单调栈，向左右两边找第一个高度小于 $h$ 的下标 $\textit{left}_i$, $\textit{right}_i$。那么此时矩形面积为 $h \times (\textit{right}_i-\textit{left}_i-1)$，求最大值即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 表示 $\textit{heights}$ 的长度。

单调栈常见模型：找出每个数左/右边**离它最近的**且**比它大/小的数**。模板：

```python
stk = []
for i in range(n):
    while stk and check(stk[-1], i):
        stk.pop()
    stk.append(i)
```

## Solution Explanation (English)

### Solution 1: Monotonic Stack

> **Thinking**
>
> The first idea is enumerate every interval $[l, r]$, take the min height, area $(r - l + 1) \times \min$. Correct, but $O(n^2)$. $n \le 10^5$ will time out.
>
> The bottleneck is recomputing the min over every range. Flip the enumeration: let bar $i$ be the shortest bar of the rectangle; the width is the span to the nearest strictly shorter bars on both sides.
>
> “Nearest smaller on left/right” is the monotonic-stack model. Indices in the stack have increasing heights; a shorter bar pops others and becomes their right bound, while the new top is the left bound. Each bar enters and leaves once, so one linear pass.

We can enumerate the height $h$ of each bar as the height of the rectangle. Using a monotonic stack, we find the index $\textit{left}_i$, $\textit{right}_i$ of the first bar with a height less than $h$ to the left and right. The area of the rectangle at this time is $h \times (\textit{right}_i-\textit{left}_i-1)$. We can find the maximum value.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ represents the length of $\textit{heights}$.

Common model of monotonic stack: Find the **nearest** number to the left/right of each number that is **larger/smaller** than it. Template:

```python
stk = []
for i in range(n):
    while stk and check(stk[-1], i):
        stk.pop()
    stk.append(i)
```

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入柱高数组 heights"]) --> A["初始化单调递增下标栈与哨兵高度 0"]
    A --> B["遍历柱子 i 并取当前高度 h"]
    B --> C{"栈非空且栈顶高度 ≥ h?"}
    C -->|"是"| D["弹栈作高并按新栈顶定宽更新 best"]
    D --> C
    C -->|"否"| E["当前下标 i 入栈"]
    E --> B
    B -->|"遍历结束"| Z(["返回最大矩形面积 best"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[84 Largest Rectangle in Histogram.js](./84%20Largest%20Rectangle%20in%20Histogram.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/largest-rectangle-in-histogram/description/
 */

/**
 * @param {number[]} heights
 * @return {number}
 */
var largestRectangleArea = function (heights) {
  const stack = [];
  let best = 0;
  for (let i = 0; i <= heights.length; i++) {
    const h = i === heights.length ? 0 : heights[i];
    while (stack.length && heights[stack[stack.length - 1]] >= h) {
      const height = heights[stack.pop()];
      const left = stack.length ? stack[stack.length - 1] : -1;
      best = Math.max(best, height * (i - left - 1));
    }
    stack.push(i);
  }
  return best;
};
```

### Go

> 源码：[84 Largest Rectangle in Histogram.go](./84%20Largest%20Rectangle%20in%20Histogram.go)

```go
// @desc see:https://leetcode.com/problems/largest-rectangle-in-histogram/description/

func largestRectangleArea(heights []int) int {
	res, n := 0, len(heights)
	var stk []int
	left, right := make([]int, n), make([]int, n)
	for i := range right {
		right[i] = n
	}
	for i, h := range heights {
		for len(stk) > 0 && heights[stk[len(stk)-1]] >= h {
			right[stk[len(stk)-1]] = i
			stk = stk[:len(stk)-1]
		}
		if len(stk) > 0 {
			left[i] = stk[len(stk)-1]
		} else {
			left[i] = -1
		}
		stk = append(stk, i)
	}
	for i, h := range heights {
		res = max(res, h*(right[i]-left[i]-1))
	}
	return res
}
```

### Rust

> 源码：[84 Largest Rectangle in Histogram.rs](./84%20Largest%20Rectangle%20in%20Histogram.rs)

```rust
// @desc see:https://leetcode.com/problems/largest-rectangle-in-histogram/description/

impl Solution {
    #[allow(dead_code)]
    pub fn largest_rectangle_area(heights: Vec<i32>) -> i32 {
        let n = heights.len();
        let mut left = vec![-1; n];
        let mut right = vec![-1; n];
        let mut stack: Vec<(usize, i32)> = Vec::new();
        let mut ret = -1;

        // Build left vector
        for (i, h) in heights.iter().enumerate() {
            while !stack.is_empty() && stack.last().unwrap().1 >= *h {
                stack.pop();
            }
            if stack.is_empty() {
                left[i] = -1;
            } else {
                left[i] = stack.last().unwrap().0 as i32;
            }
            stack.push((i, *h));
        }

        stack.clear();

        // Build right vector
        for (i, h) in heights.iter().enumerate().rev() {
            while !stack.is_empty() && stack.last().unwrap().1 >= *h {
                stack.pop();
            }
            if stack.is_empty() {
                right[i] = n as i32;
            } else {
                right[i] = stack.last().unwrap().0 as i32;
            }
            stack.push((i, *h));
        }

        // Calculate the max area
        for (i, h) in heights.iter().enumerate() {
            ret = std::cmp::max(ret, (right[i] - left[i] - 1) * *h);
        }

        ret
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #84](https://leetcode.cn/problems/largest-rectangle-in-histogram/description/) · [LeetCode #84](https://leetcode.com/problems/largest-rectangle-in-histogram/description/)。
