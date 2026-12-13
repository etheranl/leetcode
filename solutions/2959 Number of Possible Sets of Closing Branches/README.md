# [2959. 关闭分部的可行集合数目 (Number of Possible Sets of Closing Branches)](https://leetcode.cn/problems/number-of-possible-sets-of-closing-branches/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`位运算`、`图`、`枚举`、`最短路`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-possible-sets-of-closing-branches/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-possible-sets-of-closing-branches/description/) | 源码：[JavaScript](./2959%20Number%20of%20Possible%20Sets%20of%20Closing%20Branches.js) · [Go](./2959%20Number%20of%20Possible%20Sets%20of%20Closing%20Branches.go) · [Rust](./2959%20Number%20of%20Possible%20Sets%20of%20Closing%20Branches.rs)

## 题目描述

<p>一个公司在全国有 <code>n</code>&nbsp;个分部，它们之间有的有道路连接。一开始，所有分部通过这些道路两两之间互相可以到达。</p>

<p>公司意识到在分部之间旅行花费了太多时间，所以它们决定关闭一些分部（<b>也可能不关闭任何分部</b>），同时保证剩下的分部之间两两互相可以到达且最远距离不超过&nbsp;<code>maxDistance</code>&nbsp;。</p>

<p>两个分部之间的 <strong>距离</strong> 是通过道路长度之和的 <strong>最小值</strong>&nbsp;。</p>

<p>给你整数&nbsp;<code>n</code>&nbsp;，<code>maxDistance</code>&nbsp;和下标从 <strong>0</strong>&nbsp;开始的二维整数数组&nbsp;<code>roads</code>&nbsp;，其中&nbsp;<code>roads[i] = [u<sub>i</sub>, v<sub>i</sub>, w<sub>i</sub>]</code>&nbsp;表示一条从&nbsp;<code>u<sub>i</sub></code>&nbsp;到&nbsp;<code>v<sub>i</sub></code>&nbsp;长度为&nbsp;<code>w<sub>i</sub></code>的&nbsp;<strong>无向</strong>&nbsp;道路。</p>

<p>请你返回关闭分部的可行方案数目，满足每个方案里剩余分部之间的最远距离不超过<em>&nbsp;</em><code>maxDistance</code>。</p>

<p><strong>注意</strong>，关闭一个分部后，与之相连的所有道路不可通行。</p>

<p><b>注意</b>，两个分部之间可能会有多条道路。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<p><img alt="" src="./images/example11.png" style="width: 221px; height: 191px;" /></p>

<pre>
<b>输入：</b>n = 3, maxDistance = 5, roads = [[0,1,2],[1,2,10],[0,2,10]]
<b>输出：</b>5
<b>解释：</b>可行的关闭分部方案有：
- 关闭分部集合 [2] ，剩余分部为 [0,1] ，它们之间的距离为 2 。
- 关闭分部集合 [0,1] ，剩余分部为 [2] 。
- 关闭分部集合 [1,2] ，剩余分部为 [0] 。
- 关闭分部集合 [0,2] ，剩余分部为 [1] 。
- 关闭分部集合 [0,1,2] ，关闭后没有剩余分部。
总共有 5 种可行的关闭方案。
</pre>

<p><strong class="example">示例 2：</strong></p>

<p><img alt="" src="./images/example22.png" style="width: 221px; height: 241px;" /></p>

<pre>
<b>输入：</b>n = 3, maxDistance = 5, roads = [[0,1,20],[0,1,10],[1,2,2],[0,2,2]]
<b>输出：</b>7
<b>解释：</b>可行的关闭分部方案有：
- 关闭分部集合 [] ，剩余分部为 [0,1,2] ，它们之间的最远距离为 4 。
- 关闭分部集合 [0] ，剩余分部为 [1,2] ，它们之间的距离为 2 。
- 关闭分部集合 [1] ，剩余分部为 [0,2] ，它们之间的距离为 2 。
- 关闭分部集合 [0,1] ，剩余分部为 [2] 。
- 关闭分部集合 [1,2] ，剩余分部为 [0] 。
- 关闭分部集合 [0,2] ，剩余分部为 [1] 。
- 关闭分部集合 [0,1,2] ，关闭后没有剩余分部。
总共有 7 种可行的关闭方案。
</pre>

