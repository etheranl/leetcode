# [2493. 将节点分成尽可能多的组 (Divide Nodes Into the Maximum Number of Groups)](https://leetcode.cn/problems/divide-nodes-into-the-maximum-number-of-groups/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`深度优先搜索`、`广度优先搜索`、`并查集`、`图`
>
> [力扣中文题面](https://leetcode.cn/problems/divide-nodes-into-the-maximum-number-of-groups/description/) · [LeetCode 英文题面](https://leetcode.com/problems/divide-nodes-into-the-maximum-number-of-groups/description/) | 源码：[JavaScript](./2493%20Divide%20Nodes%20Into%20the%20Maximum%20Number%20of%20Groups.js) · [Go](./2493%20Divide%20Nodes%20Into%20the%20Maximum%20Number%20of%20Groups.go) · [Rust](./2493%20Divide%20Nodes%20Into%20the%20Maximum%20Number%20of%20Groups.rs)

## 题目描述

<p>给你一个正整数&nbsp;<code>n</code>&nbsp;，表示一个 <strong>无向</strong>&nbsp;图中的节点数目，节点编号从&nbsp;<code>1</code>&nbsp;到&nbsp;<code>n</code>&nbsp;。</p>

<p>同时给你一个二维整数数组&nbsp;<code>edges</code>&nbsp;，其中&nbsp;<code>edges[i] = [a<sub>i, </sub>b<sub>i</sub>]</code>&nbsp;表示节点&nbsp;<code>a<sub>i</sub></code> 和&nbsp;<code>b<sub>i</sub></code><sub>&nbsp;</sub>之间有一条&nbsp;<strong>双向</strong>&nbsp;边。注意给定的图可能是不连通的。</p>

<p>请你将图划分为&nbsp;<code>m</code>&nbsp;个组（编号从 <strong>1</strong>&nbsp;开始），满足以下要求：</p>

<ul>
	<li>图中每个节点都只属于一个组。</li>
	<li>图中每条边连接的两个点&nbsp;<code>[a<sub>i, </sub>b<sub>i</sub>]</code>&nbsp;，如果&nbsp;<code>a<sub>i</sub></code>&nbsp;属于编号为&nbsp;<code>x</code>&nbsp;的组，<code>b<sub>i</sub></code>&nbsp;属于编号为&nbsp;<code>y</code>&nbsp;的组，那么&nbsp;<code>|y - x| = 1</code>&nbsp;。</li>
</ul>

<p>请你返回最多可以将节点分为多少个组（也就是最大的<em>&nbsp;</em><code>m</code>&nbsp;）。如果没办法在给定条件下分组，请你返回&nbsp;<code>-1</code>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/example1.png" style="width: 352px; height: 201px;"></p>

<pre><b>输入：</b>n = 6, edges = [[1,2],[1,4],[1,5],[2,6],[2,3],[4,6]]
<b>输出：</b>4
<b>解释：</b>如上图所示，
- 节点 5 在第一个组。
- 节点 1 在第二个组。
- 节点 2 和节点 4 在第三个组。
- 节点 3 和节点 6 在第四个组。
所有边都满足题目要求。
如果我们创建第五个组，将第三个组或者第四个组中任何一个节点放到第五个组，至少有一条边连接的两个节点所属的组编号不符合题目要求。
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>n = 3, edges = [[1,2],[2,3],[3,1]]
<b>输出：</b>-1
<b>解释：</b>如果我们将节点 1 放入第一个组，节点 2 放入第二个组，节点 3 放入第三个组，前两条边满足题目要求，但第三条边不满足题目要求。
没有任何符合题目要求的分组方式。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 500</code></li>
	<li><code>1 &lt;= edges.length &lt;= 10<sup>4</sup></code></li>
	<li><code>edges[i].length == 2</code></li>
	<li><code>1 &lt;= a<sub>i</sub>, b<sub>i</sub> &lt;= n</code></li>
	<li><code>a<sub>i</sub> != b<sub>i</sub></code></li>
	<li>两个点之间至多只有一条边。</li>
</ul>

## 解题思路（中文）

### 方法一：BFS + 枚举

> **思考**
>
> 分组要求相邻点组号差 $1$，故图必须是二分图，一组连通块的最大组数是其最大 BFS 深度。 $n \le 500$，对每个起点 BFS：距离差不为 $1$ 则不是二分图；用分量中最小编号作根，记录该分量见过的最大深度，最后对各分量求和。

由于题目给定的图可能是不连通的，所以我们需要对每个连通分量进行处理，找出每个连通分量的最大分组数，累加得到最终结果。

我们可以枚举每一个点作为第一组的节点，然后使用 BFS 遍历整个连通分量，用一个数组 $d$ 记录每个连通分量的最大分组数。在代码实现上，我们使用连通分量中的最小节点作为该连通分量的根节点。

在 BFS 的过程中，我们使用一个队列 $q$ 存储当前遍历到的节点，用一个数组 $\textit{dist}$ 记录每个节点到起始节点的距离，用一个变量 $mx$ 记录当前连通分量的最大深度，用一个变量 $\textit{root}$ 记录当前连通分量的根节点。

在遍历过程中，如果发现某个节点 $b$ 的 $\textit{dist}[b]$ 为 $0$，说明 $b$ 还没有被遍历到，我们将 $b$ 的距离设为 $\textit{dist}[a] + 1$，更新 $mx$，并将 $b$ 加入队列 $q$ 中。如果 $b$ 的距离已经被更新过，我们检查 $b$ 和 $a$ 之间的距离是否为 $1$，如果不是，说明无法满足题目要求，直接返回 $-1$。

时间复杂度 $O(n(n + m))$，空间复杂度 $O(n + m)$。其中 $n$ 和 $m$ 分别为节点数和边数。

## Solution Explanation (English)

### Solution 1: BFS + Enumeration

> **Thinking**
>
> Adjacent group numbers must differ by $1$, so the graph is bipartite and a component's best grouping is its maximum BFS depth. With $n\le 500$, BFS from every start: a distance gap other than $1$ fails. Use the smallest index as the component root, keep the best depth seen, and sum over roots.

Given that the graph provided by the problem may be disconnected, we need to process each connected component, find the maximum number of groups in each connected component, and accumulate them to get the final result.

We can enumerate each node as the node of the first group, then use BFS to traverse the entire connected component, and use an array $d$ to record the maximum number of groups in each connected component. In the code implementation, we use the smallest node in the connected component as the root node of this connected component.

During the BFS process, we use a queue $q$ to store the nodes currently traversed, use an array $\textit{dist}$ to record the distance from each node to the starting node, use a variable $mx$ to record the maximum depth of the current connected component, and use a variable $\textit{root}$ to record the root node of the current connected component.

During the traversal, if we find that the $\textit{dist}[b]$ of a certain node $b$ is $0$, it means that $b$ has not been traversed yet. We set the distance of $b$ to $\textit{dist}[a] + 1$, update $mx$, and add $b$ to the queue $q$. If the distance of $b$ has been updated, we check whether the distance between $b$ and $a$ is $1$. If not, it means that the problem requirements cannot be met, so we directly return $-1$.

The time complexity is $O(n(n + m))$, and the space complexity is $O(n + m)$, where $n$ and $m$ are the number of nodes and edges respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入节点数 n 与边集 edges"]) --> A["构建无向图邻接表 g"]
    A --> B["枚举每个节点 i 作为起点执行 BFS 分层"]
    B --> C{"相邻节点层号之差是否均为 1?"}
    C -->|"否"| D(["存在奇环非二分图，返回 -1"])
    C -->|"是"| E["取该连通块最小编号为键记录最大层深"]
    E -->|"枚举结束"| F["将各独立连通块记录的最大深度求和"]
    F --> Z(["返回最大分组总数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2493 Divide Nodes Into the Maximum Number of Groups.js](./2493%20Divide%20Nodes%20Into%20the%20Maximum%20Number%20of%20Groups.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/divide-nodes-into-the-maximum-number-of-groups/description/
 */

/**
 * @param {number} n
 * @param {number[][]} edges
 * @return {number}
 */
var magnificentSets = function (n, edges) {
    const g = Array.from({ length: n }, () => []);
    for (const [a, b] of edges) {
        g[a - 1].push(b - 1);
        g[b - 1].push(a - 1);
    }
    const d = Array(n).fill(0);
    for (let i = 0; i < n; ++i) {
        const q = [i];
        const dist = Array(n).fill(0);
        dist[i] = 1;
        let mx = 1;
        let root = i;
        while (q.length) {
            const a = q.shift();
            root = Math.min(root, a);
            for (const b of g[a]) {
                if (dist[b] === 0) {
                    dist[b] = dist[a] + 1;
                    mx = Math.max(mx, dist[b]);
                    q.push(b);
                } else if (Math.abs(dist[b] - dist[a]) !== 1) {
                    return -1;
                }
            }
        }
        d[root] = Math.max(d[root], mx);
    }
    return d.reduce((a, b) => a + b);
};
```

### Go

> 源码：[2493 Divide Nodes Into the Maximum Number of Groups.go](./2493%20Divide%20Nodes%20Into%20the%20Maximum%20Number%20of%20Groups.go)

```go
// @desc see:https://leetcode.com/problems/divide-nodes-into-the-maximum-number-of-groups/description/

func magnificentSets(n int, edges [][]int) (ans int) {
	g := make([][]int, n)
	for _, e := range edges {
		a, b := e[0]-1, e[1]-1
		g[a] = append(g[a], b)
		g[b] = append(g[b], a)
	}
	d := make([]int, n)
	for i := range d {
		q := []int{i}
		dist := make([]int, n)
		dist[i] = 1
		mx := 1
		root := i
		for len(q) > 0 {
			a := q[0]
			q = q[1:]
			root = min(root, a)
			for _, b := range g[a] {
				if dist[b] == 0 {
					dist[b] = dist[a] + 1
					mx = max(mx, dist[b])
					q = append(q, b)
				} else if abs(dist[b]-dist[a]) != 1 {
					return -1
				}
			}
		}
		d[root] = max(d[root], mx)
	}
	for _, x := range d {
		ans += x
	}
	return
}

func abs(x int) int {
	if x < 0 {
		return -x
	}
	return x
}
```

### Rust

> 源码：[2493 Divide Nodes Into the Maximum Number of Groups.rs](./2493%20Divide%20Nodes%20Into%20the%20Maximum%20Number%20of%20Groups.rs)

```rust
// @desc see:https://leetcode.com/problems/divide-nodes-into-the-maximum-number-of-groups/description/

impl Solution {
    pub fn magnificent_sets(n: i32, edges: Vec<Vec<i32>>) -> i32 {
        0
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [tan-wei/leetcode-rust](https://github.com/tan-wei/leetcode-rust)。
- 题目来源：[力扣中文 #2493](https://leetcode.cn/problems/divide-nodes-into-the-maximum-number-of-groups/description/) · [LeetCode #2493](https://leetcode.com/problems/divide-nodes-into-the-maximum-number-of-groups/description/)。
