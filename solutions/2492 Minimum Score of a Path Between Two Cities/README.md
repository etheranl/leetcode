# [2492. 两个城市间路径的最小分数 (Minimum Score of a Path Between Two Cities)](https://leetcode.cn/problems/minimum-score-of-a-path-between-two-cities/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`深度优先搜索`、`广度优先搜索`、`并查集`、`图`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-score-of-a-path-between-two-cities/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-score-of-a-path-between-two-cities/description/) | 源码：[JavaScript](./2492%20Minimum%20Score%20of%20a%20Path%20Between%20Two%20Cities.js) · [Go](./2492%20Minimum%20Score%20of%20a%20Path%20Between%20Two%20Cities.go) · [Rust](./2492%20Minimum%20Score%20of%20a%20Path%20Between%20Two%20Cities.rs)

## 题目描述

<p>给你一个正整数&nbsp;<code>n</code>&nbsp;，表示总共有&nbsp;<code>n</code>&nbsp;个城市，城市从&nbsp;<code>1</code>&nbsp;到&nbsp;<code>n</code>&nbsp;编号。给你一个二维数组&nbsp;<code>roads</code>&nbsp;，其中&nbsp;<code>roads[i] = [a<sub>i</sub>, b<sub>i</sub>, distance<sub>i</sub>]</code>&nbsp;表示城市&nbsp;<code>a<sub>i</sub></code> 和&nbsp;<code>b<sub>i</sub></code>&nbsp;之间有一条 <strong>双向</strong>&nbsp;道路，道路距离为&nbsp;<code>distance<sub>i</sub></code>&nbsp;。城市构成的图不一定是连通的。</p>

<p>两个城市之间一条路径的 <strong>分数</strong>&nbsp;定义为这条路径中道路的 <strong>最小</strong>&nbsp;距离。</p>

<p><span class="text-only" data-eleid="20" style="white-space: pre;">返回城市</span><span class="text-only text-font-italic" data-eleid="21" style="white-space: pre;"> </span><code><span class="text-only" data-eleid="22" style="white-space: pre;">1</span></code><span class="text-only text-font-italic" data-eleid="23" style="white-space: pre;"> </span><span class="text-only" data-eleid="24" style="white-space: pre;">和城市</span><span class="text-only text-font-italic" data-eleid="25" style="white-space: pre;"> </span><span class="text-only" data-eleid="26" style="white-space: pre;"><code>n</code> 之间的所有路径的 </span><strong><span class="text-only" data-eleid="27" style="white-space: pre;">最小</span></strong><span class="text-only" data-eleid="28" style="white-space: pre;"> 分数。</span></p>

<p><b>注意：</b></p>

<ul>
	<li>一条路径指的是两个城市之间的道路序列。</li>
	<li>一条路径可以 <strong>多次</strong> 包含同一条道路，你也可以沿着路径多次到达城市 <code>1</code>&nbsp;和城市 <code>n</code>&nbsp;。</li>
	<li>测试数据保证城市 <code>1</code>&nbsp;和城市<code>n</code>&nbsp;之间 <strong>至少</strong>&nbsp;有一条路径。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/graph11.png" style="width: 190px; height: 231px;" /></p>

<pre>
<b>输入：</b>n = 4, roads = [[1,2,9],[2,3,6],[2,4,5],[1,4,7]]
<b>输出：</b>5
<b>解释：</b>城市 1 到城市 4 的路径中，分数最小的一条为：1 -&gt; 2 -&gt; 4 。这条路径的分数是 min(9,5) = 5 。
不存在分数更小的路径。
</pre>

<p><strong>示例 2：</strong></p>

<p><img alt="" src="./images/graph22.png" style="width: 190px; height: 231px;" /></p>

<pre>
<b>输入：</b>n = 4, roads = [[1,2,2],[1,3,4],[3,4,7]]
<b>输出：</b>2
<b>解释：</b>城市 1 到城市 4 分数最小的路径是：1 -&gt; 2 -&gt; 1 -&gt; 3 -&gt; 4 。这条路径的分数是 min(2,2,4,7) = 2 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= roads.length &lt;= 10<sup>5</sup></code></li>
	<li><code>roads[i].length == 3</code></li>
	<li><code>1 &lt;= a<sub>i</sub>, b<sub>i</sub> &lt;= n</code></li>
	<li><code>a<sub>i</sub> != b<sub>i</sub></code></li>
	<li><code>1 &lt;= distance<sub>i</sub> &lt;= 10<sup>4</sup></code></li>
	<li>不会有重复的边。</li>
	<li>城市 <code>1</code>&nbsp;和城市 <code>n</code>&nbsp;之间至少有一条路径。</li>
</ul>

## 解题思路（中文）

### 方法一：DFS

> **思考**
>
> 边可重复走， $1$ 与 $n$ 连通，路径分数是所经边的最小权。任意 $1$– $n$ 路径都能走到同一连通块的每条边，故答案是该连通块的最小边权。
>
> 从 $1$ 做 DFS，经过每条边时更新最小值。

