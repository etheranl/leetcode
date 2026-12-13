# [2247. K 条高速公路的最大旅行费用 (Maximum Cost of Trip With K Highways) 🔒](https://leetcode.cn/problems/maximum-cost-of-trip-with-k-highways/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`位运算`、`图`、`动态规划`、`位掩码`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-cost-of-trip-with-k-highways/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-cost-of-trip-with-k-highways/description/) | 源码：[JavaScript](./2247%20Maximum%20Cost%20of%20Trip%20With%20K%20Highways.js) · [Go](./2247%20Maximum%20Cost%20of%20Trip%20With%20K%20Highways.go) · [Rust](./2247%20Maximum%20Cost%20of%20Trip%20With%20K%20Highways.rs)

## 题目描述

<p>一系列高速公路连接从 <code>0</code> 到 <code>n - 1</code> 的 <code>n</code> 个城市。给定一个二维整数数组 <code>highways</code>，其中 <code>highways[i] = [city1<sub>i</sub>, city2<sub>i</sub>, toll<sub>i</sub>]</code> 表示有一条高速公路连接 <code>city1<sub>i</sub></code> 和<code>city2<sub>i</sub></code>，允许一辆汽车从 <code>city1<sub>i</sub></code> 前往 <code>city2<sub>i</sub></code>，<strong>反之亦然</strong>，费用为 <code>toll<sub>i</sub></code>。</p>

<p>给你一个整数 <code>k</code>，你要<strong>正好</strong>经过 <code>k</code> 条公路。你可以从任何一个城市出发，但在旅途中每个城市<strong>最多</strong>只能访问一次。</p>

<p>返回<em>您旅行的最大费用。如果没有符合要求的行程，则返回 <code>-1</code>。</em></p>

<p><strong class="example">示例 1:</strong></p>
<img src="./images/image-20220418173304-1.png" style="height: 200px; width: 327px;" />
<pre>
<strong>输入:</strong> n = 5, highways = [[0,1,4],[2,1,3],[1,4,11],[3,2,3],[3,4,2]], k = 3
<strong>输出:</strong> 17
<strong>解释:</strong>
一个可能的路径是从 0 -&gt; 1 -&gt; 4 -&gt; 3。这次旅行的费用是 4 + 11 + 2 = 17。
另一种可能的路径是从 4 -&gt; 1 -&gt; 2 -&gt; 3。这次旅行的费用是 11 + 3 + 3 = 17。
可以证明，17 是任何有效行程的最大可能费用。
注意，旅行 4 -&gt; 1 -&gt; 0 -&gt; 1 是不允许的，因为你访问了城市 1 两次。
</pre>

<p>&nbsp;</p>

<p><strong class="example">示例 2:</strong></p>
<img src="./images/image-20220418173342-2.png" style="height: 200px; width: 217px;" />
<pre>
<strong>输入:</strong> n = 4, highways = [[0,1,3],[2,3,2]], k = 2
<strong>输出:</strong> -1
<strong>解释:</strong> 没有长度为 2 的有效行程，因此返回-1。
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>2 &lt;= n &lt;= 15</code></li>
	<li><code>1 &lt;= highways.length &lt;= 50</code></li>
	<li><code>highways[i].length == 3</code></li>
	<li><code>0 &lt;= city1<sub>i</sub>, city2<sub>i</sub> &lt;= n - 1</code></li>
	<li><code>city1<sub>i</sub> != city2<sub>i</sub></code></li>
	<li><code>0 &lt;= toll<sub>i</sub> &lt;= 100</code></li>
	<li><code>1 &lt;= k &lt;= 50</code></li>
	<li>
	<p data-group="1-1">没有重复的高速公路。</p>
	</li>
</ul>

## 解题思路（中文）

### 方法一：状态压缩动态规划

> **思考**
>
> 恰好走 $k$ 条边、城市不重复，求最大边权和。 $k \ge n$ 时边数已超过点数减一，必不可能。 $n \le 15$，适合用访问集合做状态。
>
> 令 $f[S][j]$ 为访问集合 $S$、停在 $j$ 的最大费用。单点出发为 $0$。枚举 $S$ 与终点 $j$，从 $j$ 的邻居 $h$ 转移： $f[S][j] \leftarrow f[S\setminus\{j\}][h]+\textit{cost}(h,j)$。当 $|S|=k+1$ 时更新答案。

我们注意到，题目要求正好经过 $k$ 条公路，而每个城市最多只能访问一次，城市的数量为 $n$，因此，我们最多只能经过 $n - 1$ 条公路。所以，如果 $k \ge n$，那么我们无法满足题目要求，直接返回 $-1$ 即可。

