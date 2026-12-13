# [2378. 选择边来最大化树的得分 (Choose Edges to Maximize Score in a Tree) 🔒](https://leetcode.cn/problems/choose-edges-to-maximize-score-in-a-tree/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/choose-edges-to-maximize-score-in-a-tree/description/) · [LeetCode 英文题面](https://leetcode.com/problems/choose-edges-to-maximize-score-in-a-tree/description/) | 源码：[JavaScript](./2378%20Choose%20Edges%20to%20Maximize%20Score%20in%20a%20Tree.js) · [Go](./2378%20Choose%20Edges%20to%20Maximize%20Score%20in%20a%20Tree.go) · [Rust](./2378%20Choose%20Edges%20to%20Maximize%20Score%20in%20a%20Tree.rs)

## 题目描述

<p>给定一个&nbsp;<strong>加权&nbsp;</strong>树，由 <code>n</code> 个节点组成，从 <code>0</code> 到 <code>n - 1</code>。</p>

<p>该树以节点 0 为&nbsp;<strong>根</strong>，用大小为 <code>n</code> 的二维数组 <code>edges</code> 表示，其中 <code>edges[i] = [par<sub>i</sub>, weight<sub>i</sub>]</code> 表示节点 <code>par<sub>i</sub></code> 是节点 <code>i</code>&nbsp;的&nbsp;<strong>父&nbsp;</strong>节点，它们之间的边的权重等于 <code>weight<sub>i</sub></code>。因为根结点&nbsp;<strong>没有&nbsp;</strong>父结点，所以有 <code>edges[0] = [-1, -1]</code>。</p>

<p>从树中选择一些边，使所选的两条边都不&nbsp;<strong>相邻</strong>，所选边的权值之 <strong>和</strong> 最大。</p>

<p>&nbsp;</p>

<p>返回<em>所选边的&nbsp;<strong>最大&nbsp;</strong>和。</em></p>

<p><strong>注意</strong>:</p>

<ul>
	<li>你可以&nbsp;<strong>不选择&nbsp;</strong>树中的任何边，在这种情况下权值和将为 <code>0</code>。</li>
	<li>如果树中的两条边 <code>Edge<sub>1</sub></code> 和 <code>Edge<sub>2</sub></code> 有一个&nbsp;<strong>公共&nbsp;</strong>节点，它们就是&nbsp;<strong>相邻&nbsp;</strong>的。
	<ul>
		<li>换句话说，如果 <code>Edge<sub>1</sub></code>连接节点 <code>a</code> 和 <code>b</code>, <code>Edge<sub>2</sub></code> 连接节点 <code>b</code> 和 <code>c</code>，它们是相邻的。</li>
	</ul>
	</li>
</ul>

<p>&nbsp;</p>

<p><strong class="example">示例 1:</strong></p>
<img alt="" src="./images/treedrawio.png" style="width: 271px; height: 221px;" />
<pre>
<strong>输入:</strong> edges = [[-1,-1],[0,5],[0,10],[2,6],[2,4]]
<strong>输出:</strong> 11
<strong>解释:</strong> 上面的图表显示了我们必须选择红色的边。
总分是 5 + 6 = 11.
可以看出，没有更好的分数可以获得。
</pre>

<p><strong class="example">示例 2:</strong></p>
<img alt="" src="./images/treee1293712983719827.png" style="width: 221px; height: 181px;" />
<pre>
<strong>输入:</strong> edges = [[-1,-1],[0,5],[0,-6],[0,7]]
<strong>输出:</strong> 7
<strong>解释:</strong> 我们选择权值为 7 的边。
注意，我们不能选择一条以上的边，因为所有的边都是彼此相邻的。
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>n == edges.length</code></li>
	<li><code>1 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>edges[i].length == 2</code></li>
	<li><code>par<sub>0</sub> == weight<sub>0</sub> == -1</code></li>
	<li><code>i &gt;= 1</code>&nbsp;时&nbsp;<code>0 &lt;= par<sub>i</sub> &lt;= n - 1</code>&nbsp;。</li>
	<li><code>par<sub>i</sub> != i</code></li>
	<li><code>i &gt;= 1</code>&nbsp;时&nbsp;<code>-10<sup>6</sup> &lt;= weight<sub>i</sub> &lt;= 10<sup>6</sup></code> 。</li>
	<li><code>edges</code> 表示有效的树。</li>
</ul>

## 解题思路（中文）

### 方法一：树形 DP

> **思考**
>
> 在树中选一组不相邻的边使权和最大。 $n$ 与树同阶时，选或不选一条边只影响其两端。
>
> $\textit{dfs}(i)$ 返回二元组：连向父边被选时的最大权和，以及不被选时的最大权和。前者只能累加儿子「不选父边」的值；后者可在至多一个儿子上改选「选父边」并加上该边权。

我们设计一个函数 $\textit{dfs}(i)$，表示以节点 $i$ 为根的子树中，选择一些边，使得所选的两条边都不相邻，所选边的权值之和最大。该函数返回了两个值 $(a, b)$，第一个值 $a$ 表示当前节点 $i$ 与其父节点之间的边被选中时，所选边的权值之和；第二个值 $b$ 表示当前节点 $i$ 与其父节点之间的边不被选中时，所选边的权值之和。

我们可以发现，对于当前节点 $i$：

- 如果 $i$ 与父节点的边被选择，则它与子节点的所有边都不能被选择，那么当前节点的 $a$ 值就是其所有子节点的 $b$ 值之和；
- 如果 $i$ 与父节点的边没被选择，那么可以选择它与子节点的最多一条边，那么当前节点的 $b$ 值就是其选中的子节点的 $a$ 值与未选中的子节点的 $b$ 值之和，再加上 $i$ 与选中的子节点之间的边的权值。

