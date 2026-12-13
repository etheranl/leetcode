# [1377. T 秒后青蛙的位置 (Frog Position After T Seconds)](https://leetcode.cn/problems/frog-position-after-t-seconds/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`广度优先搜索`、`图`
>
> [力扣中文题面](https://leetcode.cn/problems/frog-position-after-t-seconds/description/) · [LeetCode 英文题面](https://leetcode.com/problems/frog-position-after-t-seconds/description/) | 源码：[JavaScript](./1377%20Frog%20Position%20After%20T%20Seconds.js) · [Go](./1377%20Frog%20Position%20After%20T%20Seconds.go) · [Rust](./1377%20Frog%20Position%20After%20T%20Seconds.rs)

## 题目描述

<p>给你一棵由 <code>n</code> 个顶点组成的无向树，顶点编号从 <code>1</code> 到 <code>n</code>。青蛙从 <strong>顶点 1</strong> 开始起跳。规则如下：</p>

<ul>
	<li>在一秒内，青蛙从它所在的当前顶点跳到另一个 <strong>未访问</strong> 过的顶点（如果它们直接相连）。</li>
	<li>青蛙无法跳回已经访问过的顶点。</li>
	<li>如果青蛙可以跳到多个不同顶点，那么它跳到其中任意一个顶点上的机率都相同。</li>
	<li>如果青蛙不能跳到任何未访问过的顶点上，那么它每次跳跃都会停留在原地。</li>
</ul>

<p>无向树的边用数组 <code>edges</code> 描述，其中 <code>edges[i] = [a<sub>i</sub>, b<sub>i</sub>]</code> 意味着存在一条直接连通 <code>a<sub>i</sub></code> 和 <code>b<sub>i</sub></code> 两个顶点的边。</p>

<p>返回青蛙在 <em><code>t</code></em> 秒后位于目标顶点 <em><code>target</code> </em>上的概率。与实际答案相差不超过 <code>10<sup>-5</sup></code> 的结果将被视为正确答案。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img src="./images/frog1.jpg" /></p>

<pre>
<strong>输入：</strong>n = 7, edges = [[1,2],[1,3],[1,7],[2,4],[2,6],[3,5]], t = 2, target = 4
<strong>输出：</strong>0.16666666666666666 
<strong>解释：</strong>上图显示了青蛙的跳跃路径。青蛙从顶点 1 起跳，第 <strong>1 秒</strong> 有 1/3 的概率跳到顶点 2 ，然后第 <strong>2 秒</strong> 有 1/2 的概率跳到顶点 4，因此青蛙在 2 秒后位于顶点 4 的概率是 1/3 * 1/2 = 1/6 = 0.16666666666666666 。 
</pre>

<p><strong>示例 2：</strong></p>

<p><img src="./images/frog2.jpg" /></p>

<pre>
<strong>输入：</strong>n = 7, edges = [[1,2],[1,3],[1,7],[2,4],[2,6],[3,5]], t = 1, target = 7
<strong>输出：</strong>0.3333333333333333
<strong>解释：</strong>上图显示了青蛙的跳跃路径。青蛙从顶点 1 起跳，有 1/3 = 0.3333333333333333 的概率能够 <strong>1 秒</strong> 后跳到顶点 7 。 
</pre>

<p>&nbsp;</p>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 100</code></li>
	<li><code>edges.length == n - 1</code></li>
	<li><code>edges[i].length == 2</code></li>
	<li><code>1 &lt;= a<sub>i</sub>, b<sub>i</sub>&nbsp;&lt;= n</code></li>
	<li><code>1 &lt;= t &lt;= 50</code></li>
	<li><code>1 &lt;= target &lt;= n</code></li>
</ul>

## 解题思路（中文）

### 方法一：BFS

> **思考**
>
> 树上青蛙每秒等概率跳到未访问邻居，求 $t$ 秒在 $\textit{target}$ 的概率。路径唯一，按秒 BFS 即可携带概率。出队时若已是目标：无未访问邻居或时间用尽则停在此处，返回当前概率，否则还会跳走，概率为 $0$。否则把概率均分给未访问邻居并标记访问。

我们先根据题目给出的无向树的边，建立一个邻接表 $g$，其中 $g[u]$ 表示顶点 $u$ 的所有相邻顶点。

然后，我们定义以下数据结构：

- 队列 $q$，用于存储每一轮搜索的顶点及其概率，初始时 $q = [(1, 1.0)]$，表示青蛙在顶点 $1$ 的概率为 $1.0$；
- 数组 $\textit{vis}$，用于记录每个顶点是否被访问过，初始时 $\textit{vis}[1] = \textit{true}$，其余元素均为 $\textit{false}$。

接下来，我们开始进行广度优先搜索。

在每一轮搜索中，我们每次取出队首元素 $(u, p)$，其中 $u$ 和 $p$ 分别表示当前顶点及其概率。当前顶点 $u$ 的相邻顶点中未被访问过的顶点的个数记为 $\textit{cnt}$。

- 如果 $u = \textit{target}$，说明青蛙已经到达目标顶点，此时我们判断青蛙是否在 $t$ 秒到达目标顶点，或者不到 $t$ 秒到达目标顶点但是无法再跳跃到其它顶点（即 $t=0$ 或者 $\textit{cnt}=0$）。如果是，则返回 $p$，否则返回 $0$。
- 如果 $u \neq \textit{target}$，那么我们将概率 $p$ 均分给 $u$ 的所有未被访问过的相邻顶点，然后将这些顶点加入队列 $q$ 中，并且将这些顶点标记为已访问。

在一轮搜索结束后，我们将 $t$ 减少 $1$，然后继续进行下一轮搜索，直到队列为空或者 $t \lt 0$。

最后，若青蛙仍然没有到达目标顶点，那么我们返回 $0$。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是无向树的顶点数。

## Solution Explanation (English)

### Solution 1: BFS

> **Thinking**
>
> A frog jumps uniformly to an unvisited neighbor; we want the probability of sitting at $\textit{target}$ after $t$ seconds. The tree path is unique, so BFS by second carries the probability. If the dequeued node is the target, we return that probability when no unused neighbor remains or time is up; otherwise the frog must leave and the answer is $0$. Other nodes split the probability among unseen neighbors.

First, based on the undirected tree edges given in the problem, we construct an adjacency list $g$, where $g[u]$ represents all adjacent vertices of vertex $u$.

Then, we define the following data structures:

- Queue $q$, used to store the vertices and their probabilities for each round of search. Initially, $q = [(1, 1.0)]$, indicating that the probability of the frog being at vertex $1$ is $1.0$;
- Array $\textit{vis}$, used to record whether each vertex has been visited. Initially, $\textit{vis}[1] = \textit{true}$, and all other elements are $\textit{false}$.

Next, we start the breadth-first search.

In each round of search, we take out the head element $(u, p)$ of the queue, where $u$ and $p$ represent the current vertex and its probability, respectively. The number of unvisited adjacent vertices of the current vertex $u$ is denoted as $\textit{cnt}$.

- If $u = \textit{target}$, it means that the frog has reached the target vertex. At this time, we judge whether the frog reaches the target vertex in $t$ seconds, or it reaches the target vertex in less than $t$ seconds but cannot jump to other vertices (i.e., $t=0$ or $\textit{cnt}=0$). If so, return $p$, otherwise return $0$.
- If $u \neq \textit{target}$, we evenly distribute the probability $p$ to all unvisited adjacent vertices of $u$, then add these vertices to the queue $q$, and mark these vertices as visited.

At the end of a round of search, we decrease $t$ by $1$, and then continue the next round of search until the queue is empty or $t \lt 0$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入树边集 edges、时间 t 与目标 target"]) --> A["建邻接表 g, 队列初始化 (1, 1.0), 标记 1 已访问"]
    A --> B["按秒 BFS 逐层出队节点 u 及其概率 p"]
    B --> C["统计 u 的未访问邻居个数 cnt"]
    C --> D{"u 等于 target?"}
    D -->|"是"| E{"剩余时间 t=0 或无未访问邻居 cnt=0?"}
    E -->|"是"| Z(["返回当前概率 p"])
    E -->|"否"| F(["青蛙会继续跳走, 返回 0"])
    D -->|"否"| G["将概率 p / cnt 分配给各未访问邻居入队"]
    G --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1377 Frog Position After T Seconds.js](./1377%20Frog%20Position%20After%20T%20Seconds.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/frog-position-after-t-seconds/description/
 */

/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {number} t
 * @param {number} target
 * @return {number}
 */
function frogPosition(n, edges, t, target) {
    const g = Array.from({
        length: n + 1
    }, ()=>[]);
    for (const [u, v] of edges){
        g[u].push(v);
        g[v].push(u);
    }
    const q = [
        [
            1,
            1
        ]
    ];
    const vis = Array.from({
        length: n + 1
    }, ()=>false);
    vis[1] = true;
    for(; q.length > 0 && t >= 0; --t){
        for(let k = q.length; k > 0; --k){
            const [u, p] = q.shift();
            const cnt = g[u].length - (u === 1 ? 0 : 1);
            if (u === target) {
                return cnt * t === 0 ? p : 0;
            }
            for (const v of g[u]){
                if (!vis[v]) {
                    vis[v] = true;
                    q.push([
                        v,
                        p / cnt
                    ]);
                }
            }
        }
    }
    return 0;
}
```

### Go

> 源码：[1377 Frog Position After T Seconds.go](./1377%20Frog%20Position%20After%20T%20Seconds.go)

```go
// @desc see:https://leetcode.com/problems/frog-position-after-t-seconds/description/

func frogPosition(n int, edges [][]int, t int, target int) float64 {
	g := make([][]int, n+1)
	for _, e := range edges {
		u, v := e[0], e[1]
		g[u] = append(g[u], v)
		g[v] = append(g[v], u)
	}
	type pair struct {
		u int
		p float64
	}
	q := []pair{{1, 1}}
	vis := make([]bool, n+1)
	vis[1] = true
	for ; len(q) > 0 && t >= 0; t-- {
		for k := len(q); k > 0; k-- {
			u, p := q[0].u, q[0].p
			q = q[1:]
			cnt := len(g[u])
			if u != 1 {
				cnt--
			}
			if u == target {
				if cnt*t == 0 {
					return p
				}
				return 0
			}
			for _, v := range g[u] {
				if !vis[v] {
					vis[v] = true
					q = append(q, pair{v, p / float64(cnt)})
				}
			}
		}
	}
	return 0
}
```

### Rust

> 源码：[1377 Frog Position After T Seconds.rs](./1377%20Frog%20Position%20After%20T%20Seconds.rs)

```rust
// @desc see:https://leetcode.com/problems/frog-position-after-t-seconds/description/

use std::ops::ControlFlow;

struct Context {
    tree: Vec<Vec<usize>>,
    target_step: usize,
    target: usize,
}

impl Solution {
    fn dfs(context: &Context, current: usize, parent: usize, probability: f64, step: usize) -> ControlFlow<f64> {
        if current == context.target {
            ControlFlow::Break(if step == context.target_step || context.tree[current].len() == 1 {
                probability
            } else {
                0.0
            })
        } else {
            if step < context.target_step {
                let children = context.tree[current].as_slice();

                if children.len() != 1 {
                    #[expect(clippy::cast_precision_loss, reason = "optimal")]
                    let child_probability = probability / (children.len() - 1) as f64;

                    let child_step = step + 1;

                    for &child in &context.tree[current] {
                        if child != parent {
                            Self::dfs(context, child, current, child_probability, child_step)?;
                        }
                    }
                }
            }

            ControlFlow::Continue(())
        }
    }

    pub fn frog_position(n: i32, edges: Vec<Vec<i32>>, t: i32, target: i32) -> f64 {
        let mut context = Context {
            tree: vec![Vec::new(); n as _],
            target_step: t as _,
            target: target as usize - 1,
        };

        context.tree[0].push(usize::MAX);

        for edge in edges {
            let [from, to] = edge.try_into().ok().unwrap();
            let from = from as usize - 1;
            let to = to as usize - 1;

            context.tree[from].push(to);
            context.tree[to].push(from);
        }

        match Self::dfs(&context, 0, usize::MAX, 1.0, 0) {
            ControlFlow::Continue(()) => 0.0,
            ControlFlow::Break(result) => result,
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1377](https://leetcode.cn/problems/frog-position-after-t-seconds/description/) · [LeetCode #1377](https://leetcode.com/problems/frog-position-after-t-seconds/description/)。