<p><strong class="example">示例 3：</strong></p>

<pre>
<b>输入：</b>n = 1, maxDistance = 10, roads = []
<b>输出：</b>2
<b>解释：</b>可行的关闭分部方案有：
- 关闭分部集合 [] ，剩余分部为 [0] 。
- 关闭分部集合 [0] ，关闭后没有剩余分部。
总共有 2 种可行的关闭方案。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 10</code></li>
	<li><code>1 &lt;= maxDistance &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= roads.length &lt;= 1000</code></li>
	<li><code>roads[i].length == 3</code></li>
	<li><code>0 &lt;= u<sub>i</sub>, v<sub>i</sub> &lt;= n - 1</code></li>
	<li><code>u<sub>i</sub> != v<sub>i</sub></code></li>
	<li><code>1 &lt;= w<sub>i</sub> &lt;= 1000</code></li>
	<li>一开始所有分部之间通过道路互相可以到达。</li>
</ul>

## 解题思路（中文）

### 方法一：二进制枚举 + Floyd 算法

> **思考**
>
> 关闭若干分部后，留下的点两两最短路不得超过 $\textit{maxDistance}$。 $n \le 10$，子集仅 $2^n$ 个，可枚举掩码。对每个子集用仍开放的边跑 Floyd，再检查子集内距离。
>
> 重边取最短。空集与单点视为合法（Floyd 对角置 $0$）。

我们注意到 $n \leq 10$，所以我们不妨考虑使用二进制枚举的方法来枚举所有的分部集合。

对于每个分部集合，我们可以使用 Floyd 算法来计算出剩余分部之间的最短距离，然后判断是否满足题目要求即可。具体地，我们先枚举中间点 $k$，再枚举起点 $i$ 和终点 $j$，如果 $g[i][k] + g[k][j] \lt g[i][j]$，那么我们就用更短的距离 $g[i][k] + g[k][j]$ 更新 $g[i][j]$。

时间复杂度 $O(2^n(n^3 + m))$，空间复杂度 $O(n^2)$。其中 $n$ 和 $m$ 分别是分部数量和道路数量。

## Solution Explanation (English)

### Solution 1: Binary Enumeration + Floyd Algorithm

> **Thinking**
>
> After closing a subset of branches, remaining pairwise shortest paths must be at most $\textit{maxDistance}$. $n \le 10$ yields $2^n$ masks. For each mask run Floyd on the surviving edges and test distances inside the subset.
>
> Parallel edges keep the lighter one. The empty set and singletons are valid (diagonals are set to $0$).

We notice that $n \leq 10$, so we might as well consider using the method of binary enumeration to enumerate all subsets of departments.

For each subset of departments, we can use the Floyd algorithm to calculate the shortest distance between the remaining departments, and then judge whether it meets the requirements of the problem. Specifically, we first enumerate the middle point $k$, then enumerate the starting point $i$ and the ending point $j$. If $g[i][k] + g[k][j] < g[i][j]$, then we update $g[i][j]$ with the shorter distance $g[i][k] + g[k][j]$.