我们调用 $\textit{dfs}(0)$ 函数，返回的第二个值即为答案，即当前根节点不与父节点之间的边被选中时，所选边的权值之和。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为节点数。

## Solution Explanation (English)

### Solution 1: Tree DP

> **Thinking**
>
> Choose a matching of tree edges with maximum weight. A choice only affects the two endpoints, so a tree DP is enough.
>
> $\textit{dfs}(i)$ returns the best weight when the edge to the parent is taken, and when it is not. The former sums children’s “not taken” values; the latter may switch at most one child to “taken” and add that edge weight.

We design a function $\textit{dfs}(i)$, which represents the maximum sum of the weights of selected edges in the subtree rooted at node $i$, such that no two selected edges are adjacent. This function returns two values $(a, b)$. The first value $a$ represents the sum of the weights of selected edges when the edge between the current node $i$ and its parent node is selected. The second value $b$ represents the sum of the weights of selected edges when the edge between the current node $i$ and its parent node is not selected.

We can observe the following for the current node $i$:

- If the edge between $i$ and its parent node is selected, then none of the edges between $i$ and its child nodes can be selected. In this case, the value of $a$ for the current node is the sum of the $b$ values of all its child nodes.
- If the edge between $i$ and its parent node is not selected, then we can select at most one edge between $i$ and its child nodes. In this case, the value of $b$ for the current node is the sum of the $a$ values of the selected child nodes and the $b$ values of the unselected child nodes, plus the weight of the edge between $i$ and the selected child node.

We call the function $\textit{dfs}(0)$, and the second value returned is the answer, which is the sum of the weights of selected edges when the edge between the root node and its parent node is not selected.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the number of nodes.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入父节点边数组 edges"]) --> A["建树邻接表并定位根节点 root"]
    A --> B["后序遍历 dfs(i) 返回 [不选连父边最大和, 可选子边最大和]"]
    B --> C["累加所有子节点的最优值作为不连子边基准 sum"]
    C --> D["枚举至多一个子节点 j, 尝试改选边 (i, j) 获得最大增量"]
    D --> E["返回二元组 [sum, sum + maxGain]"]
    E --> Z(["根节点取最大得分输出"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2378 Choose Edges to Maximize Score in a Tree.js](./2378%20Choose%20Edges%20to%20Maximize%20Score%20in%20a%20Tree.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/choose-edges-to-maximize-score-in-a-tree/description/
 */

/**
 * @param {number[][]} edges
 * @return {number}
 */
var maxScore = function(edges) {
  const n = edges.length;
  const children = new Array(n).fill().map(() => []);
  let root = 0;

  for (let i = 0; i < n; i++) {
    if (edges[i][0] >= 0) {
      children[edges[i][0]].push([i, edges[i][1]]);
    } else {
      root = i;
    }
  }

  const [skipRoot, takeRoot] = dfs(root);
  return Math.max(skipRoot, takeRoot);

  function dfs(node) {
    let skip = 0;
    let take = 0;

    for (const [child, weight] of children[node]) {
      const [childSkip, childTake] = dfs(child);
      skip += childTake;
      take = Math.max(take, childSkip - childTake + weight);
    }

    return [skip, take + skip];
  }
};
```

### Go

> 源码：[2378 Choose Edges to Maximize Score in a Tree.go](./2378%20Choose%20Edges%20to%20Maximize%20Score%20in%20a%20Tree.go)

```go
// @desc see:https://leetcode.com/problems/choose-edges-to-maximize-score-in-a-tree/description/

func maxScore(edges [][]int) int64 {
	n := len(edges)
	g := make([][][2]int, n)
	for i := 1; i < n; i++ {
		p, w := edges[i][0], edges[i][1]
		g[p] = append(g[p], [2]int{i, w})
	}
	var dfs func(int) [2]int
	dfs = func(i int) [2]int {
		var a, b, t int
		for _, e := range g[i] {
			j, w := e[0], e[1]
			s := dfs(j)
			a += s[1]
			b += s[1]
			t = max(t, s[0]-s[1]+w)
		}
		b += t
		return [2]int{a, b}
	}
	return int64(dfs(0)[1])
}
```

### Rust

> 源码：[2378 Choose Edges to Maximize Score in a Tree.rs](./2378%20Choose%20Edges%20to%20Maximize%20Score%20in%20a%20Tree.rs)

```rust
// @desc see:https://leetcode.com/problems/choose-edges-to-maximize-score-in-a-tree/description/

impl Solution {
    pub fn max_score(edges: Vec<Vec<i32>>) -> i64 {
        let n = edges.len();
        let mut g = vec![Vec::new(); n];
        for i in 1..n {
            let p = edges[i][0] as usize;
            let w = edges[i][1] as i64;
            g[p].push((i, w));
        }

        fn dfs(i: usize, g: &[Vec<(usize, i64)>]) -> (i64, i64) {
            let mut a = 0i64;
            let mut b = 0i64;
            let mut t = 0i64;
            for &(j, w) in &g[i] {
                let s = dfs(j, g);
                a += s.1;
                b += s.1;
                t = t.max(s.0 - s.1 + w);
            }
            b += t;
            (a, b)
        }

        dfs(0, &g).1
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- 题目来源：[力扣中文 #2378](https://leetcode.cn/problems/choose-edges-to-maximize-score-in-a-tree/description/) · [LeetCode #2378](https://leetcode.com/problems/choose-edges-to-maximize-score-in-a-tree/description/)。
