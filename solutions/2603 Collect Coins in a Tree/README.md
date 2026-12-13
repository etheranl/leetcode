# [2603. 收集树中金币 (Collect Coins in a Tree)](https://leetcode.cn/problems/collect-coins-in-a-tree/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`树`、`图`、`拓扑排序`、`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/collect-coins-in-a-tree/description/) · [LeetCode 英文题面](https://leetcode.com/problems/collect-coins-in-a-tree/description/) | 源码：[JavaScript](./2603%20Collect%20Coins%20in%20a%20Tree.js) · [Go](./2603%20Collect%20Coins%20in%20a%20Tree.go) · [Rust](./2603%20Collect%20Coins%20in%20a%20Tree.rs)

## 题目描述

<p>给你一个 <code>n</code>&nbsp;个节点的无向无根树，节点编号从&nbsp;<code>0</code>&nbsp;到&nbsp;<code>n - 1</code>&nbsp;。给你整数&nbsp;<code>n</code>&nbsp;和一个长度为 <code>n - 1</code>&nbsp;的二维整数数组 <code>edges</code>&nbsp;，其中&nbsp;<code>edges[i] = [a<sub>i</sub>, b<sub>i</sub>]</code>&nbsp;表示树中节点&nbsp;<code>a<sub>i</sub></code> 和&nbsp;<code>b<sub>i</sub></code>&nbsp;之间有一条边。再给你一个长度为 <code>n</code>&nbsp;的数组&nbsp;<code>coins</code>&nbsp;，其中&nbsp;<code>coins[i]</code> 可能为&nbsp;<code>0</code>&nbsp;也可能为&nbsp;<code>1</code>&nbsp;，<code>1</code>&nbsp;表示节点 <code>i</code>&nbsp;处有一个金币。</p>

<p>一开始，你需要选择树中任意一个节点出发。你可以执行下述操作任意次：</p>

<ul>
	<li>收集距离当前节点距离为 <code>2</code>&nbsp;以内的所有金币，或者</li>
	<li>移动到树中一个相邻节点。</li>
</ul>

<p>你需要收集树中所有的金币，并且回到出发节点，请你返回最少经过的边数。</p>

<p>如果你多次经过一条边，每一次经过都会给答案加一。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/graph-2.png" style="width: 522px; height: 522px;"></p>

<pre><b>输入：</b>coins = [1,0,0,0,0,1], edges = [[0,1],[1,2],[2,3],[3,4],[4,5]]
<b>输出：</b>2
<b>解释：</b>从节点 2 出发，收集节点 0 处的金币，移动到节点 3 ，收集节点 5 处的金币，然后移动回节点 2 。
</pre>

<p><strong>示例 2：</strong></p>

<p><img alt="" src="./images/graph-4.png" style="width: 522px; height: 522px;"></p>

<pre><b>输入：</b>coins = [0,0,0,1,1,0,0,1], edges = [[0,1],[0,2],[1,3],[1,4],[2,5],[5,6],[5,7]]
<b>输出：</b>2
<b>解释：</b>从节点 0 出发，收集节点 4 和 3 处的金币，移动到节点 2 处，收集节点 7 处的金币，移动回节点 0 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == coins.length</code></li>
	<li><code>1 &lt;= n &lt;= 3 * 10<sup>4</sup></code></li>
	<li><code>0 &lt;= coins[i] &lt;= 1</code></li>
	<li><code>edges.length == n - 1</code></li>
	<li><code>edges[i].length == 2</code></li>
	<li><code>0 &lt;= a<sub>i</sub>, b<sub>i</sub> &lt; n</code></li>
	<li><code>a<sub>i</sub> != b<sub>i</sub></code></li>
	<li><code>edges</code>&nbsp;表示一棵合法的树。</li>
</ul>

## 解题思路（中文）

### 方法一：拓扑排序

> **思考**
>
> 收集全部金币后须回到起点，每条边至多走两次。若对整棵树做欧拉遍历，会把远离金币的枝条和「站在距金币 $2$ 步处即可收取」的叶子一并计入。 $n \le 10^5$，需要线性剥层。
>
> 无金币的叶子永远不必访问，可反复删去直至剩下的叶子都带金币。题目允许距离 $2$ 内收取，故再剥两层叶子后，剩余连通块才是必须往返的骨架。
>
> 用队列做拓扑式删叶：先清掉无金币叶子，再删两轮当前叶子，最后统计仍两端都在骨架上的边数并乘 $2$。

我们先将 $\textit{edges}$ 中的边转换成邻接表 $g$，其中 $g[i]$ 表示节点 $i$ 的所有邻接节点，用集合表示。

接下来我们遍历所有节点，找到 $\textit{coins}[i]=0$ 且 $g[i]$ 中只有一个节点的节点（也即是金币为 $0$ 的叶子节点），将其加入队列 $q$ 中。

然后我们不断地从队列中取出节点，将其从邻接表中删除，然后判断其邻接节点是否满足 $\textit{coins}[j]=0$ 且 $g[j]$ 中只有一个节点的条件，如果满足则将其加入队列 $q$ 中。循环，直至队列为空。

经过上述操作后，我们得到了一棵新的树，且树的叶子节点都是金币为 $1$ 的节点。

然后，我们再删除剩下的两层叶子节点，最终得到的是一棵所有节点都需要被访问的节点，我们只需要统计其边数，乘上 $2$，即为答案。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为节点数。

相似题目：