根据题目描述，每条边可以经过多次，并且保证节点 $1$ 和节点 $n$ 在同一个连通块中。因此，题目实际上求的是节点 $1$ 所在连通块中的最小边权。

我们首先根据 $\textit{roads}$ 构建无向图 $g$，然后从节点 $1$ 开始 DFS。在遍历连通块的过程中，对每条经过的边用 $\textit{ans} = \min(\textit{ans}, w)$ 更新答案。

时间复杂度 $O(n + m)$，空间复杂度 $O(n + m)$。其中 $n$ 和 $m$ 分别是节点数和边数。

## Solution Explanation (English)

### Solution 1: DFS

> **Thinking**
>
> Edges may be reused and $1$ is connected to $n$. A path's score is its lightest edge, and any $1$– $n$ walk can reach every edge of that component, so the answer is the minimum weight in the component of $1$.
>
> DFS from $1$, updating the answer on every edge.

According to the problem description, each edge can be traversed multiple times, and it is guaranteed that node $1$ and node $n$ are in the same connected component. Therefore, the problem is actually asking for the minimum edge weight in the connected component containing node $1$.

We first build an undirected graph $g$ from $\textit{roads}$, then perform DFS starting from node $1$. While traversing the connected component, we update the answer with $\textit{ans} = \min(\textit{ans}, w)$ for each edge visited.

The time complexity is $O(n + m)$, and the space complexity is $O(n + m)$, where $n$ and $m$ are the number of nodes and edges, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入城市数 n 与道路列表 roads"]) --> A["构建无向带权邻接表 g 与访问标记数组 vis"]
    A --> B["从节点 1 启动 DFS 遍历所在连通块"]
    B --> C["标记当前点已访问并遍历所有邻接边 (b, w)"]
    C --> D["用边权 w 更新全局最小分数 ans"]
    D --> E{"邻居 b 未访问?"}
    E -->|"是"| B
    E -->|"否"| C
    B -->|"连通块遍历完"| Z(["返回最小分数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2492 Minimum Score of a Path Between Two Cities.js](./2492%20Minimum%20Score%20of%20a%20Path%20Between%20Two%20Cities.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-score-of-a-path-between-two-cities/description/
 */

/**
 * @param {number} n
 * @param {number[][]} roads
 * @return {number}
 */
var minScore = function (n, roads) {
    const g = Array.from({ length: n + 1 }, () => []);

    for (const [a, b, w] of roads) {
        g[a].push([b, w]);
        g[b].push([a, w]);
    }

    const vis = new Array(n + 1).fill(false);
    let ans = Infinity;

    const dfs = a => {
        vis[a] = true;
        for (const [b, w] of g[a]) {
            ans = Math.min(ans, w);
            if (!vis[b]) dfs(b);
        }
    };

    dfs(1);
    return ans;
};
```

### Go

> 源码：[2492 Minimum Score of a Path Between Two Cities.go](./2492%20Minimum%20Score%20of%20a%20Path%20Between%20Two%20Cities.go)

```go
// @desc see:https://leetcode.com/problems/minimum-score-of-a-path-between-two-cities/description/

func minScore(n int, roads [][]int) int {
	g := make([][][2]int, n+1)
	for _, e := range roads {
		a, b, w := e[0], e[1], e[2]
		g[a] = append(g[a], [2]int{b, w})
		g[b] = append(g[b], [2]int{a, w})
	}

	vis := make([]bool, n+1)
	ans := int(1e9)

	var dfs func(int)
	dfs = func(a int) {
		vis[a] = true
		for _, nb := range g[a] {
			b, w := nb[0], nb[1]
			ans = min(ans, w)
			if !vis[b] {
				dfs(b)
			}
		}
	}

	dfs(1)
	return ans
}
```

### Rust

> 源码：[2492 Minimum Score of a Path Between Two Cities.rs](./2492%20Minimum%20Score%20of%20a%20Path%20Between%20Two%20Cities.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-score-of-a-path-between-two-cities/description/

impl Solution {
    pub fn min_score(n: i32, roads: Vec<Vec<i32>>) -> i32 {
        let n = n as usize;
        let mut g: Vec<Vec<(usize, i32)>> = vec![vec![]; n + 1];

        for e in roads {
            let a = e[0] as usize;
            let b = e[1] as usize;
            let w = e[2];
            g[a].push((b, w));
            g[b].push((a, w));
        }

        let mut vis = vec![false; n + 1];
        let mut ans = i32::MAX;

        fn dfs(a: usize, g: &Vec<Vec<(usize, i32)>>, vis: &mut Vec<bool>, ans: &mut i32) {
            vis[a] = true;

            for &(b, w) in &g[a] {
                *ans = (*ans).min(w);
                if !vis[b] {
                    dfs(b, g, vis, ans);
                }
            }
        }

        dfs(1, &g, &mut vis, &mut ans);
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2492](https://leetcode.cn/problems/minimum-score-of-a-path-between-two-cities/description/) · [LeetCode #2492](https://leetcode.com/problems/minimum-score-of-a-path-between-two-cities/description/)。
