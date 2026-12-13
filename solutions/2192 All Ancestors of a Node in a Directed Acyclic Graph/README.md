# [2192. 有向无环图中一个节点的所有祖先 (All Ancestors of a Node in a Directed Acyclic Graph)](https://leetcode.cn/problems/all-ancestors-of-a-node-in-a-directed-acyclic-graph/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`深度优先搜索`、`广度优先搜索`、`图`、`拓扑排序`、`有向无环图`
>
> [力扣中文题面](https://leetcode.cn/problems/all-ancestors-of-a-node-in-a-directed-acyclic-graph/description/) · [LeetCode 英文题面](https://leetcode.com/problems/all-ancestors-of-a-node-in-a-directed-acyclic-graph/description/) | 源码：[JavaScript](./2192%20All%20Ancestors%20of%20a%20Node%20in%20a%20Directed%20Acyclic%20Graph.js) · [Go](./2192%20All%20Ancestors%20of%20a%20Node%20in%20a%20Directed%20Acyclic%20Graph.go) · [Rust](./2192%20All%20Ancestors%20of%20a%20Node%20in%20a%20Directed%20Acyclic%20Graph.rs)

## 题目描述

<p>给你一个正整数&nbsp;<code>n</code>&nbsp;，它表示一个 <strong>有向无环图</strong>&nbsp;中节点的数目，节点编号为&nbsp;<code>0</code>&nbsp;到&nbsp;<code>n - 1</code>&nbsp;（包括两者）。</p>

<p>给你一个二维整数数组&nbsp;<code>edges</code>&nbsp;，其中&nbsp;<code>edges[i] = [from<sub>i</sub>, to<sub>i</sub>]</code>&nbsp;表示图中一条从&nbsp;<code>from<sub>i</sub></code>&nbsp;到&nbsp;<code>to<sub>i</sub></code>&nbsp;的单向边。</p>

<p>请你返回一个数组&nbsp;<code>answer</code>，其中<em>&nbsp;</em><code>answer[i]</code>是第&nbsp;<code>i</code>&nbsp;个节点的所有&nbsp;<strong>祖先</strong>&nbsp;，这些祖先节点&nbsp;<strong>升序</strong>&nbsp;排序。</p>

<p>如果 <code>u</code>&nbsp;通过一系列边，能够到达 <code>v</code>&nbsp;，那么我们称节点 <code>u</code>&nbsp;是节点 <code>v</code>&nbsp;的 <strong>祖先</strong>&nbsp;节点。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/e1.png" style="width: 322px; height: 265px;"></p>

<pre><b>输入：</b>n = 8, edgeList = [[0,3],[0,4],[1,3],[2,4],[2,7],[3,5],[3,6],[3,7],[4,6]]
<b>输出：</b>[[],[],[],[0,1],[0,2],[0,1,3],[0,1,2,3,4],[0,1,2,3]]
<strong>解释：</strong>
上图为输入所对应的图。
- 节点 0 ，1 和 2 没有任何祖先。
- 节点 3 有 2 个祖先 0 和 1 。
- 节点 4 有 2 个祖先 0 和 2 。
- 节点 5 有 3 个祖先 0 ，1 和 3 。
- 节点 6 有 5 个祖先 0 ，1 ，2 ，3 和 4 。
- 节点 7 有 4 个祖先 0 ，1 ，2 和 3 。
</pre>

<p><strong>示例 2：</strong></p>

<p><img alt="" src="./images/e2.png" style="width: 343px; height: 299px;"></p>

<pre><b>输入：</b>n = 5, edgeList = [[0,1],[0,2],[0,3],[0,4],[1,2],[1,3],[1,4],[2,3],[2,4],[3,4]]
<b>输出：</b>[[],[0],[0,1],[0,1,2],[0,1,2,3]]
<strong>解释：</strong>
上图为输入所对应的图。
- 节点 0 没有任何祖先。
- 节点 1 有 1 个祖先 0 。
- 节点 2 有 2 个祖先 0 和 1 。
- 节点 3 有 3 个祖先 0 ，1 和 2 。
- 节点 4 有 4 个祖先 0 ，1 ，2 和 3 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 1000</code></li>
	<li><code>0 &lt;= edges.length &lt;= min(2000, n * (n - 1) / 2)</code></li>
	<li><code>edges[i].length == 2</code></li>
	<li><code>0 &lt;= from<sub>i</sub>, to<sub>i</sub> &lt;= n - 1</code></li>
	<li><code>from<sub>i</sub> != to<sub>i</sub></code></li>
	<li>图中不会有重边。</li>
	<li>图是 <strong>有向</strong> 且 <strong>无环</strong> 的。</li>
</ul>

## 解题思路（中文）

### 方法一：BFS

> **思考**
>
> DAG 中求每个点的全部祖先，并按编号升序。若对每个点反向 DFS，重复走入边较多时偏慢，且还要去重排序。 $n\le 1000$，从每个点正向遍历子孙，把该点写入子孙的祖先列表， naturally 按起点编号有序。
>
> 先建邻接表，再对每个 $i$ 做 BFS，把 $i$ 追加到所有可达点。访问集合避免重复入队。
>
> 答案数组的每一行在插入时已按 $i$ 递增。

我们先根据二维数组 $\textit{edges}$ 构建邻接表 $g$，其中 $g[i]$ 表示节点 $i$ 的所有后继节点。

然后我们从小到大枚举节点 $i$ 作为祖先节点，使用 BFS 搜索节点 $i$ 的所有后继节点，把节点 $i$ 加入这些后继节点的祖先列表中。

时间复杂度 $O(n^2)$，空间复杂度 $O(n^2)$。其中 $n$ 是节点数。

## Solution Explanation (English)

### Solution 1: BFS

> **Thinking**
>
> List every ancestor of each node in a DAG, sorted by id. Reverse DFS from every node repeats shared in-edges and still needs sorting. With $n\le 1000$ we can walk descendants of each $i$ and append $i$ to those lists, which is already sorted by $i$.
>
> Build the adjacency list, BFS from every $i$, and record $i$ on every reachable node. A visited set prevents re-enqueue.
>
> Each answer row is increasing because sources are enumerated in order.

First, we construct the adjacency list $g$ based on the two-dimensional array $\textit{edges}$, where $g[i]$ represents all successor nodes of node $i$.

Then, we enumerate node $i$ as the ancestor node from small to large, use BFS to search all successor nodes of node $i$, and add node $i$ to the ancestor list of these successor nodes.

The time complexity is $O(n^2)$, and the space complexity is $O(n^2)$, where $n$ is the number of nodes.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入节点数 n 与有向边 edges"]) --> A["构建正向邻接表 g 与答案数组 ans"]
    A --> B["按编号升序枚举起点 s = 0 至 n - 1"]
    B --> C["从 s 出发执行 BFS，用 vis 去重"]
    C --> D["对每个可达后继节点 u，将 s 追加到 ans[u]"]
    D --> B
    B -->|"枚举结束"| Z(["返回各点有序祖先列表 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2192 All Ancestors of a Node in a Directed Acyclic Graph.js](./2192%20All%20Ancestors%20of%20a%20Node%20in%20a%20Directed%20Acyclic%20Graph.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/all-ancestors-of-a-node-in-a-directed-acyclic-graph/description/
 */

/**
 * @param {number} n
 * @param {number[][]} edges
 * @return {number[][]}
 */
function getAncestors(n, edges) {
    const g = Array.from({
        length: n
    }, ()=>[]);
    for (const [u, v] of edges){
        g[u].push(v);
    }
    const ans = Array.from({
        length: n
    }, ()=>[]);
    const bfs = (s)=>{
        const q = [
            s
        ];
        const vis = Array.from({
            length: n
        }, ()=>false);
        vis[s] = true;
        while(q.length){
            const i = q.pop();
            for (const j of g[i]){
                if (!vis[j]) {
                    vis[j] = true;
                    ans[j].push(s);
                    q.push(j);
                }
            }
        }
    };
    for(let i = 0; i < n; ++i){
        bfs(i);
    }
    return ans;
}
```

### Go

> 源码：[2192 All Ancestors of a Node in a Directed Acyclic Graph.go](./2192%20All%20Ancestors%20of%20a%20Node%20in%20a%20Directed%20Acyclic%20Graph.go)

```go
// @desc see:https://leetcode.com/problems/all-ancestors-of-a-node-in-a-directed-acyclic-graph/description/

func getAncestors(n int, edges [][]int) [][]int {
	g := make([][]int, n)
	for _, e := range edges {
		g[e[0]] = append(g[e[0]], e[1])
	}
	ans := make([][]int, n)
	bfs := func(s int) {
		q := []int{s}
		vis := make([]bool, n)
		vis[s] = true
		for len(q) > 0 {
			i := q[0]
			q = q[1:]
			for _, j := range g[i] {
				if !vis[j] {
					vis[j] = true
					q = append(q, j)
					ans[j] = append(ans[j], s)
				}
			}
		}
	}
	for i := 0; i < n; i++ {
		bfs(i)
	}
	return ans
}
```

### Rust

> 源码：[2192 All Ancestors of a Node in a Directed Acyclic Graph.rs](./2192%20All%20Ancestors%20of%20a%20Node%20in%20a%20Directed%20Acyclic%20Graph.rs)

```rust
// @desc see:https://leetcode.com/problems/all-ancestors-of-a-node-in-a-directed-acyclic-graph/description/

use std::collections::HashSet;
use std::mem;

impl Solution {
    fn dfs(states: &mut [Result<Vec<u16>, HashSet<u16>>], node: u16) {
        let node = usize::from(node);
        let state = &mut states[node];

        if state.is_ok() {
            let parents = mem::take(state.as_mut().ok().unwrap());
            let mut ancestors = parents.iter().copied().collect::<HashSet<_>>();

            for parent in parents {
                Self::dfs(states, parent);
                ancestors.extend(states[usize::from(parent)].as_ref().unwrap_err().iter().copied());
            }

            drop(mem::replace(&mut states[node], Err(ancestors)));
        }
    }

    pub fn get_ancestors(n: i32, edges: Vec<Vec<i32>>) -> Vec<Vec<i32>> {
        let n = n.cast_unsigned() as usize;
        let mut states = vec![Vec::new(); n];

        for edge in edges {
            let [from, to] = edge.try_into().ok().unwrap();

            states[usize::from(to as u16)].push(from as u16);
        }

        let mut states = states.into_iter().map(Ok).collect::<Vec<_>>();

        for node in 0..n as _ {
            Self::dfs(&mut states, node);
        }

        states
            .into_iter()
            .map(|state| {
                let mut ancestors = state
                    .unwrap_err()
                    .into_iter()
                    .map(|x| u32::from(x) as _)
                    .collect::<Vec<_>>();

                ancestors.sort_unstable();

                ancestors
            })
            .collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2192](https://leetcode.cn/problems/all-ancestors-of-a-node-in-a-directed-acyclic-graph/description/) · [LeetCode #2192](https://leetcode.com/problems/all-ancestors-of-a-node-in-a-directed-acyclic-graph/description/)。