- [2204. 无向图中到环的距离](https://github.com/doocs/leetcode/blob/main/solution/2200-2299/2204.Distance%20to%20a%20Cycle%20in%20Undirected%20Graph/README.md)

## Solution Explanation (English)

### Solution 1: Topological sorting

> **Thinking**
>
> After collecting every coin we must return to the start, and each edge is traversed at most twice. A full Euler tour of the tree would count coin-free branches and leaves that are already within distance $2$ of a coin. With $n \le 10^5$ we need a linear peeling.
>
> Coin-free leaves are never needed, so we delete them until every remaining leaf holds a coin. Collection works from distance $2$, so two further leaf layers can be dropped; the leftover component is the skeleton we must traverse both ways.
>
> A queue peels leaves in topological fashion: first coin-free leaves, then two rounds of current leaves. The answer is twice the number of edges whose both ends still sit on that skeleton.

We first convert the edges in $\textit{edges}$ to the adjacency list $g$, where $g[i]$ represents all the adjacent nodes of node $i$, represented by a set.

Then we traverse all nodes and find the nodes where $\textit{coins}[i]=0$ and $g[i]$ only has one node (that is, the leaf node where the coin is $0$), and add them to the queue $q$.

Then we continuously remove nodes from the queue and delete them from the adjacent list. Then we check whether the adjacent nodes meet the condition where $\textit{coins}[j]=0$ and $g[j]$ only has one node. If it meets, we add it to the queue $q$. Loop until the queue is empty.

After the above operation, we get a new tree, and the leaf nodes of the tree are all nodes where the coin is $1$.

Then, we delete the remaining two layers of leaf nodes, and finally get a tree where all nodes need to be visited. We only need to count the number of edges and multiply it by $2$ to get the answer.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the number of nodes.

Similar problems:

- [2204. Distance to a Cycle in Undirected Graph](https://github.com/doocs/leetcode/blob/main/solution/2200-2299/2204.Distance%20to%20a%20Cycle%20in%20Undirected%20Graph/README_EN.md)

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 coins 与 edges"]) --> A["建无向图邻接表并入队所有无金币叶子"]
    A --> B["拓扑循环剥除所有无金币叶子节点"]
    B --> C["对剩余带金币树再连续剥去两层叶子"]
    C --> D["统计剩余核心骨架上的有效边数 rem"]
    D --> Z(["返回往返步数 rem × 2"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2603 Collect Coins in a Tree.js](./2603%20Collect%20Coins%20in%20a%20Tree.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/collect-coins-in-a-tree/description/
 */

/**
 * @param {number[]} coins
 * @param {number[][]} edges
 * @return {number}
 */
function collectTheCoins(coins, edges) {
    const n = coins.length;
    const g = new Array(n).fill(0).map(()=>new Set());
    for (const [a, b] of edges){
        g[a].add(b);
        g[b].add(a);
    }
    let q = [];
    for(let i = 0; i < n; ++i){
        if (coins[i] === 0 && g[i].size === 1) {
            q.push(i);
        }
    }
    while(q.length){
        const i = q.pop();
        for (const j of g[i]){
            g[j].delete(i);
            if (coins[j] === 0 && g[j].size === 1) {
                q.push(j);
            }
        }
        g[i].clear();
    }
    q = [];
    for(let k = 0; k < 2; ++k){
        for(let i = 0; i < n; ++i){
            if (g[i].size === 1) {
                q.push(i);
            }
        }
        for (const i of q){
            for (const j of g[i]){
                g[j].delete(i);
            }
            g[i].clear();
        }
    }
    let ans = 0;
    for (const [a, b] of edges){
        if (g[a].size > 0 && g[b].size > 0) {
            ans += 2;
        }
    }
    return ans;
}
```

### Go

> 源码：[2603 Collect Coins in a Tree.go](./2603%20Collect%20Coins%20in%20a%20Tree.go)

```go
// @desc see:https://leetcode.com/problems/collect-coins-in-a-tree/description/

func collectTheCoins(coins []int, edges [][]int) int {
	n := len(coins)
	g := make([]map[int]bool, n)
	for i := range g {
		g[i] = map[int]bool{}
	}
	for _, e := range edges {
		a, b := e[0], e[1]
		g[a][b] = true
		g[b][a] = true
	}
	q := []int{}
	for i, c := range coins {
		if c == 0 && len(g[i]) == 1 {
			q = append(q, i)
		}
	}
	for len(q) > 0 {
		i := q[0]
		q = q[1:]
		for j := range g[i] {
			delete(g[j], i)
			if coins[j] == 0 && len(g[j]) == 1 {
				q = append(q, j)
			}
		}
		g[i] = map[int]bool{}
	}
	for k := 0; k < 2; k++ {
		q := []int{}
		for i := range coins {
			if len(g[i]) == 1 {
				q = append(q, i)
			}
		}
		for _, i := range q {
			for j := range g[i] {
				delete(g[j], i)
			}
			g[i] = map[int]bool{}
		}
	}
	ans := 0
	for _, e := range edges {
		a, b := e[0], e[1]
		if len(g[a]) > 0 && len(g[b]) > 0 {
			ans += 2
		}
	}
	return ans
}
```

### Rust

> 源码：[2603 Collect Coins in a Tree.rs](./2603%20Collect%20Coins%20in%20a%20Tree.rs)

```rust
// @desc see:https://leetcode.com/problems/collect-coins-in-a-tree/description/

impl Solution {
    pub fn collect_the_coins(coins: Vec<i32>, edges: Vec<Vec<i32>>) -> i32 {
        0
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [tan-wei/leetcode-rust](https://github.com/tan-wei/leetcode-rust)。
- 题目来源：[力扣中文 #2603](https://leetcode.cn/problems/collect-coins-in-a-tree/description/) · [LeetCode #2603](https://leetcode.com/problems/collect-coins-in-a-tree/description/)。
