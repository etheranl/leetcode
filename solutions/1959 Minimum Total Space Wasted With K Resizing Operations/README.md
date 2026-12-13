# [1959. K 次调整数组大小浪费的最小总空间 (Minimum Total Space Wasted With K Resizing Operations)](https://leetcode.cn/problems/minimum-total-space-wasted-with-k-resizing-operations/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-total-space-wasted-with-k-resizing-operations/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-total-space-wasted-with-k-resizing-operations/description/) | 源码：[JavaScript](./1959%20Minimum%20Total%20Space%20Wasted%20With%20K%20Resizing%20Operations.js) · [Go](./1959%20Minimum%20Total%20Space%20Wasted%20With%20K%20Resizing%20Operations.go) · [Rust](./1959%20Minimum%20Total%20Space%20Wasted%20With%20K%20Resizing%20Operations.rs)

## 题目描述

<p>你正在设计一个动态数组。给你一个下标从 <strong>0</strong>&nbsp;开始的整数数组&nbsp;<code>nums</code>&nbsp;，其中&nbsp;<code>nums[i]</code>&nbsp;是&nbsp;<code>i</code>&nbsp;时刻数组中的元素数目。除此以外，你还有一个整数 <code>k</code>&nbsp;，表示你可以 <strong>调整</strong>&nbsp;数组大小的 <strong>最多</strong>&nbsp;次数（每次都可以调整成 <strong>任意</strong>&nbsp;大小）。</p>

<p><code>t</code>&nbsp;时刻数组的大小&nbsp;<code>size<sub>t</sub></code>&nbsp;必须大于等于&nbsp;<code>nums[t]</code>&nbsp;，因为数组需要有足够的空间容纳所有元素。<code>t</code>&nbsp;时刻 <strong>浪费的空间</strong>&nbsp;为&nbsp;<code>size<sub>t</sub> - nums[t]</code>&nbsp;，<strong>总</strong>&nbsp;浪费空间为满足&nbsp;<code>0 &lt;= t &lt; nums.length</code>&nbsp;的每一个时刻&nbsp;<code>t</code>&nbsp;浪费的空间&nbsp;<strong>之和</strong>&nbsp;。</p>

<p>在调整数组大小不超过 <code>k</code>&nbsp;次的前提下，请你返回 <strong>最小总浪费空间</strong>&nbsp;。</p>

<p><strong>注意：</strong>数组最开始时可以为&nbsp;<strong>任意大小</strong>&nbsp;，且&nbsp;<strong>不计入</strong>&nbsp;调整大小的操作次数。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>nums = [10,20], k = 0
<b>输出：</b>10
<b>解释：</b>size = [20,20].
我们可以让数组初始大小为 20 。
总浪费空间为 (20 - 10) + (20 - 20) = 10 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>nums = [10,20,30], k = 1
<b>输出：</b>10
<b>解释：</b>size = [20,20,30].
我们可以让数组初始大小为 20 ，然后时刻 2 调整大小为 30 。
总浪费空间为 (20 - 10) + (20 - 20) + (30 - 30) = 10 。
</pre>

<p><strong>示例 3：</strong></p>

<pre><b>输入：</b>nums = [10,20,15,30,20], k = 2
<b>输出：</b>15
<b>解释：</b>size = [10,20,20,30,30].
我们可以让数组初始大小为 10 ，时刻 1 调整大小为 20 ，时刻 3 调整大小为 30 。
总浪费空间为 (10 - 10) + (20 - 20) + (20 - 15) + (30 - 30) + (30 - 20) = 15 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 200</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>6</sup></code></li>
	<li><code>0 &lt;= k &lt;= nums.length - 1</code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> $k$ 次改容量等价于把数组切成 $k+1$ 段，每段浪费为「段内最大值乘长度减元素和」。枚举所有切法为指数级， $n\le 200$ 可用区间 DP。
>
> 先 $O(n^2)$ 预处理每段浪费 $g[i][j]$，再令 $f[i][j]$ 为前 $i$ 个元素分成 $j$ 段的最小浪费，枚举上一段终点转移。
>
> 答案 $f[n][k+1]$。

