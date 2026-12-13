# [1466. 重新规划路线 (Reorder Routes to Make All Paths Lead to the City Zero)](https://leetcode.cn/problems/reorder-routes-to-make-all-paths-lead-to-the-city-zero/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`深度优先搜索`、`广度优先搜索`、`图`
>
> [力扣中文题面](https://leetcode.cn/problems/reorder-routes-to-make-all-paths-lead-to-the-city-zero/description/) · [LeetCode 英文题面](https://leetcode.com/problems/reorder-routes-to-make-all-paths-lead-to-the-city-zero/description/) | 源码：[JavaScript](./1466%20Reorder%20Routes%20to%20Make%20All%20Paths%20Lead%20to%20the%20City%20Zero.js) · [Go](./1466%20Reorder%20Routes%20to%20Make%20All%20Paths%20Lead%20to%20the%20City%20Zero.go) · [Rust](./1466%20Reorder%20Routes%20to%20Make%20All%20Paths%20Lead%20to%20the%20City%20Zero.rs)

## 题目描述

<p><code>n</code> 座城市，从 <code>0</code> 到 <code>n-1</code> 编号，其间共有 <code>n-1</code> 条路线。因此，要想在两座不同城市之间旅行只有唯一一条路线可供选择（路线网形成一颗树）。去年，交通运输部决定重新规划路线，以改变交通拥堵的状况。</p>

<p>路线用 <code>connections</code> 表示，其中 <code>connections[i] = [a, b]</code> 表示从城市 <code>a</code> 到 <code>b</code> 的一条有向路线。</p>

<p>今年，城市 0 将会举办一场大型比赛，很多游客都想前往城市 0 。</p>

<p>请你帮助重新规划路线方向，使每个城市都可以访问城市 0 。返回需要变更方向的最小路线数。</p>

<p>题目数据 <strong>保证</strong> 每个城市在重新规划路线方向后都能到达城市 0 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><strong><img alt="" src="./images/sample_1_1819.png" style="height: 150px; width: 240px;"></strong></p>

<pre><strong>输入：</strong>n = 6, connections = [[0,1],[1,3],[2,3],[4,0],[4,5]]
<strong>输出：</strong>3
<strong>解释：</strong>更改以红色显示的路线的方向，使每个城市都可以到达城市 0 。</pre>

<p><strong>示例 2：</strong></p>

<p><strong><img alt="" src="./images/sample_2_1819.png" style="height: 60px; width: 380px;"></strong></p>

<pre><strong>输入：</strong>n = 5, connections = [[1,0],[1,2],[3,2],[3,4]]
<strong>输出：</strong>2
<strong>解释：</strong>更改以红色显示的路线的方向，使每个城市都可以到达城市 0 。</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>n = 3, connections = [[1,0],[2,0]]
<strong>输出：</strong>0
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= n &lt;= 5 * 10^4</code></li>
	<li><code>connections.length == n-1</code></li>
	<li><code>connections[i].length == 2</code></li>
	<li><code>0 &lt;= connections[i][0], connections[i][1] &lt;= n-1</code></li>
	<li><code>connections[i][0] != connections[i][1]</code></li>
</ul>

## 解题思路（中文）

### 方法一：DFS

> **思考**
>
> 忽略方向后是一棵树，要把所有边改成指向 $0$。从 $0$ 向外走时，沿原方向离开的边必须翻转。建图时正向记代价 $1$、反向记 $0$，DFS 累加代价。

题目给定的路线图中有 $n$ 个节点和 $n-1$ 条边，如果我们忽略边的方向，那么这 $n$ 个节点构成了一棵树。而题目需要我们改变某些边的方向，使得每个节点都能到达节点 $0$。

我们不妨考虑从节点 $0$ 出发，到达其他所有节点。方向与题目描述相反，意味着我们在构建图的时候，对于有向边 $[a, b]$，我们应该视为有向边 $[b, a]$。也即是说，如果要从 $a$ 到 $b$，我们需要变更一次方向；如果要从 $b$ 到 $a$，则不需要变更方向。

接下来，我们只需要从节点 $0$ 出发，搜索其他所有节点，过程中，如果遇到需要变更方向的边，则累加一次变更方向的次数。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是题目中节点的数量。

## Solution Explanation (English)

### Solution 1: DFS

> **Thinking**
>
> Ignoring direction, the graph is a tree; every city must reach $0$. Walking outward from $0$, an original forward edge must be reversed. Store cost $1$ with the given direction and $0$ with the reverse, then DFS the costs.

The route map given in the problem has $n$ nodes and $n-1$ edges. If we ignore the direction of the edges, then these $n$ nodes form a tree. The problem requires us to change the direction of some edges so that each node can reach node $0$.

We might as well consider starting from node $0$ and reaching all other nodes. The direction is opposite to the problem description, which means that when we build the graph, for the directed edge $[a, b]$, we should regard it as the directed edge $[b, a]$. That is to say, if it is from $a$ to $b$, we need to change the direction once; if it is from $b$ to $a$, no direction change is needed.

Next, we only need to start from node $0$, search all other nodes, and during the process, if we encounter an edge that needs to change direction, we accumulate the number of direction changes once.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the number of nodes in the problem.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入城市数 n 与有向边 connections"]) --> A["建无向邻接表：原向 [a,b] 权 1，反向 [b,a] 权 0"]
    A --> B["从城市 0 启动 DFS（携带父节点防回头）"]
    B --> C["遍历邻居 [b, cost]，累加该边方向修正代价 cost"]
    C --> D["继续递归搜索子树 b 累加其全部子树代价"]
    D --> E{"所有连通分支遍历完毕?"}
    E -->|"否"| C
    E -->|"是"| Z(["返回需要翻转的总边数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1466 Reorder Routes to Make All Paths Lead to the City Zero.js](./1466%20Reorder%20Routes%20to%20Make%20All%20Paths%20Lead%20to%20the%20City%20Zero.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/reorder-routes-to-make-all-paths-lead-to-the-city-zero/description/
 */

/**
 * @param {number} n
 * @param {number[][]} connections
 * @return {number}
 */
function minReorder(n, connections) {
    const g = Array.from({
        length: n
    }, ()=>[]);
    for (const [a, b] of connections){
        g[a].push([
            b,
            1
        ]);
        g[b].push([
            a,
            0
        ]);
    }
    const dfs = (a, fa)=>{
        let ans = 0;
        for (const [b, c] of g[a]){
            if (b !== fa) {
                ans += c + dfs(b, a);
            }
        }
        return ans;
    };
    return dfs(0, -1);
}
```

### Go

> 源码：[1466 Reorder Routes to Make All Paths Lead to the City Zero.go](./1466%20Reorder%20Routes%20to%20Make%20All%20Paths%20Lead%20to%20the%20City%20Zero.go)

```go
// @desc see:https://leetcode.com/problems/reorder-routes-to-make-all-paths-lead-to-the-city-zero/description/

func minReorder(n int, connections [][]int) int {
	g := make([][][2]int, n)
	for _, e := range connections {
		a, b := e[0], e[1]
		g[a] = append(g[a], [2]int{b, 1})
		g[b] = append(g[b], [2]int{a, 0})
	}
	var dfs func(int, int) int
	dfs = func(a, fa int) (ans int) {
		for _, e := range g[a] {
			if b, c := e[0], e[1]; b != fa {
				ans += c + dfs(b, a)
			}
		}
		return
	}
	return dfs(0, -1)
}
```

### Rust

> 源码：[1466 Reorder Routes to Make All Paths Lead to the City Zero.rs](./1466%20Reorder%20Routes%20to%20Make%20All%20Paths%20Lead%20to%20the%20City%20Zero.rs)

```rust
// @desc see:https://leetcode.com/problems/reorder-routes-to-make-all-paths-lead-to-the-city-zero/description/

impl Solution {
    pub fn min_reorder(n: i32, connections: Vec<Vec<i32>>) -> i32 {
        let mut g: Vec<Vec<(i32, i32)>> = vec![vec![]; n as usize];
        for e in connections.iter() {
            let a = e[0] as usize;
            let b = e[1] as usize;
            g[a].push((b as i32, 1));
            g[b].push((a as i32, 0));
        }
        fn dfs(a: usize, fa: i32, g: &Vec<Vec<(i32, i32)>>) -> i32 {
            let mut ans = 0;
            for &(b, c) in g[a].iter() {
                if b != fa {
                    ans += c + dfs(b as usize, a as i32, g);
                }
            }
            ans
        }
        dfs(0, -1, &g)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1466](https://leetcode.cn/problems/reorder-routes-to-make-all-paths-lead-to-the-city-zero/description/) · [LeetCode #1466](https://leetcode.com/problems/reorder-routes-to-make-all-paths-lead-to-the-city-zero/description/)。
