# [1824. 最少侧跳次数 (Minimum Sideway Jumps)](https://leetcode.cn/problems/minimum-sideway-jumps/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-sideway-jumps/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-sideway-jumps/description/) | 源码：[JavaScript](./1824%20Minimum%20Sideway%20Jumps.js) · [Go](./1824%20Minimum%20Sideway%20Jumps.go) · [Rust](./1824%20Minimum%20Sideway%20Jumps.rs)

## 题目描述

<p>给你一个长度为 <code>n</code> 的 <strong>3 跑道道路</strong> ，它总共包含 <code>n + 1</code> 个 <strong>点</strong> ，编号为 <code>0</code> 到 <code>n</code> 。一只青蛙从 <code>0</code> 号点第二条跑道 <strong>出发</strong> ，它想要跳到点 <code>n</code> 处。然而道路上可能有一些障碍。</p>

<p>给你一个长度为 <code>n + 1</code> 的数组 <code>obstacles</code> ，其中 <code>obstacles[i]</code> （<b>取值范围从 0 到 3</b>）表示在点 <code>i</code> 处的 <code>obstacles[i]</code> 跑道上有一个障碍。如果 <code>obstacles[i] == 0</code> ，那么点 <code>i</code> 处没有障碍。任何一个点的三条跑道中 <strong>最多有一个</strong> 障碍。</p>

<ul>
	<li>比方说，如果 <code>obstacles[2] == 1</code> ，那么说明在点 2 处跑道 1 有障碍。</li>
</ul>

<p>这只青蛙从点 <code>i</code> 跳到点 <code>i + 1</code> 且跑道不变的前提是点 <code>i + 1</code> 的同一跑道上没有障碍。为了躲避障碍，这只青蛙也可以在 <strong>同一个</strong> 点处 <strong>侧跳</strong> 到 <strong>另外一条</strong> 跑道（这两条跑道可以不相邻），但前提是跳过去的跑道该点处没有障碍。</p>

<ul>
	<li>比方说，这只青蛙可以从点 3 处的跑道 3 跳到点 3 处的跑道 1 。</li>
</ul>

<p>这只青蛙从点 0 处跑道 <code>2</code> 出发，并想到达点 <code>n</code> 处的 <strong>任一跑道</strong> ，请你返回 <strong>最少侧跳次数</strong> 。</p>

<p><strong>注意</strong>：点 <code>0</code> 处和点 <code>n</code> 处的任一跑道都不会有障碍。</p>

<p> </p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/ic234-q3-ex1.png" style="width: 500px; height: 244px;" />
<pre>
<b>输入：</b>obstacles = [0,1,2,3,0]
<b>输出：</b>2 
<b>解释：</b>最优方案如上图箭头所示。总共有 2 次侧跳（红色箭头）。
注意，这只青蛙只有当侧跳时才可以跳过障碍（如上图点 2 处所示）。
</pre>

<p><strong>示例 2：</strong></p>
<img alt="" src="./images/ic234-q3-ex2.png" style="width: 500px; height: 196px;" />
<pre>
<b>输入：</b>obstacles = [0,1,1,3,3,0]
<b>输出：</b>0
<b>解释：</b>跑道 2 没有任何障碍，所以不需要任何侧跳。
</pre>

<p><strong>示例 3：</strong></p>
<img alt="" src="./images/ic234-q3-ex3.png" style="width: 500px; height: 196px;" />
<pre>
<b>输入：</b>obstacles = [0,2,1,0,3,0]
<b>输出：</b>2
<b>解释：</b>最优方案如上图所示。总共有 2 次侧跳。
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>obstacles.length == n + 1</code></li>
	<li><code>1 <= n <= 5 * 10<sup>5</sup></code></li>
	<li><code>0 <= obstacles[i] <= 3</code></li>
	<li><code>obstacles[0] == obstacles[n] == 0</code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 三条跑道上有障碍，只能在同一点侧跳，求到达终点的最少侧跳次数。若按位置与跑道搜索全部路径，状态虽为 $O(n)$，但若不记忆化会重复扩张。
>
> 定义 $f[j]$ 为当前点处于跑道 $j$ 的最少侧跳。有障碍的跑道置为无穷；其余跑道可沿原跑道前进，或先跳到当前点上花费最少的跑道再侧跳一次。滚动长度为 $3$ 的数组即可从起点推到终点。

我们定义 $f[i][j]$ 表示青蛙到达第 $i$ 个点，且处于第 $j$ 条跑道（下标从 $0$ 开始）的最小侧跳次数。

注意到青蛙起始位置处于第 $2$ 条跑道（题目这里下标从 $1$ 开始），因此 $f[0][1]$ 的值为 $0$，而 $f[0][0]$ 和 $f[0][2]$ 的值均为 $1$。答案为 $\min(f[n][0], f[n][1], f[n][2])$

