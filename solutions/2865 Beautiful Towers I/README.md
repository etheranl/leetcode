# [2865. 美丽塔 I (Beautiful Towers I)](https://leetcode.cn/problems/beautiful-towers-i/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`栈`、`数组`、`单调栈`
>
> [力扣中文题面](https://leetcode.cn/problems/beautiful-towers-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/beautiful-towers-i/description/) | 源码：[JavaScript](./2865%20Beautiful%20Towers%20I.js) · [Go](./2865%20Beautiful%20Towers%20I.go) · [Rust](./2865%20Beautiful%20Towers%20I.rs)

## 题目描述

<p>给定一个包含&nbsp;<code>n</code>&nbsp;个整数的数组&nbsp;<code>heights</code>&nbsp;表示&nbsp;<code>n</code>&nbsp;座连续的塔中砖块的数量。你的任务是移除一些砖块来形成一个 <strong>山脉状</strong> 的塔排列。在这种布置中，塔高度先是非递减，有一个或多个连续塔达到最大峰值，然后非递增排列。</p>

<p>返回满足山脉状塔排列的方案中，<strong>高度和的最大值</strong>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<b>输入：</b>maxHeights = [5,3,4,1,1]
<b>输出：</b>13
<b>解释：</b>我们移除一些砖块来形成 heights = [5,3,3,1,1]，峰值位于下标 0。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<b>输入：</b>maxHeights = [6,5,3,9,2,7]
<b>输出：</b>22
<strong>解释：</strong>我们移除一些砖块来形成 heights = [3,3,3,9,2,2]，峰值位于下标 3。</pre>

<p><strong class="example">示例 3：</strong></p>

<pre>
<b>输入：</b>maxHeights = [3,2,5,5,2,3]
<b>输出：</b>18
<strong>解释：</strong>我们移除一些砖块来形成 heights = [2,2,5,5,2,2]，峰值位于下标 2 或 3。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n == heights.length &lt;= 10<sup>3</sup></code></li>
	<li><code>1 &lt;= heights[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：枚举

> **思考**
>
> $n\le 10^3$，可枚举峰顶，再向两侧按上限递减地取高度并求和。每次扩展保持「不超过峰顶且不高于相邻外侧」的单峰约束。

我们可以枚举每一座塔作为最高塔，每一次向左右两边扩展，算出其他每个位置的高度，然后累加得到高度和 $t$。求出所有高度和的最大值即可。

时间复杂度 $O(n^2)$，空间复杂度 $O(1)$。其中 $n$ 为数组 $\textit{maxHeights}$ 的长度。

## Solution Explanation (English)

### Solution 1: Enumeration

> **Thinking**
>
> With $n\le 10^3$ we may try every peak and walk outward, taking the running minimum against the height cap. Each expansion preserves the unimodal constraint.

We can enumerate each tower as the tallest tower, each time expanding to the left and right, calculating the height of each other position, and then accumulating to get the height sum $t$. The maximum of all height sums is the answer.

The time complexity is $O(n^2)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{maxHeights}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入高度上限数组 maxHeights"]) --> A["初始化最大高度和 ans = 0"]
    A --> B["枚举每个下标 i 作为山峰顶点"]
    B --> C["向左递减扫描，每步取 min(前高, maxHeights[j]) 并累加"]
    C --> D["向右递减扫描，每步取 min(前高, maxHeights[j]) 并累加"]
    D --> E["用总高度和 t 更新最大值 ans"]
    E --> B
    B -->|"枚举结束"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2865 Beautiful Towers I.js](./2865%20Beautiful%20Towers%20I.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/beautiful-towers-i/description/
 */

/**
 * @param {number[]} heights
 * @return {number}
 */
function maximumSumOfHeights(maxHeights) {
    let ans = 0;
    const n = maxHeights.length;
    for(let i = 0; i < n; ++i){
        const x = maxHeights[i];
        let [y, t] = [
            x,
            x
        ];
        for(let j = i - 1; ~j; --j){
            y = Math.min(y, maxHeights[j]);
            t += y;
        }
        y = x;
        for(let j = i + 1; j < n; ++j){
            y = Math.min(y, maxHeights[j]);
            t += y;
        }
        ans = Math.max(ans, t);
    }
    return ans;
}
```

### Go

> 源码：[2865 Beautiful Towers I.go](./2865%20Beautiful%20Towers%20I.go)

```go
// @desc see:https://leetcode.com/problems/beautiful-towers-i/description/

func maximumSumOfHeights(maxHeights []int) (ans int64) {
	n := len(maxHeights)
	for i, x := range maxHeights {
		y, t := x, x
		for j := i - 1; j >= 0; j-- {
			y = min(y, maxHeights[j])
			t += y
		}
		y = x
		for j := i + 1; j < n; j++ {
			y = min(y, maxHeights[j])
			t += y
		}
		ans = max(ans, int64(t))
	}
	return
}
```

### Rust

> 源码：[2865 Beautiful Towers I.rs](./2865%20Beautiful%20Towers%20I.rs)

```rust
// @desc see:https://leetcode.com/problems/beautiful-towers-i/description/

impl Solution {
    pub fn maximum_sum_of_heights(heights: Vec<i32>) -> i64 {
        0i64
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [tan-wei/leetcode-rust](https://github.com/tan-wei/leetcode-rust)。
- 题目来源：[力扣中文 #2865](https://leetcode.cn/problems/beautiful-towers-i/description/) · [LeetCode #2865](https://leetcode.com/problems/beautiful-towers-i/description/)。
