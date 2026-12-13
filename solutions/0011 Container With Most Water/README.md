# [11. 盛最多水的容器 (Container With Most Water)](https://leetcode.cn/problems/container-with-most-water/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`双指针`
>
> [力扣中文题面](https://leetcode.cn/problems/container-with-most-water/description/) · [LeetCode 英文题面](https://leetcode.com/problems/container-with-most-water/description/) | 源码：[JavaScript](./11%20Container%20With%20Most%20Water.js) · [Go](./11%20Container%20With%20Most%20Water.go) · [Rust](./11%20Container%20With%20Most%20Water.rs)

## 题目描述

<p>给定一个长度为 <code>n</code> 的整数数组&nbsp;<code>height</code>&nbsp;。有&nbsp;<code>n</code>&nbsp;条垂线，第 <code>i</code> 条线的两个端点是&nbsp;<code>(i, 0)</code>&nbsp;和&nbsp;<code>(i, height[i])</code>&nbsp;。</p>

<p>找出其中的两条线，使得它们与&nbsp;<code>x</code>&nbsp;轴共同构成的容器可以容纳最多的水。</p>

<p>返回容器可以储存的最大水量。</p>

<p><strong>说明：</strong>你不能倾斜容器。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/question_11.jpg" /></p>

<pre>
<strong>输入：</strong>[1,8,6,2,5,4,8,3,7]
<strong>输出：</strong>49 
<strong>解释：</strong>图中垂直线代表输入数组 [1,8,6,2,5,4,8,3,7]。在此情况下，容器能够容纳水（表示为蓝色部分）的最大值为&nbsp;49。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>height = [1,1]
<strong>输出：</strong>1
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == height.length</code></li>
	<li><code>2 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= height[i] &lt;= 10<sup>4</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：双指针

> **思考**
>
> 若枚举所有下标对 $(i, j)$，面积为 $\min(\textit{height}[i], \textit{height}[j]) \times (j - i)$，时间复杂度为 $O(n^2)$。 $n \le 10^5$，无法通过。
>
> 容器的高度由较短的那根线决定。从最宽的区间 $[0, n-1]$ 出发：若向内移动较高的一端，宽度减小，高度仍受较短边限制，面积不会变大。因此每次应当舍弃较短的那根，尝试碰到更高的边。用左右指针向中间收缩，每次移动较矮的一侧，每个下标至多访问一次。

我们使用两个指针 $l$ 和 $r$ 分别指向数组的左右两端，即 $l = 0$，而 $r = n - 1$，其中 $n$ 是数组的长度。

接下来，我们使用变量 $\textit{ans}$ 记录容器的最大容量，初始化为 $0$。

然后，我们开始进行循环，每次循环中，我们计算当前容器的容量，即 $\textit{min}(\textit{height}[l], \textit{height}[r]) \times (r - l)$，并将其与 $\textit{ans}$ 进行比较，将较大值赋给 $\textit{ans}$。然后，我们判断 $\textit{height}[l]$ 和 $\textit{height}[r]$ 的大小，如果 $\textit{height}[l] < \textit{height}[r]$，移动 $r$ 指针不会使得结果变得更好，因为容器的高度由较短的那根垂直线决定，所以我们移动 $l$ 指针。反之，我们移动 $r$ 指针。

遍历结束后，返回 $\textit{ans}$ 即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组 $\textit{height}$ 的长度。

## Solution Explanation (English)

### Solution 1: Two Pointers

> **Thinking**
>
> The first idea is to try every pair $(i,j)$ and take $\min(\textit{height}[i],\textit{height}[j])\times(j-i)$. Correct, but $O(n^2)$. $n \le 10^5$ will time out.
>
> The bottleneck is treating every pair independently and ignoring that height is fixed by the shorter line. Start from the widest interval $[0,n-1]$: moving the taller end inward shrinks the width while the height is still capped by the shorter line, so the area cannot improve. We must drop the shorter line and look for a taller one.
>
> So we shrink from both ends, always moving the shorter side. Each index is visited at most once.

We use two pointers $l$ and $r$ to point to the left and right ends of the array, respectively, i.e., $l = 0$ and $r = n - 1$, where $n$ is the length of the array.

Next, we use a variable $\textit{ans}$ to record the maximum capacity of the container, initially set to $0$.

Then, we start a loop. In each iteration, we calculate the current capacity of the container, i.e., $\textit{min}(\textit{height}[l], \textit{height}[r]) \times (r - l)$, and compare it with $\textit{ans}$, assigning the larger value to $\textit{ans}$. Then, we compare the values of $\textit{height}[l]$ and $\textit{height}[r]$. If $\textit{height}[l] < \textit{height}[r]$, moving the $r$ pointer will not improve the result because the height of the container is determined by the shorter vertical line, so we move the $l$ pointer. Otherwise, we move the $r$ pointer.

After the iteration, we return $\textit{ans}$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{height}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入高度数组 height"]) --> A["初始化双指针 l = 0, r = n - 1, ans = 0"]
    A --> B{"l 小于 r?"}
    B -->|"是"| C["计算面积 min(h[l], h[r]) * (r - l) 更新 ans"]
    C --> D{"height[l] 小于 height[r]?"}
    D -->|"是"| E["左指针右移 l++"]
    D -->|"否"| F["右指针左移 r--"]
    E --> B
    F --> B
    B -->|"否"| Z(["返回最大盛水面积 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[11 Container With Most Water.js](./11%20Container%20With%20Most%20Water.js)

```javascript
/**
 * @author etheranl-haoran
 * @email imhaoran.wang@foxmail.com
 * @desc see:https://leetcode.com/problems/container-with-most-water/description/
*/


/**
 * @param {number[]} height
 * @return {number}
 */
var maxArea = function (height) {
  let start = 0,
    end = height.length - 1,
    area = 0;
  while (start !== end) {
    if (height[start] > height[end]) {
      area = Math.max(area, height[end] * (end - start))
      end--
      continue
    }
    area = Math.max(area, height[start] * (end - start))
    start++
  }
  return area
};

console.log(maxArea([2,1,10,5]));
```

### Go

> 源码：[11 Container With Most Water.go](./11%20Container%20With%20Most%20Water.go)

```go
// @desc see:https://leetcode.com/problems/container-with-most-water/description/

func maxArea(height []int) (ans int) {
	l, r := 0, len(height)-1
	for l < r {
		t := min(height[l], height[r]) * (r - l)
		ans = max(ans, t)
		if height[l] < height[r] {
			l++
		} else {
			r--
		}
	}
	return
}
```

### Rust

> 源码：[11 Container With Most Water.rs](./11%20Container%20With%20Most%20Water.rs)

```rust
// @desc see:https://leetcode.com/problems/container-with-most-water/description/

impl Solution {
    pub fn max_area(height: Vec<i32>) -> i32 {
        let mut l = 0;
        let mut r = height.len() - 1;
        let mut ans = 0;
        while l < r {
            ans = ans.max(height[l].min(height[r]) * ((r - l) as i32));
            if height[l] < height[r] {
                l += 1;
            } else {
                r -= 1;
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #11](https://leetcode.cn/problems/container-with-most-water/description/) · [LeetCode #11](https://leetcode.com/problems/container-with-most-water/description/)。
