# [2973. 树中每个节点放置的金币数目 (Find Number of Coins to Place in Tree Nodes)](https://leetcode.cn/problems/find-number-of-coins-to-place-in-tree-nodes/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`动态规划`、`排序`、`树形 DP`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/find-number-of-coins-to-place-in-tree-nodes/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-number-of-coins-to-place-in-tree-nodes/description/) | 源码：[JavaScript](./2973%20Find%20Number%20of%20Coins%20to%20Place%20in%20Tree%20Nodes.js) · [Go](./2973%20Find%20Number%20of%20Coins%20to%20Place%20in%20Tree%20Nodes.go) · [Rust](./2973%20Find%20Number%20of%20Coins%20to%20Place%20in%20Tree%20Nodes.rs)

## 题目描述

<p>给你一棵&nbsp;<code>n</code>&nbsp;个节点的&nbsp;<strong>无向</strong>&nbsp;树，节点编号为&nbsp;<code>0</code>&nbsp;到&nbsp;<code>n - 1</code>&nbsp;，树的根节点在节点&nbsp;<code>0</code>&nbsp;处。同时给你一个长度为 <code>n - 1</code>&nbsp;的二维整数数组&nbsp;<code>edges</code>&nbsp;，其中&nbsp;<code>edges[i] = [a<sub>i</sub>, b<sub>i</sub>]</code>&nbsp;表示树中节点&nbsp;<code>a<sub>i</sub></code> 和&nbsp;<code>b<sub>i</sub></code>&nbsp;之间有一条边。</p>

<p>给你一个长度为 <code>n</code>&nbsp;下标从 <strong>0</strong>&nbsp;开始的整数数组&nbsp;<code>cost</code>&nbsp;，其中&nbsp;<code>cost[i]</code>&nbsp;是第 <code>i</code>&nbsp;个节点的 <b>开销</b>&nbsp;。</p>

<p>你需要在树中每个节点都放置金币，在节点 <code>i</code>&nbsp;处的金币数目计算方法如下：</p>

<ul>
	<li>如果节点 <code>i</code>&nbsp;对应的子树中的节点数目小于&nbsp;<code>3</code>&nbsp;，那么放&nbsp;<code>1</code>&nbsp;个金币。</li>
	<li>否则，计算节点 <code>i</code> 对应的子树内 <code>3</code> 个不同节点的开销乘积的 <strong>最大值</strong> ，并在节点 <code>i</code> 处放置对应数目的金币。如果最大乘积是 <b>负数</b>&nbsp;，那么放置 <code>0</code>&nbsp;个金币。</li>
</ul>

<p>请你返回一个长度为 <code>n</code>&nbsp;的数组<em>&nbsp;</em><code>coin</code>&nbsp;，<code>coin[i]</code>是节点&nbsp;<code>i</code>&nbsp;处的金币数目。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<p><img alt="" src="./images/screenshot-2023-11-10-012641.png" style="width: 600px; height: 233px;" /></p>

<pre>
<b>输入：</b>edges = [[0,1],[0,2],[0,3],[0,4],[0,5]], cost = [1,2,3,4,5,6]
<b>输出：</b>[120,1,1,1,1,1]
<b>解释：</b>在节点 0 处放置 6 * 5 * 4 = 120 个金币。所有其他节点都是叶子节点，子树中只有 1 个节点，所以其他每个节点都放 1 个金币。
</pre>

<p><strong class="example">示例 2：</strong></p>

<p><img alt="" src="./images/screenshot-2023-11-10-012614.png" style="width: 800px; height: 374px;" /></p>

<pre>
<b>输入：</b>edges = [[0,1],[0,2],[1,3],[1,4],[1,5],[2,6],[2,7],[2,8]], cost = [1,4,2,3,5,7,8,-4,2]
<b>输出：</b>[280,140,32,1,1,1,1,1,1]
<b>解释：</b>每个节点放置的金币数分别为：
- 节点 0 处放置 8 * 7 * 5 = 280 个金币。
- 节点 1 处放置 7 * 5 * 4 = 140 个金币。
- 节点 2 处放置 8 * 2 * 2 = 32 个金币。
- 其他节点都是叶子节点，子树内节点数目为 1 ，所以其他每个节点都放 1 个金币。
</pre>