对于 $i$ 从 $1$ 到 $n$ 的每个位置，我们可以枚举青蛙当前所处的跑道 $j$，如果 $\textit{obstacles}[i] = j + 1$，说明第 $j$ 条跑道上有障碍，此时 $f[i][j]$ 的值为正无穷；否则，青蛙可以选择不跳跃，此时 $f[i][j]$ 的值为 $f[i - 1][j]$，或者青蛙可以从其它跑道侧跳过来，此时 $f[i][j] = \min(f[i][j], \min(f[i][0], f[i][1], f[i][2]) + 1)$。

在代码实现上，我们可以将第一维空间优化掉，只用一个长度为 $3$ 的数组 $f$ 来维护。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为数组 $\textit{obstacles}$ 的长度。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> Three lanes have obstacles and we may only jump sideways at the same point. Searching every path without memoization repeats the $O(n)$ states.
>
> Let $f[j]$ be the fewest side jumps to be on lane $j$ at the current point. A blocked lane becomes infinity; otherwise we either stay or jump from the cheapest lane at this point. A length-$3$ array rolls from the start to the finish.

We define $f[i][j]$ as the minimum number of sidesteps for the frog to reach the $i$-th point and be on the $j$-th lane (index starts from $0$).

Note that the frog starts on the second lane (the problem index starts from $1$), so the value of $f[0][1]$ is $0$, and the values of $f[0][0]$ and $f[0][2]$ are both $1$. The answer is $\min(f[n][0], f[n][1], f[n][2])$.

For each position $i$ from $1$ to $n$, we can enumerate the current lane $j$ of the frog. If $\textit{obstacles}[i] = j + 1$, it means that there is an obstacle on the $j$-th lane, and the value of $f[i][j]$ is infinity. Otherwise, the frog can choose not to jump, in which case the value of $f[i][j]$ is $f[i - 1][j]$, or the frog can sidestep from other lanes, in which case $f[i][j] = \min(f[i][j], \min(f[i][0], f[i][1], f[i][2]) + 1)$.

In the code implementation, we can optimize the first dimension of space and only use an array $f$ of length $3$ for maintenance.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{obstacles}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["初始化 DP 数组 f = [1, 0, 1]"]) --> A["遍历位置 i = 1..n"]
    A --> B["障碍跑道状态置为 ∞"]
    B --> C["求当前最小花费 x = min(f) + 1"]
    C --> D["无障碍跑道 j 更新 f[j] = min(f[j], x)"]
    D --> A
    A -->|"到达终点"| Z(["返回 min(f)"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1824 Minimum Sideway Jumps.js](./1824%20Minimum%20Sideway%20Jumps.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-sideway-jumps/description/
 */

/**
 * @param {number[]} obstacles
 * @return {number}
 */
function minSideJumps(obstacles) {
    const inf = 1 << 30;
    const f = [
        1,
        0,
        1
    ];
    for(let i = 1; i < obstacles.length; ++i){
        for(let j = 0; j < 3; ++j){
            if (obstacles[i] == j + 1) {
                f[j] = inf;
                break;
            }
        }
        const x = Math.min(...f) + 1;
        for(let j = 0; j < 3; ++j){
            if (obstacles[i] != j + 1) {
                f[j] = Math.min(f[j], x);
            }
        }
    }
    return Math.min(...f);
}
```

### Go

> 源码：[1824 Minimum Sideway Jumps.go](./1824%20Minimum%20Sideway%20Jumps.go)

```go
// @desc see:https://leetcode.com/problems/minimum-sideway-jumps/description/

func minSideJumps(obstacles []int) int {
	f := [3]int{1, 0, 1}
	const inf = 1 << 30
	for _, v := range obstacles[1:] {
		for j := 0; j < 3; j++ {
			if v == j+1 {
				f[j] = inf
				break
			}
		}
		x := min(f[0], min(f[1], f[2])) + 1
		for j := 0; j < 3; j++ {
			if v != j+1 {
				f[j] = min(f[j], x)
			}
		}
	}
	return min(f[0], min(f[1], f[2]))
}
```

### Rust

> 源码：[1824 Minimum Sideway Jumps.rs](./1824%20Minimum%20Sideway%20Jumps.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-sideway-jumps/description/

impl Solution {
    pub fn min_side_jumps(obstacles: Vec<i32>) -> i32 {
        const INVALID: u32 = u32::MAX / 2;

        let mut cache = (INVALID, 0, INVALID);

        for state in obstacles {
            cache = match state {
                0 => (
                    cache.0.min(cache.1.min(cache.2) + 1),
                    cache.1.min(cache.0.min(cache.2) + 1),
                    cache.2.min(cache.0.min(cache.1) + 1),
                ),
                1 => (INVALID, cache.1.min(cache.2 + 1), cache.2.min(cache.1 + 1)),
                2 => (cache.0.min(cache.2 + 1), INVALID, cache.2.min(cache.0 + 1)),
                _ => (cache.0.min(cache.1 + 1), cache.1.min(cache.0 + 1), INVALID),
            };
        }

        cache.0.min(cache.1).min(cache.2) as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1824](https://leetcode.cn/problems/minimum-sideway-jumps/description/) · [LeetCode #1824](https://leetcode.com/problems/minimum-sideway-jumps/description/)。
