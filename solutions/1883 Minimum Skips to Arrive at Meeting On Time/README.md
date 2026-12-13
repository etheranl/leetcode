# [1883. 准时抵达会议现场的最小跳过休息次数 (Minimum Skips to Arrive at Meeting On Time)](https://leetcode.cn/problems/minimum-skips-to-arrive-at-meeting-on-time/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-skips-to-arrive-at-meeting-on-time/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-skips-to-arrive-at-meeting-on-time/description/) | 源码：[JavaScript](./1883%20Minimum%20Skips%20to%20Arrive%20at%20Meeting%20On%20Time.js) · [Go](./1883%20Minimum%20Skips%20to%20Arrive%20at%20Meeting%20On%20Time.go) · [Rust](./1883%20Minimum%20Skips%20to%20Arrive%20at%20Meeting%20On%20Time.rs)

## 题目描述

<p>给你一个整数 <code>hoursBefore</code> ，表示你要前往会议所剩下的可用小时数。要想成功抵达会议现场，你必须途经 <code>n</code> 条道路。道路的长度用一个长度为 <code>n</code> 的整数数组 <code>dist</code> 表示，其中 <code>dist[i]</code> 表示第 <code>i</code> 条道路的长度（单位：<strong>千米</strong>）。另给你一个整数 <code>speed</code> ，表示你在道路上前进的速度（单位：<strong>千米每小时</strong>）。</p>

<p>当你通过第 <code>i</code> 条路之后，就必须休息并等待，直到 <strong>下一个整数小时</strong> 才能开始继续通过下一条道路。注意：你不需要在通过最后一条道路后休息，因为那时你已经抵达会议现场。</p>

<ul>
	<li>例如，如果你通过一条道路用去 <code>1.4</code> 小时，那你必须停下来等待，到 <code>2</code> 小时才可以继续通过下一条道路。如果通过一条道路恰好用去 <code>2</code> 小时，就无需等待，可以直接继续。</li>
</ul>

<p>然而，为了能准时到达，你可以选择 <strong>跳过</strong> 一些路的休息时间，这意味着你不必等待下一个整数小时。注意，这意味着与不跳过任何休息时间相比，你可能在不同时刻到达接下来的道路。</p>

<ul>
	<li>例如，假设通过第 <code>1</code> 条道路用去 <code>1.4</code> 小时，且通过第 <code>2</code> 条道路用去 <code>0.6</code> 小时。跳过第 <code>1</code> 条道路的休息时间意味着你将会在恰好 <code>2</code> 小时完成通过第 <code>2</code> 条道路，且你能够立即开始通过第 <code>3</code> 条道路。</li>
</ul>

<p>返回准时抵达会议现场所需要的 <strong>最小跳过次数</strong> ，如果 <strong>无法准时参会</strong> ，返回 <code>-1</code> 。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>dist = [1,3,2], speed = 4, hoursBefore = 2
<strong>输出：</strong>1
<strong>解释：</strong>
不跳过任何休息时间，你将用 (1/4 + 3/4) + (3/4 + 1/4) + (2/4) = 2.5 小时才能抵达会议现场。
可以跳过第 1 次休息时间，共用 ((1/4 + <strong>0</strong>) + (3/4 + 0)) + (2/4) = 1.5 小时抵达会议现场。
注意，第 2 次休息时间缩短为 0 ，由于跳过第 1 次休息时间，你是在整数小时处完成通过第 2 条道路。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>dist = [7,3,5,5], speed = 2, hoursBefore = 10
<strong>输出：</strong>2
<strong>解释：</strong>
不跳过任何休息时间，你将用 (7/2 + 1/2) + (3/2 + 1/2) + (5/2 + 1/2) + (5/2) = 11.5 小时才能抵达会议现场。
可以跳过第 1 次和第 3 次休息时间，共用 ((7/2 + <strong>0</strong>) + (3/2 + 0)) + ((5/2 + <strong>0</strong>) + (5/2)) = 10 小时抵达会议现场。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>dist = [7,3,5,5], speed = 1, hoursBefore = 10
<strong>输出：</strong>-1
<strong>解释：</strong>即使跳过所有的休息时间，也无法准时参加会议。
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == dist.length</code></li>
	<li><code>1 <= n <= 1000</code></li>
	<li><code>1 <= dist[i] <= 10<sup>5</sup></code></li>
	<li><code>1 <= speed <= 10<sup>6</sup></code></li>
	<li><code>1 <= hoursBefore <= 10<sup>7</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 除最后一段外，每走完一条路若未整点则向上取整休息。可跳过若干次休息，求最少跳过次数使总时间不超过 $\textit{hoursBefore}$。枚举跳过哪些路为指数级。
