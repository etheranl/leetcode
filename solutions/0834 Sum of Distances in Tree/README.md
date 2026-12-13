# [834. 树中距离之和 (Sum of Distances in Tree)](https://leetcode.cn/problems/sum-of-distances-in-tree/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`图`、`动态规划`、`树形 DP`
>
> [力扣中文题面](https://leetcode.cn/problems/sum-of-distances-in-tree/description/) · [LeetCode 英文题面](https://leetcode.com/problems/sum-of-distances-in-tree/description/) | 源码：[JavaScript](./834%20Sum%20of%20Distances%20in%20Tree.js) · [Go](./834%20Sum%20of%20Distances%20in%20Tree.go) · [Rust](./834%20Sum%20of%20Distances%20in%20Tree.rs)

## 题目描述

<p>给定一个无向、连通的树。树中有 <code>n</code> 个标记为 <code>0...n-1</code> 的节点以及 <code>n-1</code>&nbsp;条边&nbsp;。</p>

<p>给定整数 <code>n</code> 和数组&nbsp;<code>edges</code>&nbsp;，&nbsp;<code>edges[i] = [a<sub>i</sub>, b<sub>i</sub>]</code>表示树中的节点&nbsp;<code>a<sub>i</sub></code>&nbsp;和&nbsp;<code>b<sub>i</sub></code>&nbsp;之间有一条边。</p>

<p>返回长度为 <code>n</code> 的数组&nbsp;<code>answer</code>&nbsp;，其中&nbsp;<code>answer[i]</code>&nbsp;是树中第 <code>i</code> 个节点与所有其他节点之间的距离之和。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<p><img src="./images/lc-sumdist1.jpg" /></p>

<pre>
<strong>输入: </strong>n = 6, edges = [[0,1],[0,2],[2,3],[2,4],[2,5]]
<strong>输出: </strong>[8,12,6,10,10,10]
<strong>解释: </strong>树如图所示。
我们可以计算出 dist(0,1) + dist(0,2) + dist(0,3) + dist(0,4) + dist(0,5) 
也就是 1 + 1 + 2 + 2 + 2 = 8。 因此，answer[0] = 8，以此类推。
</pre>

<p><strong>示例 2:</strong></p>
<img alt="" src="./images/lc-sumdist2.jpg" />
<pre>
<strong>输入:</strong> n = 1, edges = []
<strong>输出:</strong> [0]
</pre>

<p><strong>示例 3:</strong></p>
<img alt="" src="./images/lc-sumdist3.jpg" />
<pre>
<strong>输入:</strong> n = 2, edges = [[1,0]]
<strong>输出:</strong> [1,1]
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 3 * 10<sup>4</sup></code></li>
	<li><code>edges.length == n - 1</code></li>
	<li><code>edges[i].length == 2</code></li>
	<li><code>0 &lt;= a<sub>i</sub>, b<sub>i</sub>&nbsp;&lt; n</code></li>
	<li><code>a<sub>i</sub>&nbsp;!= b<sub>i</sub></code></li>
	<li>给定的输入保证为有效的树</li>
</ul>

## 解题思路（中文）

### 方法一：树形 DP（换根）

> **思考**
>
> 对每个结点求到其余结点的距离和。 $n\le 3\cdot 10^4$，若以每个点为根做一次 DFS 会平方级。换根后，相邻两点的答案只差「子树大小」与「树外点数」。
>
> 先以 $0$ 为根算出 $\textit{ans}[0]$ 及各子树大小，再第二次 DFS 用 $t-\textit{size}[j]+n-\textit{size}[j]$ 推到孩子。两遍遍历得到全部答案。

我们先跑一遍 DFS，计算出每个节点的子树大小，记录在数组 $\textit{size}$ 中，并且统计出节点 $0$ 到其他节点的距离之和，记录在 $\textit{ans}[0]$ 中。

接下来，我们再跑一遍 DFS，枚举每个点作为根节点时，其他节点到根节点的距离之和。假设当前节点 $i$ 的答案为 $t$，当我们从节点 $i$ 转移到节点 $j$ 时，距离之和变为 $t - \textit{size}[j] + n - \textit{size}[j]$，即距离节点 $j$ 及其子树节点的距离之和减少 $\textit{size}[j]$，而距离其它节点的距离之和增加 $n - \textit{size}[j]$。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为树的节点数。

相似题目：

- [2581. 统计可能的树根数目](https://github.com/doocs/leetcode/blob/main/solution/2500-2599/2581.Count%20Number%20of%20Possible%20Root%20Nodes/README.md)

## Solution Explanation (English)

### Solution 1: Tree DP (Re-rooting)

> **Thinking**
>
> We need the sum of distances from every node. $n\le 3\cdot 10^4$, so a DFS from each root is quadratic. After rerooting, neighboring answers differ only by subtree size versus the rest of the tree.
>
> Root at $0$ to get $\textit{ans}[0]$ and subtree sizes, then a second DFS pushes $t-\textit{size}[j]+n-\textit{size}[j]$ to each child. Two traversals fill every answer.

First, we run a DFS to calculate the size of each node's subtree, recorded in the array $\textit{size}$, and compute the sum of distances from node $0$ to all other nodes, recorded in $\textit{ans}[0]$.

Next, we run another DFS to enumerate the sum of distances from each node when it is considered as the root. Suppose the answer for the current node $i$ is $t$. When we move from node $i$ to node $j$, the sum of distances changes to $t - \textit{size}[j] + n - \textit{size}[j]$, meaning the sum of distances to node $j$ and its subtree nodes decreases by $\textit{size}[j]$, while the sum of distances to other nodes increases by $n - \textit{size}[j]$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the number of nodes in the tree.

Similar problems:

- [2581. Count Number of Possible Root Nodes](https://github.com/doocs/leetcode/blob/main/solution/2500-2599/2581.Count%20Number%20of%20Possible%20Root%20Nodes/README_EN.md)

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入点数 n 与边集 edges"]) --> A["构建无向树邻接表 g"]
    A --> B["第一遍 DFS(0)：算各子树大小 size[u] 与 ans[0]"]
    B --> C["第二遍 DFS 换根：从父 u 转移至子 v"]
    C --> D["更新 ans[v] = ans[u] - size[v] + (n - size[v])"]
    D --> E{"全树节点递归转移完毕?"}
    E -->|"否"| C
    E -->|"是"| Z(["返回各点距离和数组 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[834 Sum of Distances in Tree.js](./834%20Sum%20of%20Distances%20in%20Tree.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/sum-of-distances-in-tree/description/
 */

/**
 * @param {number} n
 * @param {number[][]} edges
 * @return {number[]}
 */
function sumOfDistancesInTree(n, edges) {
    const g = Array.from({
        length: n
    }, ()=>[]);
    for (const [a, b] of edges){
        g[a].push(b);
        g[b].push(a);
    }
    const ans = new Array(n).fill(0);
    const size = new Array(n).fill(0);
    const dfs1 = (i, fa, d)=>{
        ans[0] += d;
        size[i] = 1;
        for (const j of g[i]){
            if (j !== fa) {
                dfs1(j, i, d + 1);
                size[i] += size[j];
            }
        }
    };
    const dfs2 = (i, fa, t)=>{
        ans[i] = t;
        for (const j of g[i]){
            if (j !== fa) {
                dfs2(j, i, t - size[j] + n - size[j]);
            }
        }
    };
    dfs1(0, -1, 0);
    dfs2(0, -1, ans[0]);
    return ans;
}
```

### Go

> 源码：[834 Sum of Distances in Tree.go](./834%20Sum%20of%20Distances%20in%20Tree.go)

```go
// @desc see:https://leetcode.com/problems/sum-of-distances-in-tree/description/

func sumOfDistancesInTree(n int, edges [][]int) []int {
	g := make([][]int, n)
	for _, e := range edges {
		a, b := e[0], e[1]
		g[a] = append(g[a], b)
		g[b] = append(g[b], a)
	}
	ans := make([]int, n)
	size := make([]int, n)
	var dfs1 func(i, fa, d int)
	dfs1 = func(i, fa, d int) {
		ans[0] += d
		size[i] = 1
		for _, j := range g[i] {
			if j != fa {
				dfs1(j, i, d+1)
				size[i] += size[j]
			}
		}
	}
	var dfs2 func(i, fa, t int)
	dfs2 = func(i, fa, t int) {
		ans[i] = t
		for _, j := range g[i] {
			if j != fa {
				dfs2(j, i, t-size[j]+n-size[j])
			}
		}
	}
	dfs1(0, -1, 0)
	dfs2(0, -1, ans[0])
	return ans
}
```

### Rust

> 源码：[834 Sum of Distances in Tree.rs](./834%20Sum%20of%20Distances%20in%20Tree.rs)

```rust
// @desc see:https://leetcode.com/problems/sum-of-distances-in-tree/description/

// <https://leetcode.com/problems/sum-of-distances-in-tree/solution/>.

impl Solution {
    fn dfs(graph: &[Vec<usize>], node: usize, parent: usize, counts: &mut [i32]) -> (i32, i32) {
        let mut count = 1;
        let mut total_distance = 0;

        for &child in &graph[node] {
            if child != parent {
                let (child_count, child_sum) = Self::dfs(graph, child, node, counts);

                count += child_count;
                total_distance += child_count + child_sum;
            }
        }

        counts[node] = count;

        (count, total_distance)
    }

    fn dfs_2(
        graph: &[Vec<usize>],
        node: usize,
        parent: usize,
        total_distance: i32,
        counts: &[i32],
        result: &mut [i32],
    ) {
        result[node] = total_distance;

        let n = graph.len() as i32;

        for &child in &graph[node] {
            if child != parent {
                let left_count = counts[child];
                let right_count = n - left_count;
                let diff = right_count - left_count;

                Self::dfs_2(graph, child, node, total_distance + diff, counts, result);
            }
        }
    }

    pub fn sum_of_distances_in_tree(n: i32, edges: Vec<Vec<i32>>) -> Vec<i32> {
        let n = n as _;
        let mut graph = vec![Vec::new(); n];

        for edge in &edges {
            let [from, to] = edge.as_slice().try_into().unwrap();
            let (from, to) = (from as usize, to as usize);

            graph[from].push(to);
            graph[to].push(from);
        }

        let mut counts = vec![0; n];
        let root_total_distance = Self::dfs(&graph, 0, usize::MAX, &mut counts).1;
        let mut result = vec![0; n];

        Self::dfs_2(&graph, 0, usize::MAX, root_total_distance, &counts, &mut result);

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #834](https://leetcode.cn/problems/sum-of-distances-in-tree/description/) · [LeetCode #834](https://leetcode.com/problems/sum-of-distances-in-tree/description/)。
