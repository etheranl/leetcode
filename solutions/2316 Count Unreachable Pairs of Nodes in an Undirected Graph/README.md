# [2316. 统计无向图中无法互相到达点对数 (Count Unreachable Pairs of Nodes in an Undirected Graph)](https://leetcode.cn/problems/count-unreachable-pairs-of-nodes-in-an-undirected-graph/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`深度优先搜索`、`广度优先搜索`、`并查集`、`图`
>
> [力扣中文题面](https://leetcode.cn/problems/count-unreachable-pairs-of-nodes-in-an-undirected-graph/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-unreachable-pairs-of-nodes-in-an-undirected-graph/description/) | 源码：[JavaScript](./2316%20Count%20Unreachable%20Pairs%20of%20Nodes%20in%20an%20Undirected%20Graph.js) · [Go](./2316%20Count%20Unreachable%20Pairs%20of%20Nodes%20in%20an%20Undirected%20Graph.go) · [Rust](./2316%20Count%20Unreachable%20Pairs%20of%20Nodes%20in%20an%20Undirected%20Graph.rs)

## 题目描述

<p>给你一个整数&nbsp;<code>n</code>&nbsp;，表示一张<strong>&nbsp;无向图</strong>&nbsp;中有 <code>n</code>&nbsp;个节点，编号为&nbsp;<code>0</code>&nbsp;到&nbsp;<code>n - 1</code>&nbsp;。同时给你一个二维整数数组&nbsp;<code>edges</code>&nbsp;，其中&nbsp;<code>edges[i] = [a<sub>i</sub>, b<sub>i</sub>]</code>&nbsp;表示节点&nbsp;<code>a<sub>i</sub></code> 和&nbsp;<code>b<sub>i</sub></code>&nbsp;之间有一条&nbsp;<strong>无向</strong>&nbsp;边。</p>

<p>请你返回 <strong>无法互相到达</strong>&nbsp;的不同 <strong>点对数目</strong>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/tc-3.png" style="width: 267px; height: 169px;"></p>

<pre><b>输入：</b>n = 3, edges = [[0,1],[0,2],[1,2]]
<b>输出：</b>0
<b>解释：</b>所有点都能互相到达，意味着没有点对无法互相到达，所以我们返回 0 。
</pre>

<p><strong>示例 2：</strong></p>

<p><img alt="" src="./images/tc-2.png" style="width: 295px; height: 269px;"></p>

<pre><b>输入：</b>n = 7, edges = [[0,2],[0,5],[2,4],[1,6],[5,4]]
<b>输出：</b>14
<b>解释：</b>总共有 14 个点对互相无法到达：
[[0,1],[0,3],[0,6],[1,2],[1,3],[1,4],[1,5],[2,3],[2,6],[3,4],[3,5],[3,6],[4,6],[5,6]]
所以我们返回 14 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= edges.length &lt;= 2 * 10<sup>5</sup></code></li>
	<li><code>edges[i].length == 2</code></li>
	<li><code>0 &lt;= a<sub>i</sub>, b<sub>i</sub> &lt; n</code></li>
	<li><code>a<sub>i</sub> != b<sub>i</sub></code></li>
	<li>不会有重复边。</li>
</ul>

## 解题思路（中文）

### 方法一：DFS

> **思考**
>
> 不可达点对来自不同连通块。 $n \le 10^5$，不宜枚举点对。块与块之间的对数等于块大小的两两乘积。
>
> DFS 求出每个连通块大小 $t$，与此前所有块大小之和 $s$ 相乘累加，再把 $t$ 并入 $s$。每个点边只访问一次。

对于无向图中的任意两个节点，如果它们之间存在一条路径，那么它们之间就是互相可达的。

因此，我们可以通过深度优先搜索的方式，找出每一个连通分量中的节点个数 $t$，然后将当前连通分量中的节点个数 $t$ 与之前所有连通分量中的节点个数 $s$ 相乘，即可得到当前连通分量中的不可达点对数目 $s \times t$，然后将 $t$ 加到 $s$ 中。继续搜索下一个连通分量，直到搜索完所有连通分量，即可得到答案。

时间复杂度 $O(n + m)$，空间复杂度 $O(n + m)$。其中 $n$ 和 $m$ 分别是节点数和边数。

## Solution Explanation (English)

### Solution 1: DFS

> **Thinking**
>
> Unreachable pairs sit in different components. $n \le 10^5$, so we cannot enumerate pairs. The count is the product of component sizes.
>
> DFS yields each component size $t$. Multiply by the sum $s$ of earlier sizes, then add $t$ into $s$. Each vertex and edge is visited once.

For any two nodes in an undirected graph, if there is a path between them, then they are mutually reachable.

Therefore, we can use depth-first search to find the number of nodes $t$ in each connected component, and then multiply the current number of nodes $t$ in the connected component by the number of nodes $s$ in all previous connected components to obtain the number of unreachable node pairs in the current connected component, which is $s \times t$. Then, we add $t$ to $s$ and continue to search for the next connected component until all connected components have been searched, and we can obtain the final answer.

The time complexity is $O(n + m)$, and the space complexity is $O(n + m)$, where $n$ and $m$ are the number of nodes and edges, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 n 与无向边 edges"]) --> A["构建邻接表 g, 初始化 vis 与已统计点数 s = 0"]
    A --> B["遍历每个节点 i"]
    B -->|"节点未访问"| C["DFS 计算所在连通块大小 t"]
    C --> D["ans 累加 s 乘以 t, 再令 s 加上 t"]
    D --> B
    B -->|"遍历完成"| Z(["返回不可达点对数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2316 Count Unreachable Pairs of Nodes in an Undirected Graph.js](./2316%20Count%20Unreachable%20Pairs%20of%20Nodes%20in%20an%20Undirected%20Graph.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-unreachable-pairs-of-nodes-in-an-undirected-graph/description/
 */

/**
 * @param {number} n
 * @param {number[][]} edges
 * @return {number}
 */
function countPairs(n, edges) {
    const g = Array.from({
        length: n
    }, ()=>[]);
    for (const [a, b] of edges){
        g[a].push(b);
        g[b].push(a);
    }
    const vis = Array(n).fill(false);
    const dfs = (i)=>{
        if (vis[i]) {
            return 0;
        }
        vis[i] = true;
        let cnt = 1;
        for (const j of g[i]){
            cnt += dfs(j);
        }
        return cnt;
    };
    let [ans, s] = [
        0,
        0
    ];
    for(let i = 0; i < n; ++i){
        const t = dfs(i);
        ans += s * t;
        s += t;
    }
    return ans;
}
```

### Go

> 源码：[2316 Count Unreachable Pairs of Nodes in an Undirected Graph.go](./2316%20Count%20Unreachable%20Pairs%20of%20Nodes%20in%20an%20Undirected%20Graph.go)

```go
// @desc see:https://leetcode.com/problems/count-unreachable-pairs-of-nodes-in-an-undirected-graph/description/

func countPairs(n int, edges [][]int) (ans int64) {
	g := make([][]int, n)
	for _, e := range edges {
		a, b := e[0], e[1]
		g[a] = append(g[a], b)
		g[b] = append(g[b], a)
	}
	vis := make([]bool, n)
	var dfs func(int) int
	dfs = func(i int) int {
		if vis[i] {
			return 0
		}
		vis[i] = true
		cnt := 1
		for _, j := range g[i] {
			cnt += dfs(j)
		}
		return cnt
	}
	var s int64
	for i := 0; i < n; i++ {
		t := int64(dfs(i))
		ans += s * t
		s += t
	}
	return
}
```

### Rust

> 源码：[2316 Count Unreachable Pairs of Nodes in an Undirected Graph.rs](./2316%20Count%20Unreachable%20Pairs%20of%20Nodes%20in%20an%20Undirected%20Graph.rs)

```rust
// @desc see:https://leetcode.com/problems/count-unreachable-pairs-of-nodes-in-an-undirected-graph/description/

impl Solution {
    pub fn count_pairs(n: i32, edges: Vec<Vec<i32>>) -> i64 {
        let n = n as usize;
        let mut g = vec![vec![]; n];
        let mut vis = vec![false; n];
        for e in edges {
            let u = e[0] as usize;
            let v = e[1] as usize;
            g[u].push(v);
            g[v].push(u);
        }

        fn dfs(g: &Vec<Vec<usize>>, vis: &mut Vec<bool>, u: usize) -> i64 {
            if vis[u] {
                return 0;
            }
            vis[u] = true;
            let mut cnt = 1;
            for &v in &g[u] {
                cnt += dfs(g, vis, v);
            }
            cnt
        }

        let mut ans = 0;
        let mut s = 0;
        for u in 0..n {
            let t = dfs(&g, &mut vis, u);
            ans += t * s;
            s += t;
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2316](https://leetcode.cn/problems/count-unreachable-pairs-of-nodes-in-an-undirected-graph/description/) · [LeetCode #2316](https://leetcode.com/problems/count-unreachable-pairs-of-nodes-in-an-undirected-graph/description/)。