另外，我们也可以发现，城市数量 $n$ 不超过 $15$，这提示我们可以考虑使用状态压缩动态规划的方法求解本题。我们用一个长度为 $n$ 的二进制数表示当前已经经过的城市，其中第 $i$ 位为 $1$ 表示已经经过了第 $i$ 个城市，为 $0$ 表示还没有经过第 $i$ 个城市。

我们用 $f[i][j]$ 表示当前已经经过的城市为 $i$，最后一个经过的城市为 $j$ 的情况下，最大的旅行费用。初始时 $f[2^i][i]=0$，其余 $f[i][j]=-\infty$。

考虑 $f[i][j]$ 如何进行状态转移。对于 $f[i]$，我们枚举所有城市 $j$，如果 $i$ 的第 $j$ 位为 $1$，那么我们就可以从其它城市 $h$ 经过公路到达城市 $j$，此时 $f[i][j]$ 的值为 $f[i][h]+\textit{cost}(h, j)$ 的最大值，其中 $\textit{cost}(h, j)$ 表示从城市 $h$ 到城市 $j$ 的旅行费用。因此，我们可以得到状态转移方程：

$$
f[i][j]=\max_{h \in \textit{city}}\{f[i \backslash j][h]+\textit{cost}(h, j)\}
$$

其中 $i \backslash j$ 表示将 $i$ 的第 $j$ 位变为 $0$。

求出 $f[i][j]$ 后，我们判断经过的城市数量是否为 $k+1$，即 $i$ 的二进制表示中 $1$ 的个数是否为 $k+1$，如果是，那么我们就更新答案为 $\textit{ans} = \max(\textit{ans}, f[i][j])$。

时间复杂度 $O(2^n n^2)$，空间复杂度 $O(2^n n)$。其中 $n$ 表示城市数量。

## Solution Explanation (English)

### Solution 1: State Compression Dynamic Programming

> **Thinking**
>
> We need a simple path of exactly $k$ edges with maximum cost. If $k \ge n$ there are not enough distinct cities. $n \le 15$ invites a subset DP.
>
> Let $f[S][j]$ be the best cost of visiting $S$ and ending at $j$, with singletons initialized to $0$. Relax from a neighbor $h$ by $f[S\setminus\{j\}][h]+\textit{cost}(h,j)$. When $|S|=k+1$, update the answer.

We notice that the problem requires exactly $k$ roads to be passed, and each city can only be visited once. The number of cities is $n$, so we can pass at most $n - 1$ roads. Therefore, if $k \ge n$, we cannot meet the requirements of the problem, and we can directly return $-1$.

In addition, we can also find that the number of cities $n$ does not exceed $15$, which suggests that we can consider using the method of state compression dynamic programming to solve this problem. We use a binary number of length $n$ to represent the cities that have been passed, where the $i$-th bit is $1$ indicates that the $i$-th city has been passed, and $0$ indicates that the $i$-th city has not been passed yet.

We use $f[i][j]$ to represent the maximum travel cost when the cities that have been passed are $i$ and the last city passed is $j$. Initially, $f[2^i][i]=0$, and the rest $f[i][j]=-\infty$.

Consider how $f[i][j]$ transitions. For $f[i]$, we enumerate all cities $j$. If the $j$-th bit of $i$ is $1$, then we can reach city $j$ from other city $h$ through the road, at this time the value of $f[i][j]$ is the maximum value of $f[i][h]+\textit{cost}(h, j)$, where $\textit{cost}(h, j)$ represents the travel cost from city $h$ to city $j$. Therefore, we can get the state transition equation:

$$
f[i][j]=\max_{h \in \textit{city}}\{f[i \backslash j][h]+\textit{cost}(h, j)\}
$$

where $i \backslash j$ represents changing the $j$-th bit of $i$ to $0$.

After calculating $f[i][j]$, we judge whether the number of cities passed is $k+1$, that is, whether the number of $1$s in the binary representation of $i$ is $k+1$. If so, we update the answer as $\textit{ans} = \max(\textit{ans}, f[i][j])$.