<p><strong class="example">示例 3：</strong></p>

<p><img alt="" src="./images/screenshot-2023-11-10-012513.png" style="width: 300px; height: 277px;" /></p>

<pre>
<b>输入：</b>edges = [[0,1],[0,2]], cost = [1,2,-2]
<b>输出：</b>[0,1,1]
<b>解释：</b>节点 1 和 2 都是叶子节点，子树内节点数目为 1 ，各放置 1 个金币。节点 0 处唯一的开销乘积是 2 * 1 * -2 = -4 。所以在节点 0 处放置 0 个金币。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= n &lt;= 2 * 10<sup>4</sup></code></li>
	<li><code>edges.length == n - 1</code></li>
	<li><code>edges[i].length == 2</code></li>
	<li><code>0 &lt;= a<sub>i</sub>, b<sub>i</sub> &lt; n</code></li>
	<li><code>cost.length == n</code></li>
	<li><code>1 &lt;= |cost[i]| &lt;= 10<sup>4</sup></code></li>
	<li><code>edges</code>&nbsp;一定是一棵合法的树。</li>
</ul>

## 解题思路（中文）

### 方法一：DFS + 排序

> **思考**
>
> 子树不足三个节点则放 $1$；否则放三个 $\textit{cost}$ 乘积的最大值（若为负则 $0$）。乘积最大只可能来自三个最大正数，或两个最小负数配一个最大正数。子树节点可达 $n$，不能把全部 $\textit{cost}$ 上传。
>
> DFS 返回排序后的值，只保留最小两个与最大三个。合并儿子后排序截断，再算当前节点的答案。

根据题目描述，每个节点 $a$ 的放置的金币数有两种情况：

- 如果节点 $a$ 对应的子树中的节点数目小于 $3$，那么放 $1$ 个金币；
- 如果节点 $a$ 对应的子树中的节点数目大于等于 $3$，那么我们需要取出子树中的 $3$ 个不同节点，计算它们的开销乘积的最大值，然后在节点 $a$ 处放置对应数目的金币，如果最大乘积是负数，那么放置 $0$ 个金币。

第一种情况比较简单，我们只需要在遍历的过程中，统计每个节点的子树中的节点数目即可。

而对于第二种情况，如果开销都是正数，那么应该取开销最大的 $3$ 个节点；如果开销中有负数，那么应该取开销最小的 $2$ 个节点和开销最大的 $1$ 个节点。因此，我们需要维护每个子树最小的 $2$ 个开销和最大的 $3$ 个开销。

我们先根据题目给定的二维数组 $\textit{edges}$ 构建邻接表 $g$，其中 $g[a]$ 表示节点 $a$ 的所有邻居节点。

接下来，我们设计一个函数 $\textit{dfs}(a, fa)$，该函数返回一个数组 $\textit{res}$，其中存储了节点 $a$ 的子树中最小的 $2$ 个开销和最大的 $3$ 个开销（可能不足 $5$ 个）。

在函数 $\textit{dfs}(a, fa)$ 中，我们将节点 $a$ 的开销 $\textit{cost}[a]$ 加入数组 $\textit{res}$ 中，然后遍历节点 $a$ 的所有邻居节点 $b$，如果 $b$ 不是节点 $a$ 的父节点 $fa$，那么我们将 $\textit{dfs}(b, a)$ 的结果加入数组 $\textit{res}$ 中。

然后，我们对数组 $\textit{res}$ 进行排序，然后根据数组 $\textit{res}$ 的长度 $m$ 计算节点 $a$ 的放置金币数目，更新 $\textit{ans}[a]$：

- 如果 $m \ge 3$，那么节点 $a$ 的放置金币数目为 $\max(0, \textit{res}[m - 1] \times \textit{res}[m - 2] \times \textit{res}[m - 3], \textit{res}[0] \times \textit{res}[1] \times \textit{res}[m - 1])$，否则节点 $a$ 的放置金币数目为 $1$；
- 如果 $m > 5$，那么我们只需要保留数组 $\textit{res}$ 的前 $2$ 个元素和后 $3$ 个元素。