The time complexity is $O(2^n(n^3 + m))$, and the space complexity is $O(n^2)$, where $n$ and $m$ are the number of departments and the number of roads, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 n、maxDistance 与 roads"]) --> A["二进制枚举保留分部集合 mask ∈ [0, 2^n)"]
    A --> B["用 mask 内节点与边建邻接矩阵 g"]
    B --> C["运行 Floyd 算法求保留分部间最短路"]
    C --> D{"mask 内任意两点距离 ≤ maxDistance?"}
    D -->|"是"| E["可行集合数 ans 加 1"]
    D -->|"否"| F{"mask 枚举结束?"}
    E --> F
    F -->|"否"| A
    F -->|"是"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2959 Number of Possible Sets of Closing Branches.js](./2959%20Number%20of%20Possible%20Sets%20of%20Closing%20Branches.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-possible-sets-of-closing-branches/description/
 */

/**
 * @param {number} n
 * @param {number} maxDistance
 * @param {number[][]} roads
 * @return {number}
 */
function numberOfSets(n, maxDistance, roads) {
    let ans = 0;
    for(let mask = 0; mask < 1 << n; ++mask){
        const g = Array.from({
            length: n
        }, ()=>Array(n).fill(Infinity));
        for (const [u, v, w] of roads){
            if (mask >> u & 1 && mask >> v & 1) {
                g[u][v] = Math.min(g[u][v], w);
                g[v][u] = Math.min(g[v][u], w);
            }
        }
        for(let k = 0; k < n; ++k){
            if (mask >> k & 1) {
                g[k][k] = 0;
                for(let i = 0; i < n; ++i){
                    for(let j = 0; j < n; ++j){
                        g[i][j] = Math.min(g[i][j], g[i][k] + g[k][j]);
                    }
                }
            }
        }
        let ok = 1;
        for(let i = 0; i < n && ok; ++i){
            for(let j = 0; j < n && ok; ++j){
                if (mask >> i & 1 && mask >> j & 1 && g[i][j] > maxDistance) {
                    ok = 0;
                }
            }
        }
        ans += ok;
    }
    return ans;
}
```

### Go

> 源码：[2959 Number of Possible Sets of Closing Branches.go](./2959%20Number%20of%20Possible%20Sets%20of%20Closing%20Branches.go)

```go
// @desc see:https://leetcode.com/problems/number-of-possible-sets-of-closing-branches/description/

func numberOfSets(n int, maxDistance int, roads [][]int) (ans int) {
	for mask := 0; mask < 1<<n; mask++ {
		g := make([][]int, n)
		for i := range g {
			g[i] = make([]int, n)
			for j := range g[i] {
				g[i][j] = 1 << 29
			}
		}
		for _, e := range roads {
			u, v, w := e[0], e[1], e[2]
			if mask>>u&1 == 1 && mask>>v&1 == 1 {
				g[u][v] = min(g[u][v], w)
				g[v][u] = min(g[v][u], w)
			}
		}
		for k := 0; k < n; k++ {
			if mask>>k&1 == 1 {
				g[k][k] = 0
				for i := 0; i < n; i++ {
					for j := 0; j < n; j++ {
						g[i][j] = min(g[i][j], g[i][k]+g[k][j])
					}
				}
			}
		}
		ok := 1
		for i := 0; i < n && ok == 1; i++ {
			for j := 0; j < n && ok == 1; j++ {
				if mask>>i&1 == 1 && mask>>j&1 == 1 && g[i][j] > maxDistance {
					ok = 0
				}
			}
		}
		ans += ok
	}
	return
}
```

### Rust

> 源码：[2959 Number of Possible Sets of Closing Branches.rs](./2959%20Number%20of%20Possible%20Sets%20of%20Closing%20Branches.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-possible-sets-of-closing-branches/description/

impl Solution {
    pub fn number_of_sets(n: i32, max_distance: i32, roads: Vec<Vec<i32>>) -> i32 {
        let n = n as usize;
        let mut ans = 0;
        for mask in 0..(1usize << n) {
            let mut g = vec![vec![1 << 29; n]; n];
            for i in 0..n {
                g[i][i] = 0;
            }
            for e in &roads {
                let (u, v, w) = (e[0] as usize, e[1] as usize, e[2]);
                if (mask >> u) & 1 == 1 && (mask >> v) & 1 == 1 {
                    g[u][v] = g[u][v].min(w);
                    g[v][u] = g[v][u].min(w);
                }
            }
            for k in 0..n {
                if (mask >> k) & 1 == 1 {
                    for i in 0..n {
                        for j in 0..n {
                            g[i][j] = g[i][j].min(g[i][k] + g[k][j]);
                        }
                    }
                }
            }
            let mut ok = true;
            for i in 0..n {
                if (mask >> i) & 1 == 0 {
                    continue;
                }
                for j in 0..n {
                    if (mask >> j) & 1 == 1 && g[i][j] > max_distance {
                        ok = false;
                        break;
                    }
                }
                if !ok {
                    break;
                }
            }
            if ok {
                ans += 1;
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2959](https://leetcode.cn/problems/number-of-possible-sets-of-closing-branches/description/) · [LeetCode #2959](https://leetcode.com/problems/number-of-possible-sets-of-closing-branches/description/)。