>
> $f[i][j]$ 为走完前 $i$ 条路且跳过 $j$ 次的最短用时：不跳则对 $f[i-1][j]+d_i/s$ 向上取整，跳则直接累加。浮点取整用 $\textit{eps}$ 修正。从 $j=0$ 起找第一个不超过时限的 $j$。

我们定义 $f[i][j]$ 表示考虑前 $i$ 条道路，恰好跳过 $j$ 次休息时间的最短用时。初始时 $f[0][0]=0$，其余 $f[i][j]=\infty$。

由于我们可以选择跳过或者不跳过第 $i$ 条道路的休息时间，因此我们可以列出状态转移方程：

$$
f[i][j]=\min\left\{\begin{aligned} \lceil f[i-1][j]+\frac{d_i}{s}\rceil & \text{不跳过第 } i \text{ 条道路的休息时间} \\ f[i-1][j-1]+\frac{d_i}{s} & \text{跳过第 } i \text{ 条道路的休息时间} \end{aligned}\right.
$$

其中 $\lceil x\rceil$ 表示将 $x$ 向上取整。需要注意的是，由于我们需要保证恰好跳过 $j$ 次休息时间，因此我们必须有 $j\le i$；另外，如果 $j=0$，不能跳过任何休息时间。

由于浮点数运算以及向上取整运算可能会带来精度误差，因此我们引入一个常量 $\textit{eps} = 10^{-8}$ 表示一个极小的正实数，在浮点数取整前先减去 $\textit{eps}$，最后在比较 $f[n][j]$ 和 $\textit{hoursBefore}$ 时，需要加上 $\textit{eps}$。

时间复杂度 $O(n^2)$，空间复杂度 $O(n^2)$。其中 $n$ 是道路的数量。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> Except the last road, finishing off an integer hour forces a wait. We may skip some waits and want the fewest skips to finish by $\textit{hoursBefore}$. Choosing a subset of roads is exponential.
>
> $f[i][j]$ is the earliest time after $i$ roads and $j$ skips: without a skip we ceil $f[i-1][j]+d_i/s$; with a skip we add the raw time. An $\textit{eps}$ guards floating-point ceil. The smallest $j$ with $f[n][j]$ within the limit is the answer.

We define $f[i][j]$ as the shortest time considering the first $i$ roads and exactly skipping $j$ rest times. Initially, $f[0][0]=0$, and the rest $f[i][j]=\infty$.

Since we can choose to skip or not skip the rest time of the $i$-th road, we can list the state transition equation:

$$
f[i][j]=\min\left\{\begin{aligned} \lceil f[i-1][j]+\frac{d_i}{s}\rceil & \text{Do not skip the rest time of the } i \text{-th road} \\ f[i-1][j-1]+\frac{d_i}{s} & \text{Skip the rest time of the } i \text{-th road} \end{aligned}\right.
$$

Where $\lceil x\rceil$ represents rounding $x$ up. It should be noted that since we need to ensure that exactly $j$ rest times are skipped, we must have $j\le i$; moreover, if $j=0$, no rest time can be skipped.

Due to the possible precision error brought by floating-point operations and rounding up, we introduce a constant $\textit{eps} = 10^{-8}$ to represent a very small positive real number. We subtract $\textit{eps}$ before rounding the floating-point number, and finally, when comparing $f[n][j]$ and $\textit{hoursBefore}$, we need to add $\textit{eps}$.

The time complexity is $O(n^2)$, and the space complexity is $O(n^2)$, where $n$ is the number of roads.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["初始化 f[n+1][n+1] = ∞, f[0][0] = 0"]) --> A["枚举路段 i = 1..n 与跳过次数 j = 0..i"]
    A --> B["不跳过(j 小于 i): ceil(f[i-1][j] + dist[i-1]/speed - eps)"]
    A --> C["跳过(j 大于 0): f[i-1][j-1] + dist[i-1]/speed"]
    B --> D["取二者最小值更新 f[i][j]"]
    C --> D
    D --> A
    A -->|"DP 完成"| E["找首个满足 f[n][j] ≤ hoursBefore + eps 的 j"]
    E --> Z(["返回该最小 j, 若无则返回 -1"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1883 Minimum Skips to Arrive at Meeting On Time.js](./1883%20Minimum%20Skips%20to%20Arrive%20at%20Meeting%20On%20Time.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-skips-to-arrive-at-meeting-on-time/description/
 */

/**
 * @param {number[]} dist
 * @param {number} speed
 * @param {number} hoursBefore
 * @return {number}
 */
function minSkips(dist, speed, hoursBefore) {
    const n = dist.length;
    const f = Array.from({
        length: n + 1
    }, ()=>Array.from({
            length: n + 1
        }, ()=>Infinity));
    f[0][0] = 0;
    const eps = 1e-8;
    for(let i = 1; i <= n; ++i){
        for(let j = 0; j <= i; ++j){
            if (j < i) {
                f[i][j] = Math.min(f[i][j], Math.ceil(f[i - 1][j] + dist[i - 1] / speed - eps));
            }
            if (j) {
                f[i][j] = Math.min(f[i][j], f[i - 1][j - 1] + dist[i - 1] / speed);
            }
        }
    }
    for(let j = 0; j <= n; ++j){
        if (f[n][j] <= hoursBefore + eps) {
            return j;
        }
    }
    return -1;
}
```

### Go

> 源码：[1883 Minimum Skips to Arrive at Meeting On Time.go](./1883%20Minimum%20Skips%20to%20Arrive%20at%20Meeting%20On%20Time.go)

```go
// @desc see:https://leetcode.com/problems/minimum-skips-to-arrive-at-meeting-on-time/description/

func minSkips(dist []int, speed int, hoursBefore int) int {
	n := len(dist)
	f := make([][]float64, n+1)
	for i := range f {
		f[i] = make([]float64, n+1)
		for j := range f[i] {
			f[i][j] = 1e20
		}
	}
	f[0][0] = 0
	eps := 1e-8
	for i := 1; i <= n; i++ {
		for j := 0; j <= i; j++ {
			if j < i {
				f[i][j] = math.Min(f[i][j], math.Ceil(f[i-1][j]+float64(dist[i-1])/float64(speed)-eps))
			}
			if j > 0 {
				f[i][j] = math.Min(f[i][j], f[i-1][j-1]+float64(dist[i-1])/float64(speed))
			}
		}
	}
	for j := 0; j <= n; j++ {
		if f[n][j] <= float64(hoursBefore) {
			return j
		}
	}
	return -1
}
```

### Rust

> 源码：[1883 Minimum Skips to Arrive at Meeting On Time.rs](./1883%20Minimum%20Skips%20to%20Arrive%20at%20Meeting%20On%20Time.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-skips-to-arrive-at-meeting-on-time/description/

use std::mem;
use std::num::NonZeroU32;

impl Solution {
    fn make_whole(mut x: u32, base: NonZeroU32) -> u32 {
        x += base.get() - 1;

        x - x % base
    }

    pub fn min_skips(dist: Vec<i32>, speed: i32, hours_before: i32) -> i32 {
        let dist = dist.into_iter().map(i32::cast_unsigned).collect::<Vec<_>>();
        let speed = NonZeroU32::new(speed.cast_unsigned()).unwrap();
        let hours_before = hours_before.cast_unsigned();

        speed.get().checked_mul(hours_before).map_or(0, |scaled_hours_before| {
            let n = dist.len();
            let mut cache = vec![0; n].into_boxed_slice();

            for &road in &dist {
                let mut top_left = u32::MAX;

                for target in &mut *cache {
                    top_left = mem::replace(target, Self::make_whole(*target, speed).min(top_left) + road);
                }
            }

            let i = cache.partition_point(|&x| x > scaled_hours_before);

            if i == n { -1 } else { i as _ }
        })
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1883](https://leetcode.cn/problems/minimum-skips-to-arrive-at-meeting-on-time/description/) · [LeetCode #1883](https://leetcode.com/problems/minimum-skips-to-arrive-at-meeting-on-time/description/)。
