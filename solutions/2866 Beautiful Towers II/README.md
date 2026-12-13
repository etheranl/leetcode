# [2866. 美丽塔 II (Beautiful Towers II)](https://leetcode.cn/problems/beautiful-towers-ii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`栈`、`数组`、`单调栈`
>
> [力扣中文题面](https://leetcode.cn/problems/beautiful-towers-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/beautiful-towers-ii/description/) | 源码：[JavaScript](./2866%20Beautiful%20Towers%20II.js) · [Go](./2866%20Beautiful%20Towers%20II.go) · [Rust](./2866%20Beautiful%20Towers%20II.rs)

## 题目描述

<p>给你一个长度为 <code>n</code>&nbsp;下标从 <strong>0</strong>&nbsp;开始的整数数组&nbsp;<code>maxHeights</code>&nbsp;。</p>

<p>你的任务是在坐标轴上建 <code>n</code>&nbsp;座塔。第&nbsp;<code>i</code>&nbsp;座塔的下标为 <code>i</code>&nbsp;，高度为&nbsp;<code>heights[i]</code>&nbsp;。</p>

<p>如果以下条件满足，我们称这些塔是 <strong>美丽</strong>&nbsp;的：</p>

<ol>
	<li><code>1 &lt;= heights[i] &lt;= maxHeights[i]</code></li>
	<li><code>heights</code>&nbsp;是一个 <strong>山脉</strong> 数组。</li>
</ol>

<p>如果存在下标 <code>i</code>&nbsp;满足以下条件，那么我们称数组&nbsp;<code>heights</code>&nbsp;是一个 <strong>山脉</strong> 数组：</p>

<ul>
	<li>对于所有&nbsp;<code>0 &lt; j &lt;= i</code>&nbsp;，都有&nbsp;<code>heights[j - 1] &lt;= heights[j]</code></li>
	<li>对于所有&nbsp;<code>i &lt;= k &lt; n - 1</code>&nbsp;，都有&nbsp;<code>heights[k + 1] &lt;= heights[k]</code></li>
</ul>

<p>请你返回满足 <b>美丽塔</b>&nbsp;要求的方案中，<strong>高度和的最大值</strong>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<b>输入：</b>maxHeights = [5,3,4,1,1]
<b>输出：</b>13
<b>解释：</b>和最大的美丽塔方案为 heights = [5,3,3,1,1] ，这是一个美丽塔方案，因为：
- 1 &lt;= heights[i] &lt;= maxHeights[i]  
- heights 是个山脉数组，峰值在 i = 0 处。
13 是所有美丽塔方案中的最大高度和。</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<b>输入：</b>maxHeights = [6,5,3,9,2,7]
<b>输出：</b>22
<strong>解释：</strong> 和最大的美丽塔方案为 heights = [3,3,3,9,2,2] ，这是一个美丽塔方案，因为：
- 1 &lt;= heights[i] &lt;= maxHeights[i]
- heights 是个山脉数组，峰值在 i = 3 处。
22 是所有美丽塔方案中的最大高度和。</pre>

<p><strong class="example">示例 3：</strong></p>

<pre>
<b>输入：</b>maxHeights = [3,2,5,5,2,3]
<b>输出：</b>18
<strong>解释：</strong>和最大的美丽塔方案为 heights = [2,2,5,5,2,2] ，这是一个美丽塔方案，因为：
- 1 &lt;= heights[i] &lt;= maxHeights[i]
- heights 是个山脉数组，最大值在 i = 2 处。
注意，在这个方案中，i = 3 也是一个峰值。
18 是所有美丽塔方案中的最大高度和。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n == maxHeights.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= maxHeights[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划 + 单调栈

> **思考**
>
> 本题 $n$ 更大，不能再从每个峰顶线性扩展。与上一题的优化相同：单调栈得到左右更矮边界，动态规划分别计算以 $i$ 为右端（左端）峰顶的高度和，再在 $i$ 处相加并减去重复的 $\textit{maxHeights}[i]$。

我们定义 $f[i]$ 表示前 $i+1$ 座塔中，以最后一座塔作为最高塔的美丽塔方案的高度和。我们可以得到如下的状态转移方程：

$$
f[i]=
\begin{cases}
f[i-1]+\textit{heights}[i],&\text{if } \textit{heights}[i]\geq \textit{heights}[i-1]\\
\textit{heights}[i]\times(i-j)+f[j],&\text{if } \textit{heights}[i]<\textit{heights}[i-1]
\end{cases}
$$

其中 $j$ 是最后一座塔左边第一个高度小于等于 $\textit{heights}[i]$ 的塔的下标。我们可以使用单调栈来维护这个下标。

我们可以使用类似的方法求出 $g[i]$，表示从右往左，以第 $i$ 座塔作为最高塔的美丽塔方案的高度和。最终答案即为 $f[i]+g[i]-\textit{heights}[i]$ 的最大值。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{maxHeights}$ 的长度。

## Solution Explanation (English)

### Solution 1: Dynamic Programming + Monotonic Stack

> **Thinking**
>
> $n$ is larger, so a linear expansion from every peak is too slow. The same monotonic-stack DP as the optimized towers problem computes left and right beauties; adding them at $i$ and subtracting $\textit{maxHeights}[i]$ once yields the answer.

We define $f[i]$ to represent the height sum of the beautiful tower scheme with the last tower as the tallest tower among the first $i+1$ towers. We can get the following state transition equation:

$$
f[i]=
\begin{cases}
f[i-1]+\textit{heights}[i],&\text{if } \textit{heights}[i]\geq \textit{heights}[i-1]\\
\textit{heights}[i]\times(i-j)+f[j],&\text{if } \textit{heights}[i]<\textit{heights}[i-1]
\end{cases}
$$

Where $j$ is the index of the first tower to the left of the last tower with a height less than or equal to $\textit{heights}[i]$. We can use a monotonic stack to maintain this index.

We can use a similar method to find $g[i]$, which represents the height sum of the beautiful tower scheme from right to left with the $i$th tower as the tallest tower. The final answer is the maximum value of $f[i]+g[i]-\textit{heights}[i]$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{maxHeights}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 maxHeights"]) --> A["单调栈求左右首个更矮下标 left 与 right"]
    A --> B["从左向右 DP 计算以 i 为峰顶的左侧和 f[i]"]
    B --> C["转移 f[i] = f[left[i]] + (i - left[i]) × maxHeights[i]"]
    C --> D["从右向左 DP 计算右侧和 g[i]"]
    D --> E["枚举峰顶 i 取 max(f[i] + g[i] - maxHeights[i])"]
    E --> Z(["返回最大高度和"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2866 Beautiful Towers II.js](./2866%20Beautiful%20Towers%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/beautiful-towers-ii/description/
 */

/**
 * @param {number[]} maxHeights
 * @return {number}
 */
function maximumSumOfHeights(maxHeights) {
    const n = maxHeights.length;
    const stk = [];
    const left = Array(n).fill(-1);
    const right = Array(n).fill(n);
    for(let i = 0; i < n; ++i){
        const x = maxHeights[i];
        while(stk.length && maxHeights[stk.at(-1)] > x){
            stk.pop();
        }
        if (stk.length) {
            left[i] = stk.at(-1);
        }
        stk.push(i);
    }
    stk.length = 0;
    for(let i = n - 1; ~i; --i){
        const x = maxHeights[i];
        while(stk.length && maxHeights[stk.at(-1)] >= x){
            stk.pop();
        }
        if (stk.length) {
            right[i] = stk.at(-1);
        }
        stk.push(i);
    }
    const f = Array(n).fill(0);
    const g = Array(n).fill(0);
    for(let i = 0; i < n; ++i){
        const x = maxHeights[i];
        if (i && x >= maxHeights[i - 1]) {
            f[i] = f[i - 1] + x;
        } else {
            const j = left[i];
            f[i] = x * (i - j) + (j >= 0 ? f[j] : 0);
        }
    }
    for(let i = n - 1; ~i; --i){
        const x = maxHeights[i];
        if (i + 1 < n && x >= maxHeights[i + 1]) {
            g[i] = g[i + 1] + x;
        } else {
            const j = right[i];
            g[i] = x * (j - i) + (j < n ? g[j] : 0);
        }
    }
    let ans = 0;
    for(let i = 0; i < n; ++i){
        ans = Math.max(ans, f[i] + g[i] - maxHeights[i]);
    }
    return ans;
}
```

### Go

> 源码：[2866 Beautiful Towers II.go](./2866%20Beautiful%20Towers%20II.go)

```go
// @desc see:https://leetcode.com/problems/beautiful-towers-ii/description/

func maximumSumOfHeights(maxHeights []int) (ans int64) {
	n := len(maxHeights)
	stk := []int{}
	left := make([]int, n)
	right := make([]int, n)
	for i := range left {
		left[i] = -1
		right[i] = n
	}
	for i, x := range maxHeights {
		for len(stk) > 0 && maxHeights[stk[len(stk)-1]] > x {
			stk = stk[:len(stk)-1]
		}
		if len(stk) > 0 {
			left[i] = stk[len(stk)-1]
		}
		stk = append(stk, i)
	}
	stk = []int{}
	for i := n - 1; i >= 0; i-- {
		x := maxHeights[i]
		for len(stk) > 0 && maxHeights[stk[len(stk)-1]] >= x {
			stk = stk[:len(stk)-1]
		}
		if len(stk) > 0 {
			right[i] = stk[len(stk)-1]
		}
		stk = append(stk, i)
	}
	f := make([]int64, n)
	g := make([]int64, n)
	for i, x := range maxHeights {
		if i > 0 && x >= maxHeights[i-1] {
			f[i] = f[i-1] + int64(x)
		} else {
			j := left[i]
			f[i] = int64(x) * int64(i-j)
			if j != -1 {
				f[i] += f[j]
			}
		}
	}
	for i := n - 1; i >= 0; i-- {
		x := maxHeights[i]
		if i < n-1 && x >= maxHeights[i+1] {
			g[i] = g[i+1] + int64(x)
		} else {
			j := right[i]
			g[i] = int64(x) * int64(j-i)
			if j != n {
				g[i] += g[j]
			}
		}
	}
	for i, x := range maxHeights {
		ans = max(ans, f[i]+g[i]-int64(x))
	}
	return
}
```

### Rust

> 源码：[2866 Beautiful Towers II.rs](./2866%20Beautiful%20Towers%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/beautiful-towers-ii/description/

impl Solution {
    pub fn maximum_sum_of_heights(max_heights: Vec<i32>) -> i64 {
        0i64
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [tan-wei/leetcode-rust](https://github.com/tan-wei/leetcode-rust)。
- 题目来源：[力扣中文 #2866](https://leetcode.cn/problems/beautiful-towers-ii/description/) · [LeetCode #2866](https://leetcode.com/problems/beautiful-towers-ii/description/)。
