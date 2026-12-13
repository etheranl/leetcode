# [1168. 水资源分配优化 (Optimize Water Distribution in a Village) 🔒](https://leetcode.cn/problems/optimize-water-distribution-in-a-village/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`并查集`、`图`、`Kruskal 算法`、`最小生成树`、`Prim 算法`、`堆（优先队列）`、`Boruvka 算法`
>
> [力扣中文题面](https://leetcode.cn/problems/optimize-water-distribution-in-a-village/description/) · [LeetCode 英文题面](https://leetcode.com/problems/optimize-water-distribution-in-a-village/description/) | 源码：[JavaScript](./1168%20Optimize%20Water%20Distribution%20in%20a%20Village.js) · [Go](./1168%20Optimize%20Water%20Distribution%20in%20a%20Village.go) · [Rust](./1168%20Optimize%20Water%20Distribution%20in%20a%20Village.rs)

## 题目描述

<p>村里面一共有 <code>n</code> 栋房子。我们希望通过建造水井和铺设管道来为所有房子供水。</p>

<p>对于每个房子&nbsp;<code>i</code>，我们有两种可选的供水方案：一种是直接在房子内建造水井，成本为&nbsp;<code>wells[i - 1]</code>&nbsp;（注意 <code>-1</code> ，因为 <strong>索引从0开始</strong> ）；另一种是从另一口井铺设管道引水，数组&nbsp;<code>pipes</code>&nbsp;给出了在房子间铺设管道的成本，其中每个&nbsp;<code>pipes[j] = [house1<sub>j</sub>, house2<sub>j</sub>, cost<sub>j</sub>]</code>&nbsp;代表用管道将&nbsp;<code>house1<sub>j</sub></code>&nbsp;和&nbsp;<code>house2<sub>j</sub></code>连接在一起的成本。连接是双向的。</p>

<p>请返回 <em>为所有房子都供水的最低总成本</em> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><strong><img alt="" src="./images/1359_ex1.png" /></strong></p>

<pre>
<strong>输入：</strong>n = 3, wells = [1,2,2], pipes = [[1,2,1],[2,3,1]]
<strong>输出：</strong>3
<strong>解释： </strong>
上图展示了铺设管道连接房屋的成本。
最好的策略是在第一个房子里建造水井（成本为 1），然后将其他房子铺设管道连起来（成本为 2），所以总成本为 3。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>n = 2, wells = [1,1], pipes = [[1,2,1]]
<strong>输出：</strong>2
<strong>解释：</strong>我们可以用以下三种方法中的一种来提供低成本的水:
选项1:
在1号房子里面建一口井，成本为1
在房子2内建造井，成本为1
总成本是2。
选项2:
在1号房子里面建一口井，成本为1
-花费1连接房子2和房子1。
总成本是2。
选项3:
在房子2内建造井，成本为1
-花费1连接房子1和房子2。
总成本是2。
注意，我们可以用cost 1或cost 2连接房子1和房子2，但我们总是选择最便宜的选项。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= n &lt;= 10<sup>4</sup></code></li>
	<li><code>wells.length == n</code></li>
	<li><code>0 &lt;= wells[i] &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= pipes.length &lt;= 10<sup>4</sup></code></li>
	<li><code>pipes[j].length == 3</code></li>
	<li><code>1 &lt;= house1<sub>j</sub>, house2<sub>j</sub>&nbsp;&lt;= n</code></li>
	<li><code>0 &lt;= cost<sub>j</sub>&nbsp;&lt;= 10<sup>5</sup></code></li>
	<li><code>house1<sub>j</sub>&nbsp;!= house2<sub>j</sub></code></li>
</ul>

## 解题思路（中文）

### 方法一：Kruskal 算法（最小生成树）

> **思考**
>
> 每座房屋可自建井或经管道连到已有水源。引入虚点 $0$，建井视为 $0$ 到该房屋的边，问题化为 $n+1$ 个点的最小生成树。边按费用排序后用并查集合并，连通块从 $n$ 减到 $0$（虚点与 $n$ 座房屋已全连通）即得最小费用。

我们假设有一个水井编号为 $0$，那么我们可以将每个房子与水井 $0$ 之间的连通性看作是一条边，每条边的权值为该房子建造水井的成本。同时，我们将每个房子之间的连通性也看作是一条边，每条边的权值为铺设管道的成本。这样一来，我们就可以将本题转化成求一张无向图的最小生成树的问题。

我们可以使用 Kruskal 算法求出无向图的最小生成树。我们先把水井 $0$ 与房子之间的一条边加入 $\textit{pipes}$ 数组中，然后将 $\textit{pipes}$ 数组按照边权值从小到大排序。随后，我们遍历每一条边，如果这条边连接了不同的连通分量，我们就选用这条边，并将对应连通分量合并。如果当前的连通分量恰好为 $1$，那么我们就找到了最小生成树，此时的答案即为当前边权值，我们将其返回即可。

时间复杂度 $O((m + n) \log (m + n))$，空间复杂度 $O(m + n)$。其中 $m$ 和 $n$ 分别是 $\textit{pipes}$ 数组和 $\textit{wells}$ 数组的长度。

## Solution Explanation (English)

### Solution 1: Kruskal's Algorithm (Minimum Spanning Tree)

> **Thinking**
>
> A house may sink its own well or connect through pipes. Add a virtual node $0$ whose edges to houses are well costs; the instance is an MST on $n+1$ vertices. Sort edges by cost and union them until $n$ merges remain (all houses touch $0$), which is the minimum cost.

We assume that there is a well with the number $0$. Then we can consider the connectivity between each house and the well $0$ as an edge, and the weight of each edge is the cost of building a well for that house. At the same time, we consider the connectivity between each house as an edge, and the weight of each edge is the cost of laying a pipe. In this way, we can transform this problem into finding the minimum spanning tree of an undirected graph.

We can use Kruskal's algorithm to find the minimum spanning tree of the undirected graph. First, we add an edge between the well $0$ and the house to the $\textit{pipes}$ array, and then sort the $\textit{pipes}$ array in ascending order of edge weights. Then, we traverse each edge. If this edge connects different connected components, we choose this edge and merge the corresponding connected components. If the current connected component is exactly $1$, then we have found the minimum spanning tree. The answer at this time is the current edge weight, and we return it.

The time complexity is $O((m + n) \log (m + n))$, and the space complexity is $O(m + n)$, where $m$ and $n$ are the lengths of the $\textit{pipes}$ array and the $\textit{wells}$ array, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入房屋数 n, 建井费 wells 与管道 pipes"]) --> A["引入虚点 0, 将建井视为 (0, i, wells[i]) 边"]
    A --> B["将全部边按费用升序排序并初始化并查集"]
    B --> C["遍历边 (u, v, cost)"]
    C --> D{"find(u) ≠ find(v)?"}
    D -->|"是"| E["合并两点并累加费用 cost"]
    D -->|"否"| C
    E --> F{"已合并 n 条边连通?"}
    F -->|"否"| C
    F -->|"是"| Z(["返回最小供水总费用"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1168 Optimize Water Distribution in a Village.js](./1168%20Optimize%20Water%20Distribution%20in%20a%20Village.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/optimize-water-distribution-in-a-village/description/
 */

function minCostToSupplyWater(n, wells, pipes) {
    for(let i = 0; i < n; ++i){
        pipes.push([
            0,
            i + 1,
            wells[i]
        ]);
    }
    pipes.sort((a, b)=>a[2] - b[2]);
    const p = Array(n + 1).fill(0).map((_, i)=>i);
    const find = (x)=>{
        if (p[x] !== x) {
            p[x] = find(p[x]);
        }
        return p[x];
    };
    let ans = 0;
    for (const [a, b, c] of pipes){
        const pa = find(a);
        const pb = find(b);
        if (pa === pb) {
            continue;
        }
        p[pa] = pb;
        ans += c;
        if (--n === 0) {
            break;
        }
    }
    return ans;
}
```

### Go

> 源码：[1168 Optimize Water Distribution in a Village.go](./1168%20Optimize%20Water%20Distribution%20in%20a%20Village.go)

```go
// @desc see:https://leetcode.com/problems/optimize-water-distribution-in-a-village/description/

func minCostToSupplyWater(n int, wells []int, pipes [][]int) (ans int) {
	for i, w := range wells {
		pipes = append(pipes, []int{0, i + 1, w})
	}
	sort.Slice(pipes, func(i, j int) bool { return pipes[i][2] < pipes[j][2] })
	p := make([]int, n+1)
	for i := range p {
		p[i] = i
	}
	var find func(int) int
	find = func(x int) int {
		if p[x] != x {
			p[x] = find(p[x])
		}
		return p[x]
	}

	for _, x := range pipes {
		pa, pb := find(x[0]), find(x[1])
		if pa == pb {
			continue
		}
		p[pa] = pb
		ans += x[2]
		n--
		if n == 0 {
			break
		}
	}
	return
}
```

### Rust

> 源码：[1168 Optimize Water Distribution in a Village.rs](./1168%20Optimize%20Water%20Distribution%20in%20a%20Village.rs)

```rust
// @desc see:https://leetcode.com/problems/optimize-water-distribution-in-a-village/description/

struct UnionFind {
    p: Vec<usize>,
    size: Vec<usize>,
}

impl UnionFind {
    fn new(n: usize) -> Self {
        let p: Vec<usize> = (0..n).collect();
        let size = vec![1; n];
        UnionFind { p, size }
    }

    fn find(&mut self, x: usize) -> usize {
        if self.p[x] != x {
            self.p[x] = self.find(self.p[x]);
        }
        self.p[x]
    }

    fn union(&mut self, a: usize, b: usize) -> bool {
        let pa = self.find(a);
        let pb = self.find(b);
        if pa == pb {
            false
        } else if self.size[pa] > self.size[pb] {
            self.p[pb] = pa;
            self.size[pa] += self.size[pb];
            true
        } else {
            self.p[pa] = pb;
            self.size[pb] += self.size[pa];
            true
        }
    }
}

impl Solution {
    pub fn min_cost_to_supply_water(n: i32, wells: Vec<i32>, pipes: Vec<Vec<i32>>) -> i32 {
        let n = n as usize;
        let mut pipes = pipes;
        for i in 0..n {
            pipes.push(vec![0, (i + 1) as i32, wells[i]]);
        }
        pipes.sort_by(|a, b| a[2].cmp(&b[2]));
        let mut uf = UnionFind::new(n + 1);
        let mut ans = 0;
        for pipe in pipes {
            let a = pipe[0] as usize;
            let b = pipe[1] as usize;
            let c = pipe[2];
            if uf.union(a, b) {
                ans += c;
                if n == 0 {
                    break;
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
- 题目来源：[力扣中文 #1168](https://leetcode.cn/problems/optimize-water-distribution-in-a-village/description/) · [LeetCode #1168](https://leetcode.com/problems/optimize-water-distribution-in-a-village/description/)。