最后，我们调用函数 $\textit{dfs}(0, -1)$，并且返回答案数组 $\textit{ans}$ 即可。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 是节点的数目。

## Solution Explanation (English)

### Solution 1: DFS + Sorting

> **Thinking**
>
> A subtree with fewer than three nodes places $1$; otherwise it places the maximum product of three costs, or $0$ if that product is negative. The maximum is either the three largest values or the two smallest (negative) times the largest. A subtree may have $n$ nodes, so the full list cannot be sent upward.
>
> DFS returns a sorted list keeping the two smallest and three largest values. After merging children, trim, then compute the node’s answer.

According to the problem description, there are two situations for the number of coins placed at each node $a$:

- If the number of nodes in the subtree corresponding to node $a$ is less than $3$, then place $1$ coin;
- If the number of nodes in the subtree corresponding to node $a$ is greater than or equal to $3$, then we need to take out $3$ different nodes from the subtree, calculate the maximum value of their cost product, and then place the corresponding number of coins at node $a$. If the maximum product is negative, place $0$ coins.

The first situation is relatively simple, we just need to count the number of nodes in the subtree of each node during the traversal.

For the second situation, if all costs are positive, we should take the $3$ nodes with the largest costs; if there are negative costs, we should take the $2$ nodes with the smallest costs and the $1$ node with the largest cost. Therefore, we need to maintain the smallest $2$ costs and the largest $3$ costs in each subtree.

We first construct the adjacency list $g$ based on the given two-dimensional array $\textit{edges}$, where $g[a]$ represents all neighbor nodes of node $a$.

Next, we design a function $\textit{dfs}(a, fa)$, which returns an array $\textit{res}$, which stores the smallest $2$ costs and the largest $3$ costs in the subtree of node $a$ (may not be $5$).

In the function $\textit{dfs}(a, fa)$, we add the cost $\textit{cost}[a]$ of node $a$ to the array $\textit{res}$, and then traverse all neighbor nodes $b$ of node $a$. If $b$ is not the parent node $fa$ of node $a$, then we add the result of $\textit{dfs}(b, a)$ to the array $\textit{res}$.

Then, we sort the array $\textit{res}$, and then calculate the number of coins placed at node $a$ based on the length $m$ of the array $\textit{res}$, and update $\textit{ans}[a]$:

- If $m \ge 3$, then the number of coins placed at node $a$ is $\max(0, \textit{res}[m - 1] \times \textit{res}[m - 2] \times \textit{res}[m - 3], \textit{res}[0] \times \textit{res}[1] \times \textit{res}[m - 1])$, otherwise the number of coins placed at node $a$ is $1$;
- If $m > 5$, then we only need to keep the first $2$ elements and the last $3$ elements of the array $\textit{res}$.