The time complexity is $O(2^n n^2)$, and the space complexity is $O(2^n n)$, where $n$ represents the number of cities.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 n, highways, k"]) --> A{"k ≥ n?"}
    A -->|"是"| Z1(["返回 -1"])
    A -->|"否"| B["初始化状压 DP f[1左移i][i] = 0"]
    B --> C["枚举状态掩码 S 与当前城市 j"]
    C --> D["由邻接城市 h 转移 f[S][j]"]
    D --> E{"popcount(S) == k + 1?"}
    E -->|"是"| F["更新最大旅行费用"]
    E -->|"否"| C
    F --> Z2(["返回最大费用或 -1"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2247 Maximum Cost of Trip With K Highways.js](./2247%20Maximum%20Cost%20of%20Trip%20With%20K%20Highways.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-cost-of-trip-with-k-highways/description/
 */

function maximumCost(n, highways, k) {
    if (k >= n) {
        return -1;
    }
    const g = Array.from({
        length: n
    }, ()=>[]);
    for (const [a, b, cost] of highways){
        g[a].push([
            b,
            cost
        ]);
        g[b].push([
            a,
            cost
        ]);
    }
    const f = Array(1 << n).fill(0).map(()=>Array(n).fill(-(1 << 30)));
    for(let i = 0; i < n; ++i){
        f[1 << i][i] = 0;
    }
    let ans = -1;
    for(let i = 0; i < 1 << n; ++i){
        for(let j = 0; j < n; ++j){
            if (i >> j & 1) {
                for (const [h, cost] of g[j]){
                    if (i >> h & 1) {
                        f[i][j] = Math.max(f[i][j], f[i ^ 1 << j][h] + cost);
                    }
                }
            }
            if (bitCount(i) === k + 1) {
                ans = Math.max(ans, f[i][j]);
            }
        }
    }
    return ans;
}
function bitCount(i) {
    i = i - (i >>> 1 & 0x55555555);
    i = (i & 0x33333333) + (i >>> 2 & 0x33333333);
    i = i + (i >>> 4) & 0x0f0f0f0f;
    i = i + (i >>> 8);
    i = i + (i >>> 16);
    return i & 0x3f;
}
```

### Go

> 源码：[2247 Maximum Cost of Trip With K Highways.go](./2247%20Maximum%20Cost%20of%20Trip%20With%20K%20Highways.go)

```go
// @desc see:https://leetcode.com/problems/maximum-cost-of-trip-with-k-highways/description/

func maximumCost(n int, highways [][]int, k int) int {
	if k >= n {
		return -1
	}
	g := make([][][2]int, n)
	for _, h := range highways {
		a, b, cost := h[0], h[1], h[2]
		g[a] = append(g[a], [2]int{b, cost})
		g[b] = append(g[b], [2]int{a, cost})
	}
	f := make([][]int, 1<<n)
	for i := range f {
		f[i] = make([]int, n)
		for j := range f[i] {
			f[i][j] = -(1 << 30)
		}
	}
	for i := 0; i < n; i++ {
		f[1<<i][i] = 0
	}
	ans := -1
	for i := 0; i < 1<<n; i++ {
		for j := 0; j < n; j++ {
			if i>>j&1 == 1 {
				for _, e := range g[j] {
					h, cost := e[0], e[1]
					if i>>h&1 == 1 {
						f[i][j] = max(f[i][j], f[i^(1<<j)][h]+cost)
					}
				}
			}
			if bits.OnesCount(uint(i)) == k+1 {
				ans = max(ans, f[i][j])
			}
		}
	}
	return ans
}
```

### Rust

> 源码：[2247 Maximum Cost of Trip With K Highways.rs](./2247%20Maximum%20Cost%20of%20Trip%20With%20K%20Highways.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-cost-of-trip-with-k-highways/description/

impl Solution {
    pub fn maximum_cost(n: i32, highways: Vec<Vec<i32>>, k: i32) -> i32 {
        let n = n as usize;
        let k = k as usize;
        if k >= n {
            return -1;
        }
        let mut g = vec![Vec::new(); n];
        for h in &highways {
            let (a, b, cost) = (h[0] as usize, h[1] as usize, h[2]);
            g[a].push((b, cost));
            g[b].push((a, cost));
        }
        const NEG_INF: i32 = i32::MIN / 2;
        let mut f = vec![vec![NEG_INF; n]; 1 << n];
        for i in 0..n {
            f[1 << i][i] = 0;
        }
        let mut ans = -1;
        for i in 0usize..(1 << n) {
            let ones = i.count_ones() as usize;
            for j in 0..n {
                if (i >> j) & 1 == 1 {
                    let prev_mask = i ^ (1 << j);
                    for &(h, cost) in &g[j] {
                        if (i >> h) & 1 == 1 {
                            f[i][j] = f[i][j].max(f[prev_mask][h] + cost);
                        }
                    }
                }
                if ones == k + 1 {
                    ans = ans.max(f[i][j]);
                }
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2247](https://leetcode.cn/problems/maximum-cost-of-trip-with-k-highways/description/) · [LeetCode #2247](https://leetcode.com/problems/maximum-cost-of-trip-with-k-highways/description/)。