题目等价于我们将数组 $\textit{nums}$ 分成 $k + 1$ 段，那么每一段的浪费空间为该段的最大值乘以该段的长度减去该段的元素之和。我们累加每一段的浪费空间，即可得到总浪费空间。我们将 $k$ 加 $1$，那么就相当于将数组分成 $k$ 段。

因此，我们定义数组 $g[i][j]$ 表示 $\textit{nums}[i..j]$ 的最大值乘以 $\textit{nums}[i..j]$ 的长度减去 $\textit{nums}[i..j]$ 的元素之和。我们在 $[0, n)$ 的范围内枚举 $i$，在 $[i, n)$ 的范围内枚举 $j$，用一个变量 $s$ 维护 $\textit{nums}[i..j]$ 的元素之和，用一个变量 $mx$ 维护 $\textit{nums}[i..j]$ 的最大值，那么我们可以得到：

$$
g[i][j] = mx \times (j - i + 1) - s
$$

接下来，我们定义 $f[i][j]$ 表示前 $i$ 个元素分成 $j$ 段的最小浪费空间。我们初始化 $f[0][0] = 0$，其余位置初始化为无穷大。我们在 $[1, n]$ 的范围内枚举 $i$，在 $[1, k]$ 的范围内枚举 $j$，然后我们枚举前 $j - 1$ 段的最后一个元素 $h$，那么有：

$$
f[i][j] = \min(f[i][j], \
f[h][j - 1] + g[h][i - 1])
$$

最终答案为 $f[n][k]$。

时间复杂度 $O(n^2k)$，空间复杂度 $O(n(n + k))$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> $k$ resizes split the array into $k+1$ segments; each wastes $\textit{max}\cdot\textit{len}-\textit{sum}$. Exponential cuts are replaced by DP since $n\le 200$.
>
> Precompute every segment waste $g[i][j]$ in $O(n^2)$, then let $f[i][j]$ be the min waste of the first $i$ elements in $j$ segments, enumerating the previous cut.
>
> The answer is $f[n][k+1]$.

The problem is equivalent to dividing the array $\textit{nums}$ into $k + 1$ segments. The wasted space for each segment is the maximum value of that segment multiplied by the length of the segment minus the sum of the elements in that segment. By summing the wasted space of each segment, we get the total wasted space. By adding 1 to $k$, we are effectively dividing the array into $k$ segments.

Therefore, we define an array $g[i][j]$ to represent the wasted space for the segment $\textit{nums}[i..j]$, which is the maximum value of $\textit{nums}[i..j]$ multiplied by the length of $\textit{nums}[i..j]$ minus the sum of the elements in $\textit{nums}[i..j]$. We iterate over $i$ in the range $[0, n)$ and $j$ in the range $[i, n)$, using a variable $s$ to maintain the sum of the elements in $\textit{nums}[i..j]$ and a variable $mx$ to maintain the maximum value of $\textit{nums}[i..j]$. Then we can get:

$$ g[i][j] = mx \times (j - i + 1) - s $$

Next, we define $f[i][j]$ to represent the minimum wasted space for dividing the first $i$ elements into $j$ segments. We initialize $f[0][0] = 0$ and the other positions to infinity. We iterate over $i$ in the range $[1, n]$ and $j$ in the range $[1, k]$, then we iterate over the last element $h$ of the previous $j - 1$ segments. Then we have:

$$ f[i][j] = \min(f[i][j], f[h][j - 1] + g[h][i - 1]) $$

The final answer is $f[n][k]$.

