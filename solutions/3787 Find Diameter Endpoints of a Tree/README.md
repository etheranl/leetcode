# [3787. 查找树的直径端点 (Find Diameter Endpoints of a Tree) 🔒](https://leetcode.cn/problems/find-diameter-endpoints-of-a-tree/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`广度优先搜索`、`图`
>
> [力扣中文题面](https://leetcode.cn/problems/find-diameter-endpoints-of-a-tree/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-diameter-endpoints-of-a-tree/description/) | 源码：[JavaScript](./3787%20Find%20Diameter%20Endpoints%20of%20a%20Tree.js) · [Go](./3787%20Find%20Diameter%20Endpoints%20of%20a%20Tree.go) · [Rust](./3787%20Find%20Diameter%20Endpoints%20of%20a%20Tree.rs)

## 题目描述

<p>给定一棵编号从 <code>0</code> 到&nbsp;<code>n - 1</code> 的有&nbsp;<code>n</code> 个节点&nbsp;<strong>无向树</strong>。它通过一个长度为&nbsp;<code>n - 1</code>&nbsp;的二维整数数组&nbsp;<code>edges</code>&nbsp;给出，其中&nbsp;<code>edges[i] = [a<sub>i</sub>, b<sub>i</sub>]</code>&nbsp;表示树中的 <code>a<sub>i</sub></code> 和&nbsp;<code>b<sub>i</sub></code>&nbsp;节点之间有一条边。</p>

<p>如果一个节点是树的任何 <strong>直径路径</strong> 的 <strong>端点</strong>，则称其为 <strong>特殊</strong> 节点。</p>

<p>返回一个长度为 <code>n</code> 的二进制字符串 <code>s</code>，其中如果节点&nbsp;<code>i</code> 是特殊的，则 <code>s[i] = '1'</code>，否则 <code>s[i] = '0'</code>。</p>

<p>一棵树的 <strong>直径路径</strong> 是任意两个节点之间的 <strong>最长</strong> 简单路径。一棵树可能有多个直径路径。</p>

<p>路径的 <strong>端点</strong> 是该路径上的 <strong>第一个</strong> 或 <strong>最后一个</strong> 节点。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<p><strong class="example"><img alt="" src="./images/pic1.png" style="width: 291px; height: 51px;" /></strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>n = 3, edges = [[0,1],[1,2]]</span></p>

<p><span class="example-io"><b>输出：</b>"101"</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>这棵树的直径包含 2 个节点。</li>
	<li>唯一的直径路径是从节点 0 到节点 2 的路径。</li>
	<li>这条路径的端点是节点 0 和 2，因此它们是特殊的。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<p><strong class="example"><img alt="" src="./images/pic2.png" /></strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">n = 7, edges = [[0,1],[1,2],[2,3],[3,4],[3,5],[1,6]]</span></p>

<p><span class="example-io"><b>输出：</b>"1000111"</span></p>

<p><strong>解释：</strong></p>

<p>这棵树的直径由 4 条边组成。有 4 条直径路径：</p>

<ul>
	<li>从节点 0 到节点 4 的路径</li>
	<li>从节点 0 到节点 5&nbsp;的路径</li>
	<li>从节点 6&nbsp;到节点 4 的路径</li>
	<li>从节点 6&nbsp;到节点 5&nbsp;的路径</li>
</ul>

<p>特殊节点是节点&nbsp;<code>0, 4, 5, 6</code>，因为它们至少在一个直径路径中是端点。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<p><strong class="example"><img alt="" src="./images/pic3.png" /></strong></p>

<div class="example-block">
<p><b>输入：</b><span class="example-io">n = 2, edges = [[0,1]]</span></p>

<p><span class="example-io"><b>输出：</b>"11"</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>这棵树的直径由 1 条边组成。</li>
	<li>唯一的直径路径是从节点 0 到节点 1 的路径</li>
	<li>这条路径的端点是节点 0 和节点 1，因此它们是特殊的。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>edges.length == n - 1</code></li>
	<li><code>edges[i] = [a<sub>i</sub>, b<sub>i</sub>]</code></li>
	<li><code>0 &lt;= a<sub>i</sub>, b<sub>i</sub> &lt; n</code></li>
	<li>输入保证&nbsp;<code>edges</code>&nbsp;表示一棵合法的树。</li>
</ul>

## 解题思路（中文）

### 方法一：BFS

> **思考**
>
> 树的直径端点可通过两次 BFS 得到：任一点最远为 $a$， $a$ 最远为 $b$，则 $a,b$ 是一条直径。点 $u$ 能作为某条直径端点，当且仅当它到 $a$ 或到 $b$ 的距离等于直径长度。

我们首先将数组 $\textit{edges}$ 转换为邻接表表示的无向图，其中 $g[u]$ 表示与节点 $u$ 相邻的所有节点。

接下来，我们可以使用广度优先搜索（BFS）来找到树的直径端点。具体步骤如下：

1. 从任意节点（例如节点 $0$）开始，使用 BFS 找到距离该节点最远的节点 $a$。
2. 从节点 $a$ 开始，再次使用 BFS 找到距离节点 $a$ 最远的节点 $b$，以及从节点 $a$ 到所有其他节点的距离数组 $\textit{dist1}$。
3. 从节点 $b$ 开始，使用 BFS 找到从节点 $b$ 到所有其他节点的距离数组 $\textit{dist2}$。
4. 树的直径长度为 $\textit{dist1}[b]$。对于每个节点 $i$，如果 $\textit{dist1}[i]$ 或 $\textit{dist2}[i]$ 等于直径长度，则节点 $i$ 是特殊节点。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为节点的数量。

## Solution Explanation (English)

### Solution 1: BFS

> **Thinking**
>
> The endpoints of a tree diameter are found by two BFS passes: a farthest vertex $a$ from an arbitrary start, then a farthest vertex $b$ from $a$. Vertex $u$ is an endpoint of some diameter iff its distance to $a$ or to $b$ equals the diameter length.

We first convert the array $\textit{edges}$ into an adjacency list representation of an undirected graph, where $g[u]$ represents all nodes adjacent to node $u$.

Next, we can use Breadth-First Search (BFS) to find the diameter endpoints of the tree. The specific steps are as follows:

1. Starting from any node (e.g., node $0$), use BFS to find the farthest node $a$ from that node.
2. Starting from node $a$, use BFS again to find the farthest node $b$ from node $a$, as well as the distance array $\textit{dist1}$ from node $a$ to all other nodes.
3. Starting from node $b$, use BFS to find the distance array $\textit{dist2}$ from node $b$ to all other nodes.
4. The diameter length of the tree is $\textit{dist1}[b]$. For each node $i$, if $\textit{dist1}[i]$ or $\textit{dist2}[i]$ equals the diameter length, then node $i$ is a special node.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the number of nodes.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入树节点数 n 与边 edges"]) --> A["构建邻接表并从 0 号点 BFS 找最远点 a"]
    A --> B["从 a 出发 BFS 得距离数组 distA 与最远点 b"]
    B --> C["令直径长度 D = distA[b] 再从 b BFS 得 distB"]
    C --> D["枚举每个节点 u"]
    D --> E{"distA[u] == D 或 distB[u] == D?"}
    E -->|"是"| F["标记 u 为某条直径端点"]
    E -->|"否"| D
    F --> Z(["返回直径端点计数或列表"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3787 Find Diameter Endpoints of a Tree.js](./3787%20Find%20Diameter%20Endpoints%20of%20a%20Tree.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-diameter-endpoints-of-a-tree/description/
 */

function findSpecialNodes(n, edges) {
    const g = Array.from({
        length: n
    }, ()=>[]);
    for (const [a, b] of edges){
        g[a].push(b);
        g[b].push(a);
    }
    const bfs = (start)=>{
        const dist = new Array(n).fill(-1);
        dist[start] = 0;
        const q = [
            start
        ];
        let far = start;
        for (const u of q){
            if (dist[u] > dist[far]) {
                far = u;
            }
            for (const v of g[u]){
                if (dist[v] === -1) {
                    dist[v] = dist[u] + 1;
                    q.push(v);
                }
            }
        }
        return [
            far,
            dist
        ];
    };
    const [a] = bfs(0);
    const [b, dist1] = bfs(a);
    const [, dist2] = bfs(b);
    const d = dist1[b];
    const ans = new Array(n).fill('0');
    for(let i = 0; i < n; i++){
        if (dist1[i] === d || dist2[i] === d) {
            ans[i] = '1';
        }
    }
    return ans.join('');
}
```

### Go

> 源码：[3787 Find Diameter Endpoints of a Tree.go](./3787%20Find%20Diameter%20Endpoints%20of%20a%20Tree.go)

```go
// @desc see:https://leetcode.com/problems/find-diameter-endpoints-of-a-tree/description/

func findSpecialNodes(n int, edges [][]int) string {
	g := make([][]int, n)
	for _, e := range edges {
		a, b := e[0], e[1]
		g[a] = append(g[a], b)
		g[b] = append(g[b], a)
	}

	bfs := func(start int) (int, []int) {
		dist := make([]int, n)
		for i := range dist {
			dist[i] = -1
		}
		dist[start] = 0
		q := make([]int, 0, n)
		q = append(q, start)
		far := start
		for head := 0; head < len(q); head++ {
			u := q[head]
			if dist[u] > dist[far] {
				far = u
			}
			for _, v := range g[u] {
				if dist[v] == -1 {
					dist[v] = dist[u] + 1
					q = append(q, v)
				}
			}
		}
		return far, dist
	}

	a, _ := bfs(0)
	b, dist1 := bfs(a)
	_, dist2 := bfs(b)
	d := dist1[b]

	ans := make([]byte, n)
	for i := range ans {
		ans[i] = '0'
	}
	for i := 0; i < n; i++ {
		if dist1[i] == d || dist2[i] == d {
			ans[i] = '1'
		}
	}
	return string(ans)
}
```

### Rust

> 源码：[3787 Find Diameter Endpoints of a Tree.rs](./3787%20Find%20Diameter%20Endpoints%20of%20a%20Tree.rs)

```rust
// @desc see:https://leetcode.com/problems/find-diameter-endpoints-of-a-tree/description/

use std::collections::VecDeque;

impl Solution {
    pub fn find_special_nodes(n: i32, edges: Vec<Vec<i32>>) -> String {
        let n = n as usize;
        let mut g: Vec<Vec<usize>> = vec![vec![]; n];
        for e in edges {
            let a = e[0] as usize;
            let b = e[1] as usize;
            g[a].push(b);
            g[b].push(a);
        }

        fn bfs(start: usize, g: &Vec<Vec<usize>>) -> (usize, Vec<i32>) {
            let n = g.len();
            let mut dist = vec![-1i32; n];
            let mut q: VecDeque<usize> = VecDeque::new();
            dist[start] = 0;
            q.push_back(start);

            let mut far = start;
            while let Some(u) = q.pop_front() {
                if dist[u] > dist[far] {
                    far = u;
                }
                for &v in &g[u] {
                    if dist[v] == -1 {
                        dist[v] = dist[u] + 1;
                        q.push_back(v);
                    }
                }
            }
            (far, dist)
        }

        let (a, _) = bfs(0, &g);
        let (b, dist1) = bfs(a, &g);
        let (_, dist2) = bfs(b, &g);
        let d = dist1[b];

        let mut ans = vec![b'0'; n];
        for i in 0..n {
            if dist1[i] == d || dist2[i] == d {
                ans[i] = b'1';
            }
        }
        String::from_utf8(ans).unwrap()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3787](https://leetcode.cn/problems/find-diameter-endpoints-of-a-tree/description/) · [LeetCode #3787](https://leetcode.com/problems/find-diameter-endpoints-of-a-tree/description/)。
