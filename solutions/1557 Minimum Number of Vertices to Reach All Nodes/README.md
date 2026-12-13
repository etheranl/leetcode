# [1557. 可以到达所有点的最少点数目 (Minimum Number of Vertices to Reach All Nodes)](https://leetcode.cn/problems/minimum-number-of-vertices-to-reach-all-nodes/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`图`、`有向无环图`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-number-of-vertices-to-reach-all-nodes/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-number-of-vertices-to-reach-all-nodes/description/) | 源码：[JavaScript](./1557%20Minimum%20Number%20of%20Vertices%20to%20Reach%20All%20Nodes.js) · [Go](./1557%20Minimum%20Number%20of%20Vertices%20to%20Reach%20All%20Nodes.go) · [Rust](./1557%20Minimum%20Number%20of%20Vertices%20to%20Reach%20All%20Nodes.rs)

## 题目描述

<p>给你一个 <strong>有向无环图</strong>&nbsp;， <code>n</code>&nbsp;个节点编号为 <code>0</code>&nbsp;到 <code>n-1</code>&nbsp;，以及一个边数组 <code>edges</code>&nbsp;，其中 <code>edges[i] = [from<sub>i</sub>, to<sub>i</sub>]</code>&nbsp;表示一条从点&nbsp;&nbsp;<code>from<sub>i</sub></code>&nbsp;到点&nbsp;<code>to<sub>i</sub></code>&nbsp;的有向边。</p>

<p>找到最小的点集使得从这些点出发能到达图中所有点。题目保证解存在且唯一。</p>

<p>你可以以任意顺序返回这些节点编号。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/5480e1.png" style="height: 181px; width: 231px;"></p>

<pre><strong>输入：</strong>n = 6, edges = [[0,1],[0,2],[2,5],[3,4],[4,2]]
<strong>输出：</strong>[0,3]
<strong>解释：</strong>从单个节点出发无法到达所有节点。从 0 出发我们可以到达 [0,1,2,5] 。从 3 出发我们可以到达 [3,4,2,5] 。所以我们输出 [0,3] 。</pre>

<p><strong>示例 2：</strong></p>

<p><img alt="" src="./images/5480e2.png" style="height: 201px; width: 201px;"></p>

<pre><strong>输入：</strong>n = 5, edges = [[0,1],[2,1],[3,1],[1,4],[2,4]]
<strong>输出：</strong>[0,2,3]
<strong>解释：</strong>注意到节点 0，3 和 2 无法从其他节点到达，所以我们必须将它们包含在结果点集中，这些点都能到达节点 1 和 4 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= n &lt;= 10^5</code></li>
	<li><code>1 &lt;= edges.length &lt;= min(10^5, n * (n - 1) / 2)</code></li>
	<li><code>edges[i].length == 2</code></li>
	<li><code>0 &lt;= from<sub>i,</sub>&nbsp;to<sub>i</sub> &lt; n</code></li>
	<li>所有点对&nbsp;<code>(from<sub>i</sub>, to<sub>i</sub>)</code>&nbsp;互不相同。</li>
</ul>

## 解题思路（中文）

### 方法一：统计入度为 0 的点

> **思考**
>
> 在有向无环图中选尽量少的点，使从它们出发能到达全部节点。 $n$ 与边数达 $10^5$，不能枚举点集。
>
> 入度为 $0$ 的点无法被其他点到达，必须选入。其余点都有入边，沿 DAG 一定能从某个零入度点走到。因此答案恰好是全部入度为 $0$ 的顶点。

我们注意到，所有入度为 $0$ 的点都一定属于最小点集，因为它们没有任何入边。而由于题目给定的是一张有向无环图，因此所有入度不为 $0$ 的点一定存在一条入边，也即一定能从某个入度为 $0$ 的点出发到达。因此我们只需要找到所有入度为 $0$ 的点即可。

时间复杂度 $O(n + m)$，空间复杂度 $O(n)$。其中 $n$ 和 $m$ 分别是节点数和边数。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Choose as few vertices as possible so that every node is reachable from the set in a DAG. $n$ and the number of edges reach $10^5$, so we cannot enumerate subsets.
>
> A vertex of in-degree $0$ cannot be reached from anyone else and must be chosen. Every other vertex has an in-edge and is therefore reachable from some source in the DAG. The answer is exactly the set of in-degree-zero vertices.

## 解法图示 / Diagram

```mermaid
flowchart LR
    S(["输入节点数 n 与有向边 edges"]) --> A["初始化入度数组 cnt[0..n-1] = 0"]
    A --> B["遍历每条有向边 (u, v)，令 cnt[v] 加 1"]
    B --> C["收集所有入度 cnt[i] = 0 的节点"]
    C --> Z(["返回最小起始点集"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1557 Minimum Number of Vertices to Reach All Nodes.js](./1557%20Minimum%20Number%20of%20Vertices%20to%20Reach%20All%20Nodes.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-number-of-vertices-to-reach-all-nodes/description/
 */

/**
 * @param {number} n
 * @param {number[][]} edges
 * @return {number[]}
 */
function findSmallestSetOfVertices(n, edges) {
    const cnt = new Array(n).fill(0);
    for (const [_, t] of edges){
        cnt[t]++;
    }
    const ans = [];
    for(let i = 0; i < n; ++i){
        if (cnt[i] === 0) {
            ans.push(i);
        }
    }
    return ans;
}
```

### Go

> 源码：[1557 Minimum Number of Vertices to Reach All Nodes.go](./1557%20Minimum%20Number%20of%20Vertices%20to%20Reach%20All%20Nodes.go)

```go
// @desc see:https://leetcode.com/problems/minimum-number-of-vertices-to-reach-all-nodes/description/

func findSmallestSetOfVertices(n int, edges [][]int) (ans []int) {
	cnt := make([]int, n)
	for _, e := range edges {
		cnt[e[1]]++
	}
	for i, c := range cnt {
		if c == 0 {
			ans = append(ans, i)
		}
	}
	return
}
```

### Rust

> 源码：[1557 Minimum Number of Vertices to Reach All Nodes.rs](./1557%20Minimum%20Number%20of%20Vertices%20to%20Reach%20All%20Nodes.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-number-of-vertices-to-reach-all-nodes/description/

impl Solution {
    pub fn find_smallest_set_of_vertices(n: i32, edges: Vec<Vec<i32>>) -> Vec<i32> {
        let mut arr = vec![true; n as usize];
        edges.iter().for_each(|edge| {
            arr[edge[1] as usize] = false;
        });
        arr.iter()
            .enumerate()
            .filter_map(|(i, &v)| if v { Some(i as i32) } else { None })
            .collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1557](https://leetcode.cn/problems/minimum-number-of-vertices-to-reach-all-nodes/description/) · [LeetCode #1557](https://leetcode.com/problems/minimum-number-of-vertices-to-reach-all-nodes/description/)。