The time complexity is $O(n^2k)$, and the space complexity is $O(n(n + k))$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums 与调整次数 k"]) --> A["预处理区间浪费矩阵 g[i][j] = max×(j-i+1) - sum"]
    A --> B["令 f[i][c] 为前 i 个元素分 c 段的最小浪费，初始化为 +∞"]
    B --> C["枚举前 i 项、段数 c (1..k+1) 与上段终点 p"]
    C --> D["状态转移 f[i][c] = min(f[i][c], f[p][c-1] + g[p][i-1])"]
    D --> E{"全部状态转移完毕?"}
    E -->|"否"| C
    E -->|"是"| Z(["返回 f[n][k+1]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1959 Minimum Total Space Wasted With K Resizing Operations.js](./1959%20Minimum%20Total%20Space%20Wasted%20With%20K%20Resizing%20Operations.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-total-space-wasted-with-k-resizing-operations/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
function minSpaceWastedKResizing(nums, k) {
    k += 1;
    const n = nums.length;
    const g = Array.from({
        length: n
    }, ()=>Array(n).fill(0));
    for(let i = 0; i < n; i++){
        let s = 0, mx = 0;
        for(let j = i; j < n; j++){
            s += nums[j];
            mx = Math.max(mx, nums[j]);
            g[i][j] = mx * (j - i + 1) - s;
        }
    }
    const inf = Number.POSITIVE_INFINITY;
    const f = Array.from({
        length: n + 1
    }, ()=>Array(k + 1).fill(inf));
    f[0][0] = 0;
    for(let i = 1; i <= n; i++){
        for(let j = 1; j <= k; j++){
            for(let h = 0; h < i; h++){
                f[i][j] = Math.min(f[i][j], f[h][j - 1] + g[h][i - 1]);
            }
        }
    }
    return f[n][k];
}
```

### Go

> 源码：[1959 Minimum Total Space Wasted With K Resizing Operations.go](./1959%20Minimum%20Total%20Space%20Wasted%20With%20K%20Resizing%20Operations.go)

```go
// @desc see:https://leetcode.com/problems/minimum-total-space-wasted-with-k-resizing-operations/description/

func minSpaceWastedKResizing(nums []int, k int) int {
	k++
	n := len(nums)
	g := make([][]int, n)
	for i := range g {
		g[i] = make([]int, n)
	}
	for i := 0; i < n; i++ {
		s, mx := 0, 0
		for j := i; j < n; j++ {
			s += nums[j]
			mx = max(mx, nums[j])
			g[i][j] = mx*(j-i+1) - s
		}
	}
	f := make([][]int, n+1)
	inf := 0x3f3f3f3f
	for i := range f {
		f[i] = make([]int, k+1)
		for j := range f[i] {
			f[i][j] = inf
		}
	}
	f[0][0] = 0
	for i := 1; i <= n; i++ {
		for j := 1; j <= k; j++ {
			for h := 0; h < i; h++ {
				f[i][j] = min(f[i][j], f[h][j-1]+g[h][i-1])
			}
		}
	}
	return f[n][k]
}
```

### Rust

> 源码：[1959 Minimum Total Space Wasted With K Resizing Operations.rs](./1959%20Minimum%20Total%20Space%20Wasted%20With%20K%20Resizing%20Operations.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-total-space-wasted-with-k-resizing-operations/description/

impl Solution {
    pub fn min_space_wasted_k_resizing(nums: Vec<i32>, k: i32) -> i32 {
        let mut k = k + 1;
        let n = nums.len();
        let mut g = vec![vec![0; n]; n];

        for i in 0..n {
            let (mut s, mut mx) = (0, 0);
            for j in i..n {
                s += nums[j];
                mx = mx.max(nums[j]);
                g[i][j] = mx * (j as i32 - i as i32 + 1) - s;
            }
        }

        let inf = 0x3f3f3f3f;
        let mut f = vec![vec![inf; (k + 1) as usize]; n + 1];
        f[0][0] = 0;

        for i in 1..=n {
            for j in 1..=k as usize {
                for h in 0..i {
                    f[i][j] = f[i][j].min(f[h][j - 1] + g[h][i - 1]);
                }
            }
        }

        f[n][k as usize]
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1959](https://leetcode.cn/problems/minimum-total-space-wasted-with-k-resizing-operations/description/) · [LeetCode #1959](https://leetcode.com/problems/minimum-total-space-wasted-with-k-resizing-operations/description/)。
