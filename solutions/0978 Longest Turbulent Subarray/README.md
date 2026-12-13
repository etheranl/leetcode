# [978. 最长湍流子数组 (Longest Turbulent Subarray)](https://leetcode.cn/problems/longest-turbulent-subarray/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/longest-turbulent-subarray/description/) · [LeetCode 英文题面](https://leetcode.com/problems/longest-turbulent-subarray/description/) | 源码：[JavaScript](./978%20Longest%20Turbulent%20Subarray.js) · [Go](./978%20Longest%20Turbulent%20Subarray.go) · [Rust](./978%20Longest%20Turbulent%20Subarray.rs)

## 题目描述

<p>给定一个整数数组 <code>arr</code>&nbsp;，返回 <code>arr</code>&nbsp;的&nbsp;<em>最大湍流子数组的<strong>长度</strong></em><strong>&nbsp;</strong>。</p>

<p>如果比较符号在子数组中的每个相邻元素对之间翻转，则该子数组是&nbsp;<strong>湍流子数组</strong>&nbsp;。</p>

<p>更正式地来说，当 <code>arr</code>&nbsp;的子数组&nbsp;<code>A[i], A[i+1], ..., A[j]</code>&nbsp;满足仅满足下列条件时，我们称其为<em>湍流子数组</em>：</p>

<ul>
	<li>若&nbsp;<code>i &lt;= k &lt; j</code>&nbsp;：
    <ul>
    	<li>当 <code>k</code>&nbsp;为奇数时，&nbsp;<code>A[k] &gt; A[k+1]</code>，且</li>
    	<li>当 <code>k</code> 为偶数时，<code>A[k] &lt; A[k+1]</code>；</li>
    </ul>
    </li>
    <li><strong>或 </strong>若&nbsp;<code>i &lt;= k &lt; j</code>&nbsp;：
    <ul>
    	<li>当 <code>k</code> 为偶数时，<code>A[k] &gt; A[k+1]</code>&nbsp;，且</li>
    	<li>当 <code>k</code>&nbsp;为奇数时，&nbsp;<code>A[k] &lt; A[k+1]</code>。</li>
    </ul>
    </li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>arr = [9,4,2,10,7,8,8,1,9]
<strong>输出：</strong>5
<strong>解释：</strong>arr[1] &gt; arr[2] &lt; arr[3] &gt; arr[4] &lt; arr[5]</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>arr = [4,8,12,16]
<strong>输出：</strong>2
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>arr = [100]
<strong>输出：</strong>1
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= arr.length &lt;= 4 * 10<sup>4</sup></code></li>
	<li><code>0 &lt;= arr[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 湍流要求相邻比较符号严格交替。枚举子数组再检查为平方级。以位置 $i$ 结尾时只需区分“最后一步上升 / 下降”两种长度，与前一位置的相反状态衔接，相等则重置为 $1$。两个变量滚动即可。

我们定义 $f[i]$ 表示以 $\textit{nums}[i]$ 结尾且结尾处于上升状态的最长湍流子数组的长度，定义 $g[i]$ 表示以 $\textit{nums}[i]$ 结尾且结尾处于下降状态的最长湍流子数组的长度。初始时 $f[0] = 1$, $g[0] = 1$。答案为 $\max(f[i], g[i])$。

对于 $i \gt 0$，若 $\textit{nums}[i] \gt \textit{nums}[i - 1]$，则 $f[i] = g[i - 1] + 1$，否则 $f[i] = 1$；若 $\textit{nums}[i] \lt \textit{nums}[i - 1]$，则 $g[i] = f[i - 1] + 1$，否则 $g[i] = 1$。

由于 $f[i]$ 和 $g[i]$ 只与 $f[i - 1]$ 和 $g[i - 1]$ 有关，因此可以使用两个变量代替数组。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为数组长度。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> A turbulent subarray alternates strict comparisons. Checking every subarray is quadratic. Ending at $i$, we only need the longest rise-ending and fall-ending lengths, each extending the opposite state of $i-1$, or resetting to $1$ on a tie. Two rolling variables suffice.

We define $f[i]$ as the length of the longest turbulent subarray ending at $\textit{nums}[i]$ with an increasing state, and $g[i]$ as the length of the longest turbulent subarray ending at $\textit{nums}[i]$ with a decreasing state. Initially, $f[0] = 1$, $g[0] = 1$. The answer is $\max(f[i], g[i])$.

For $i \gt 0$, if $\textit{nums}[i] \gt \textit{nums}[i - 1]$, then $f[i] = g[i - 1] + 1$, otherwise $f[i] = 1$; if $\textit{nums}[i] \lt \textit{nums}[i - 1]$, then $g[i] = f[i - 1] + 1$, otherwise $g[i] = 1$.

Since $f[i]$ and $g[i]$ are only related to $f[i - 1]$ and $g[i - 1]$, two variables can be used instead of arrays.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 arr"]) --> A["初始化上升长 f=1, 下降长 g=1, ans=1"]
    A --> B["遍历 i = 1..n-1 比较 arr[i-1] 与 arr[i]"]
    B --> C{"arr[i-1] 与 arr[i] 大小关系?"}
    C -->|"上升"| D["新 f = g + 1, 新 g = 1"]
    C -->|"下降"| E["新 g = f + 1, 新 f = 1"]
    C -->|"相等"| F["f 与 g 均重置为 1"]
    D --> G["更新 ans = max(ans, f, g)"]
    E --> G
    F --> G
    G --> Z(["遍历结束返回最长长度 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[978 Longest Turbulent Subarray.js](./978%20Longest%20Turbulent%20Subarray.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/longest-turbulent-subarray/description/
 */

/**
 * @param {number[]} arr
 * @return {number}
 */
function maxTurbulenceSize(arr) {
    let f = 1;
    let g = 1;
    let ans = 1;
    for(let i = 1; i < arr.length; ++i){
        const ff = arr[i - 1] < arr[i] ? g + 1 : 1;
        const gg = arr[i - 1] > arr[i] ? f + 1 : 1;
        f = ff;
        g = gg;
        ans = Math.max(ans, f, g);
    }
    return ans;
}
```

### Go

> 源码：[978 Longest Turbulent Subarray.go](./978%20Longest%20Turbulent%20Subarray.go)

```go
// @desc see:https://leetcode.com/problems/longest-turbulent-subarray/description/

func maxTurbulenceSize(arr []int) int {
	ans, f, g := 1, 1, 1
	for i, x := range arr[1:] {
		ff, gg := 1, 1
		if arr[i] < x {
			ff = g + 1
		}
		if arr[i] > x {
			gg = f + 1
		}
		f, g = ff, gg
		ans = max(ans, max(f, g))
	}
	return ans
}
```

### Rust

> 源码：[978 Longest Turbulent Subarray.rs](./978%20Longest%20Turbulent%20Subarray.rs)

```rust
// @desc see:https://leetcode.com/problems/longest-turbulent-subarray/description/

impl Solution {
    pub fn max_turbulence_size(arr: Vec<i32>) -> i32 {
        let mut ans = 1;
        let mut f = 1;
        let mut g = 1;

        for i in 1..arr.len() {
            let ff = if arr[i - 1] < arr[i] { g + 1 } else { 1 };
            let gg = if arr[i - 1] > arr[i] { f + 1 } else { 1 };
            f = ff;
            g = gg;
            ans = ans.max(f.max(g));
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #978](https://leetcode.cn/problems/longest-turbulent-subarray/description/) · [LeetCode #978](https://leetcode.com/problems/longest-turbulent-subarray/description/)。
