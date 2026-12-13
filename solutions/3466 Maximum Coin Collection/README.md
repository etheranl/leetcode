# [3466. 最大硬币收集量 (Maximum Coin Collection ) 🔒](https://leetcode.cn/problems/maximum-coin-collection/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-coin-collection/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-coin-collection/description/) | 源码：[JavaScript](./3466%20Maximum%20Coin%20Collection.js) · [Go](./3466%20Maximum%20Coin%20Collection.go) · [Rust](./3466%20Maximum%20Coin%20Collection.rs)

## 题目描述

<p>马里奥在双车道高速公路上行驶，每英里都有硬币。给定两个整数数组，<code>lane1</code> 和&nbsp;<code>lane2</code>，其中第&nbsp;<code>i</code>&nbsp;个下标的值表示他在车道上处于第&nbsp;<code>i</code>&nbsp;英里时获得或失去的硬币数量。</p>

<ul>
	<li>如果马里奥在车道 1 上处于&nbsp;<code>i</code> 英里处，并且&nbsp;<code>lane1[i] &gt; 0</code>，马里奥获得&nbsp;<code>lane1[i]</code> 硬币。</li>
	<li>如果马里奥在车道 1 上处于&nbsp;<code>i</code>&nbsp;英里处，并且&nbsp;<code>lane1[i] &lt; 0</code>，马里奥支付通行费并失去&nbsp;<code>abs(lane1[i])</code>&nbsp;个硬币。</li>
	<li>规则同样对&nbsp;<code>lane2</code>&nbsp;适用。</li>
</ul>

<p>马里奥可以在任何地方进入高速公路，并在行驶 <strong>至少</strong> 一英里后随时退出。马里奥总是从 1 号车道进入高速公路，但 <strong>最多</strong> 可以换道 2 次。</p>

<p><strong>换道</strong>&nbsp;是指马里奥从车道 1 换到车道 2，反之亦然。</p>

<p>返回马里奥在进行&nbsp;<strong>最多 2 次换道</strong>&nbsp;后&nbsp;<strong>最多</strong>&nbsp;可以获得的硬币数。</p>

<p><strong>注意：</strong>马里奥可以在进入高速公路或退出高速公路之前立即切换车道。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>lane1 = [1,-2,-10,3], lane2 = [-5,10,0,1]</span></p>

<p><span class="example-io"><b>输出：</b>14</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>马里奥在车道 1 上行驶了第 1 英里。</li>
	<li>接着，他切换到车道 2 并继续行驶 2 英里。</li>
	<li>最后 1 英里他切换回了车道 1。</li>
</ul>

<p>马里奥收集了&nbsp;<code>1 + 10 + 0 + 3 = 14</code> 硬币。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>lane1 = [1,-1,-1,-1], lane2 = [0,3,4,-5]</span></p>

<p><span class="example-io"><b>输出：</b>8</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>马里奥从 0 英里处进入车道 1 并行驶了 1 英里。</li>
	<li>接着，他切换到车道 2 并继续行驶了 2 英里。他在 3 英里处离开高速公路。</li>
</ul>

<p>他总共收集了&nbsp;<code>1 + 3 + 4 = 8</code> 硬币。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>lane1 = [-5,-4,-3], lane2 = [-1,2,3]</span></p>

<p><span class="example-io"><b>输出：</b>5</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>马里奥从 1 英里处进入并立即切换到车道 2。他全程保持在这根车道上。</li>
</ul>

<p>他总共收集了&nbsp;<code>2 + 3 = 5</code>&nbsp;硬币。</p>
</div>

<p><strong class="example">示例 4：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>lane1 = [-3,-3,-3], lane2 = [9,-2,4]</span></p>

<p><b>输出：</b>11</p>

<p><strong>解释：</strong></p>

<ul>
	<li>马里奥从高速公路的开头进入并立即切换到车道 2。他全程保持在这根车道上。</li>
</ul>

<p>他总共获得了&nbsp;<code>9 + (-2) + 4 = 11</code> 硬币。</p>
</div>