Finally, we call the function $\textit{dfs}(0, -1)$, and return the answer array $\textit{ans}$.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the number of nodes.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入树边 edges 与权值 cost"]) --> A["建邻接表 g，从根节点 0 开始后序 DFS(a, fa)"]
    A --> B["收集自身与各子树返回的有序候选值并排序"]
    B --> C["仅保留最小 2 个与最大 3 个值以压缩状态"]
    C --> D{"子树总节点数 小于 3?"}
    D -->|"是"| E["ans[a] = 1"]
    D -->|"否"| F["取 0、前三最大乘积、最小二×最大一的最大值赋给 ans[a]"]
    E --> G(["向上返回压缩列表，最终返回 ans"])
    F --> G
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2973 Find Number of Coins to Place in Tree Nodes.js](./2973%20Find%20Number%20of%20Coins%20to%20Place%20in%20Tree%20Nodes.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-number-of-coins-to-place-in-tree-nodes/description/
 */

/**
 * @param {number[][]} edges
 * @param {number[]} cost
 * @return {number[]}
 */
function placedCoins(edges, cost) {
    const n = cost.length;
    const ans = Array(n).fill(1);
    const g = Array.from({
        length: n
    }, ()=>[]);
    for (const [a, b] of edges){
        g[a].push(b);
        g[b].push(a);
    }
    const dfs = (a, fa)=>{
        const res = [
            cost[a]
        ];
        for (const b of g[a]){
            if (b !== fa) {
                res.push(...dfs(b, a));
            }
        }
        res.sort((a, b)=>a - b);
        const m = res.length;
        if (m >= 3) {
            const x = res[m - 1] * res[m - 2] * res[m - 3];
            const y = res[0] * res[1] * res[m - 1];
            ans[a] = Math.max(0, x, y);
        }
        if (m > 5) {
            res.splice(2, m - 5);
        }
        return res;
    };
    dfs(0, -1);
    return ans;
}
```

### Go

> 源码：[2973 Find Number of Coins to Place in Tree Nodes.go](./2973%20Find%20Number%20of%20Coins%20to%20Place%20in%20Tree%20Nodes.go)

```go
// @desc see:https://leetcode.com/problems/find-number-of-coins-to-place-in-tree-nodes/description/

func placedCoins(edges [][]int, cost []int) []int64 {
	n := len(cost)
	g := make([][]int, n)
	for _, e := range edges {
		a, b := e[0], e[1]
		g[a] = append(g[a], b)
		g[b] = append(g[b], a)
	}
	ans := make([]int64, n)
	for i := range ans {
		ans[i] = int64(1)
	}
	var dfs func(a, fa int) []int
	dfs = func(a, fa int) []int {
		res := []int{cost[a]}
		for _, b := range g[a] {
			if b != fa {
				res = append(res, dfs(b, a)...)
			}
		}
		sort.Ints(res)
		m := len(res)
		if m >= 3 {
			x := res[m-1] * res[m-2] * res[m-3]
			y := res[0] * res[1] * res[m-1]
			ans[a] = max(0, int64(x), int64(y))
		}
		if m >= 5 {
			res = append(res[:2], res[m-3:]...)
		}
		return res
	}
	dfs(0, -1)
	return ans
}
```

### Rust

> 源码：[2973 Find Number of Coins to Place in Tree Nodes.rs](./2973%20Find%20Number%20of%20Coins%20to%20Place%20in%20Tree%20Nodes.rs)

```rust
// @desc see:https://leetcode.com/problems/find-number-of-coins-to-place-in-tree-nodes/description/

impl Solution {
    pub fn placed_coins(edges: Vec<Vec<i32>>, cost: Vec<i32>) -> Vec<i64> {
        let n = cost.len();
        let mut g = vec![vec![]; n];
        for e in edges {
            let (a, b) = (e[0] as usize, e[1] as usize);
            g[a].push(b);
            g[b].push(a);
        }
        let mut parent = vec![usize::MAX; n];
        let mut order = Vec::with_capacity(n);
        let mut stack = vec![0usize];
        while let Some(u) = stack.pop() {
            order.push(u);
            for &v in &g[u] {
                if v != parent[u] {
                    parent[v] = u;
                    stack.push(v);
                }
            }
        }
        let mut ans = vec![1i64; n];
        let mut sub: Vec<Vec<i32>> = vec![Vec::new(); n];
        for u in order.into_iter().rev() {
            let mut res = vec![cost[u]];
            for &v in &g[u] {
                if v != parent[u] {
                    res.extend(sub[v].iter().copied());
                    sub[v] = Vec::new();
                }
            }
            res.sort_unstable();
            let m = res.len();
            if m >= 3 {
                let x = res[m - 1] as i64 * res[m - 2] as i64 * res[m - 3] as i64;
                let y = res[0] as i64 * res[1] as i64 * res[m - 1] as i64;
                ans[u] = 0.max(x).max(y);
            }
            if m > 5 {
                res = vec![res[0], res[1], res[m - 3], res[m - 2], res[m - 1]];
            }
            sub[u] = res;
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2973](https://leetcode.cn/problems/find-number-of-coins-to-place-in-tree-nodes/description/) · [LeetCode #2973](https://leetcode.com/problems/find-number-of-coins-to-place-in-tree-nodes/description/)。