<p><strong class="example">示例 5：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>lane1 = [-10], lane2 = [-2]</span></p>

<p><span class="example-io"><b>输出：</b>-2</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>由于马里奥必须在高速公路上行驶至少 1 英里，他只在车道 2 上行驶了 1 英里。</li>
</ul>

<p>他总共获得了 -2 硬币。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= lane1.length == lane2.length &lt;= 10<sup>5</sup></code></li>
	<li><code>-10<sup>9</sup> &lt;= lane1[i], lane2[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：记忆化搜索

> **思考**
>
> 两条车道，至多换道两次，可从任意位置起步并随时离开。 $n\le 10^5$，枚举路径不可行。
>
> 状态需记住位置、所在车道与剩余换道次数；起步位置在外层枚举，避免把「尚未上路」写进状态。
>
> $\textit{dfs}(i,j,k)$ 可停在当前格、继续同道，或消耗一次换道（先走再换 / 原地换）。对每个起点取 $\textit{dfs}(i,0,2)$ 的最大。

我们设计一个函数 $\textit{dfs}(i, j, k)$，表示 Mario 从第 $i$ 个位置开始，当前在第 $j$ 条车道上，还可以换道 $k$ 次的情况下，最多可以获得的硬币数。那么答案就是对于所有的 $i$，取 $\textit{dfs}(i, 0, 2)$ 的最大值。

函数 $\textit{dfs}(i, j, k)$ 的计算方式如下：

- 如果 $i \geq n$，表示已经走到了终点，返回 0；
- 如果不变道，当前可以行驶 1 英里，然后驶出，或者继续行驶，取两者中的最大值，即 $\max(x, \textit{dfs}(i + 1, j, k) + x)$；
- 如果可以变道，有两种选择，一种是行驶 1 英里，然后变道，另一种是直接变道，取这两种情况的最大值，即 $\max(\textit{dfs}(i + 1, j \oplus 1, k - 1) + x, \textit{dfs}(i, j \oplus 1, k - 1))$。
- 其中 $x$ 表示当前位置的硬币数。

为了避免重复计算，我们使用记忆化搜索的方法，将已经计算过的结果保存下来。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 表示车道的长度。

## Solution Explanation (English)

### Solution 1: Memoized Search

> **Thinking**
>
> Two lanes, at most two switches, start anywhere and exit anytime. $n\le 10^5$ forbids listing paths.
>
> A state stores the index, the lane, and remaining switches. The start index is enumerated outside so “not yet entered” is not a state.
>
> $\textit{dfs}(i,j,k)$ may stop here, continue on the same lane, or spend a switch (after a step or in place). The answer is the max of $\textit{dfs}(i,0,2)$ over starts.

We design a function $\textit{dfs}(i, j, k)$, which represents the maximum number of coins Mario can collect starting from position $i$, currently on lane $j$, with $k$ lane changes remaining. The answer is the maximum value of $\textit{dfs}(i, 0, 2)$ for all $i$.

The function $\textit{dfs}(i, j, k)$ is calculated as follows:

- If $i \geq n$, it means Mario has reached the end, return 0;
- If no lane change is made, Mario can drive 1 mile, then exit, or continue driving, taking the maximum of the two, i.e., $\max(x, \textit{dfs}(i + 1, j, k) + x)$;
- If a lane change is possible, there are two choices: drive 1 mile and then change lanes, or change lanes directly, taking the maximum of these two cases, i.e., $\max(\textit{dfs}(i + 1, j \oplus 1, k - 1) + x, \textit{dfs}(i, j \oplus 1, k - 1))$.
- Where $x$ represents the number of coins at the current position.

To avoid repeated calculations, we use memoized search to store the results that have already been computed.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ represents the length of the lanes.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入两条车道 lane1、lane2"]) --> A["定义状态 f[i][j][k] 表示位置 i、车道 j、剩 k 次换道"]
    A --> B["枚举任意位置与车道作为合法起步点"]
    B --> C["转移选原地停止、沿当前车道前进或消耗换道次数"]
    C --> D["记忆化记录各状态最大收益"]
    D --> Z(["返回全局最大硬币收集量"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3466 Maximum Coin Collection.js](./3466%20Maximum%20Coin%20Collection.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-coin-collection/description/
 */

function maxCoins(lane1, lane2) {
    const n = lane1.length;
    const NEG_INF = -1e18;
    const f = Array.from({
        length: n
    }, ()=>Array.from({
            length: 2
        }, ()=>Array(3).fill(NEG_INF)));
    const dfs = (dfs, i, j, k)=>{
        if (i >= n) {
            return 0;
        }
        if (f[i][j][k] !== NEG_INF) {
            return f[i][j][k];
        }
        const x = j === 0 ? lane1[i] : lane2[i];
        let ans = Math.max(x, dfs(dfs, i + 1, j, k) + x);
        if (k > 0) {
            ans = Math.max(ans, dfs(dfs, i + 1, j ^ 1, k - 1) + x);
            ans = Math.max(ans, dfs(dfs, i, j ^ 1, k - 1));
        }
        f[i][j][k] = ans;
        return ans;
    };
    let ans = NEG_INF;
    for(let i = 0; i < n; ++i){
        ans = Math.max(ans, dfs(dfs, i, 0, 2));
    }
    return ans;
}
```

### Go

> 源码：[3466 Maximum Coin Collection.go](./3466%20Maximum%20Coin%20Collection.go)

```go
// @desc see:https://leetcode.com/problems/maximum-coin-collection/description/

func maxCoins(lane1 []int, lane2 []int) int64 {
	n := len(lane1)
	f := make([][2][3]int64, n)
	for i := range f {
		for j := range f[i] {
			for k := range f[i][j] {
				f[i][j][k] = -1
			}
		}
	}
	var dfs func(int, int, int) int64
	dfs = func(i, j, k int) int64 {
		if i >= n {
			return 0
		}
		if f[i][j][k] != -1 {
			return f[i][j][k]
		}
		x := int64(lane1[i])
		if j == 1 {
			x = int64(lane2[i])
		}
		ans := max(x, dfs(i+1, j, k)+x)
		if k > 0 {
			ans = max(ans, dfs(i+1, j^1, k-1)+x)
			ans = max(ans, dfs(i, j^1, k-1))
		}
		f[i][j][k] = ans
		return ans
	}
	ans := int64(-1e18)
	for i := range lane1 {
		ans = max(ans, dfs(i, 0, 2))
	}
	return ans
}
```

### Rust

> 源码：[3466 Maximum Coin Collection.rs](./3466%20Maximum%20Coin%20Collection.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-coin-collection/description/

impl Solution {
    pub fn max_coins(lane1: Vec<i32>, lane2: Vec<i32>) -> i64 {
        let n = lane1.len();
        let mut f = vec![[[i64::MIN; 3]; 2]; n];

        fn dfs(
            i: usize,
            j: usize,
            k: usize,
            lane1: &[i32],
            lane2: &[i32],
            f: &mut [[[i64; 3]; 2]],
        ) -> i64 {
            if i >= lane1.len() {
                return 0;
            }
            if f[i][j][k] != i64::MIN {
                return f[i][j][k];
            }
            let x = if j == 0 {
                lane1[i] as i64
            } else {
                lane2[i] as i64
            };
            let mut ans = x.max(dfs(i + 1, j, k, lane1, lane2, f) + x);
            if k > 0 {
                ans = ans.max(dfs(i + 1, j ^ 1, k - 1, lane1, lane2, f) + x);
                ans = ans.max(dfs(i, j ^ 1, k - 1, lane1, lane2, f));
            }
            f[i][j][k] = ans;
            ans
        }

        let mut ans = i64::MIN;
        for i in 0..n {
            ans = ans.max(dfs(i, 0, 2, &lane1, &lane2, &mut f));
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3466](https://leetcode.cn/problems/maximum-coin-collection/description/) · [LeetCode #3466](https://leetcode.com/problems/maximum-coin-collection/description/)。
