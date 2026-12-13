# [3772. 树中子图的最大得分 (Maximum Subgraph Score in a Tree)](https://leetcode.cn/problems/maximum-subgraph-score-in-a-tree/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`数组`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-subgraph-score-in-a-tree/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-subgraph-score-in-a-tree/description/) | 源码：[JavaScript](./3772%20Maximum%20Subgraph%20Score%20in%20a%20Tree.js) · [Go](./3772%20Maximum%20Subgraph%20Score%20in%20a%20Tree.go) · [Rust](./3772%20Maximum%20Subgraph%20Score%20in%20a%20Tree.rs)

## 题目描述

<p>给你一个&nbsp;<strong>无向树&nbsp;</strong>，它包含 <code>n</code> 个节点，编号从 0 到 <code>n - 1</code>。树由一个长度为 <code>n - 1</code> 的二维整数数组 <code>edges</code> 描述，其中 <code>edges[i] = [a<sub>i</sub>, b<sub>i</sub>]</code> 表示在节点 <code>a<sub>i</sub></code> 和节点 <code>b<sub>i</sub></code> 之间有一条边。</p>

<p>另给你一个长度为 <code>n</code> 的整数数组 <code>good</code>，其中 <code>good[i]</code> 为 1 表示第 <code>i</code> 个节点是好节点，为 0 表示它是坏节点。</p>

<p>定义&nbsp;<strong>子图&nbsp;</strong>的&nbsp;<strong>得分&nbsp;</strong>为子图中好节点的数量减去坏节点的数量。</p>

<p>对于每个节点 <code>i</code>，找到包含节点 <code>i</code> 的所有&nbsp;<strong>连通子图&nbsp;</strong>中可能的最大得分。</p>

<p>返回一个长度为 <code>n</code> 的整数数组，其中第 <code>i</code> 个元素是节点 <code>i</code> 的&nbsp;<strong>最大得分&nbsp;</strong>。</p>

<p><strong>子图&nbsp;</strong>是原图的一个子集，其顶点和边均来自原图。</p>

<p><strong>连通子图&nbsp;</strong>是一个子图，其中每一对顶点都可以通过该子图的边相互到达。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<p><img alt="Tree Example 1" src="./images/tree1fixed.png" style="width: 271px; height: 51px;" /></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 3, edges = [[0,1],[1,2]], good = [1,0,1]</span></p>

<p><strong>输出：</strong> <span class="example-io">[1,1,1]</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>绿色节点是好节点，红色节点是坏节点。</li>
	<li>对于每个节点，包含它的最佳连通子图是整棵树，该树有 2 个好节点和 1 个坏节点，得分为 1。</li>
	<li>包含某个节点的其他连通子图可能有相同的得分。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<p><img alt="Tree Example 2" src="./images/tree2.png" style="width: 211px; height: 231px;" /></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 5, edges = [[1,0],[1,2],[1,3],[3,4]], good = [0,1,0,1,1]</span></p>

<p><strong>输出：</strong> <span class="example-io">[2,3,2,3,3]</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>节点 0：最佳连通子图由节点 <code>0, 1, 3, 4</code> 组成，其中有 3 个好节点和 1 个坏节点，得分为 <code>3 - 1 = 2</code>。</li>
	<li>节点 1、3 和 4：最佳连通子图由节点 <code>1, 3, 4</code> 组成，其中有 3 个好节点，得分为 3。</li>
	<li>节点 2：最佳连通子图由节点 <code>1, 2, 3, 4</code> 组成，其中有 3 个好节点和 1 个坏节点，得分为 <code>3 - 1 = 2</code>。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<p><img alt="Tree Example 3" src="./images/tree3.png" style="width: 161px; height: 51px;" /></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 2, edges = [[0,1]], good = [0,0]</span></p>

<p><strong>输出：</strong> <span class="example-io">[-1,-1]</span></p>

<p><strong>解释：</strong></p>

<p>对于每个节点，包含另一节点只会增加一个坏节点，因此每个节点的最佳得分为 -1。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>edges.length == n - 1</code></li>
	<li><code>edges[i] = [a<sub>i</sub>, b<sub>i</sub>]</code></li>
	<li><code>0 &lt;= a<sub>i</sub>, b<sub>i</sub> &lt; n</code></li>
	<li><code>good.length == n</code></li>
	<li><code>0 &lt;= good[i] &lt;= 1</code></li>
	<li>输入保证 <code>edges</code> 表示一棵有效树。</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 包含点 $i$ 的连通子图得分是好点减坏点，应留下对根贡献为正的子树。先做一次树形 DP 得到以各点为根、只向下选正贡献的得分，再换根把「来自父方向的正贡献」并入，得到每个点的全局最大。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> The score of a connected subgraph containing $i$ is good vertices minus bad ones, so we keep only children with positive contribution. A tree DP computes the downward score at every root; rerooting then folds in the positive contribution from the parent side to obtain each vertex's global maximum.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入树 edges 与好点标记 good"]) --> A["点权转为 +1（好）或 -1（坏），建邻接表"]
    A --> B["第一次 DFS 自底向上求只含子树最大得分 dp[u]"]
    B --> C["子节点贡献 max(0, dp[v]) 累加至 dp[u]"]
    C --> D["第二次 DFS 自顶向下换根，并入父方向正贡献"]
    D --> Z(["返回每个节点的全局最大子图得分"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3772 Maximum Subgraph Score in a Tree.js](./3772%20Maximum%20Subgraph%20Score%20in%20a%20Tree.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-subgraph-score-in-a-tree/description/
 */

/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {number[]} good
 * @return {number[]}
 */
var maxSubgraphScore = function(n, edges, good) {
  const adj = Array.from({ length: n }, () => []);
  for (const [u, v] of edges) {
    adj[u].push(v);
    adj[v].push(u);
  }
  const parent = new Int32Array(n).fill(-1);
  const order = new Int32Array(n);
  let tail = 1;
  for (let i = 0; i < n; i++) {
    const u = order[i];
    const p = parent[u];
    for (const v of adj[u]) {
      if (v === p) continue;
      parent[v] = u;
      order[tail++] = v;
    }
  }
  const dp = new Array(n);
  for (let i = 0; i < n; i++) {
    dp[i] = good[i] ? 1 : -1;
  }
  for (let i = n - 1; i >= 1; i--) {
    const u = order[i];
    if (dp[u] > 0) {
      dp[parent[u]] += dp[u];
    }
  }
  for (let i = 1; i < n; i++) {
    const u = order[i];
    const up = dp[parent[u]] - (dp[u] > 0 ? dp[u] : 0);
    if (up > 0) {
      dp[u] += up;
    }
  }
  return dp;
};
```

### Go

> 源码：[3772 Maximum Subgraph Score in a Tree.go](./3772%20Maximum%20Subgraph%20Score%20in%20a%20Tree.go)

```go
// @desc see:https://leetcode.com/problems/maximum-subgraph-score-in-a-tree/description/

func maxSubgraphScore1(n int, edges [][]int, good []int) []int {
	g := make([][]int, n)
	for _, e := range edges {
		x, y := e[0], e[1]
		g[x] = append(g[x], y)
		g[y] = append(g[y], x)
	}

	// subScore[x] 表示（以 0 为根时）包含 x 的子树 x 的最大得分（注意是子树不是子图）
	subScore := make([]int, n)
	// 计算 subScore[x]
	var dfs func(int, int)
	dfs = func(x, fa int) {
		subScore[x] = good[x]*2 - 1 // subScore[x] 一定包含 x
		for _, y := range g[x] {
			if y != fa {
				dfs(y, x)
				// 如果子树 y 的最大得分 > 0，选子树 y，否则不选
				subScore[x] += max(subScore[y], 0)
			}
		}
	}
	dfs(0, -1)

	ans := make([]int, n)
	ans[0] = subScore[0]
	// 对于 x 的儿子 y，计算包含 y 的子图最大得分
	var reroot func(int, int)
	reroot = func(x, fa int) {
		for _, y := range g[x] {
			if y != fa {
				// 从 ans[x] 中去掉子树 y。换根后，这部分内容变成 y 的一棵子树（记作 F）
				scoreF := ans[x] - max(subScore[y], 0)
				// 如果子树 F 的最大得分 > 0，选子树 F，否则不选
				ans[y] = subScore[y] + max(scoreF, 0)
				reroot(y, x)
			}
		}
	}
	reroot(0, -1)
	return ans
}

func maxSubgraphScore(n int, edges [][]int, ans []int) []int {
	g := make([][]int, n)
	for _, e := range edges {
		x, y := e[0], e[1]
		g[x] = append(g[x], y)
		g[y] = append(g[y], x)
	}

	var dfs func(int, int)
	dfs = func(x, fa int) {
		ans[x] = ans[x]*2 - 1
		for _, y := range g[x] {
			if y != fa {
				dfs(y, x)
				// 如果子树 y 的最大得分 > 0，选子树 y，否则不选
				ans[x] += max(ans[y], 0)
			}
		}
	}
	dfs(0, -1)

	// 对于 x 的儿子 y，计算包含 y 的子图最大得分
	var reroot func(int, int)
	reroot = func(x, fa int) {
		for _, y := range g[x] {
			if y != fa {
				// 从 ans[x] 中去掉子树 y。换根后，这部分内容变成 y 的一棵子树（记作 F）
				scoreF := ans[x] - max(ans[y], 0)
				// 如果子树 F 的最大得分 > 0，选子树 F，否则不选
				ans[y] += max(scoreF, 0)
				reroot(y, x)
			}
		}
	}
	reroot(0, -1)
	return ans
}
```

### Rust

> 源码：[3772 Maximum Subgraph Score in a Tree.rs](./3772%20Maximum%20Subgraph%20Score%20in%20a%20Tree.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-subgraph-score-in-a-tree/description/

impl Solution {
    pub fn max_subgraph_score(n: i32, edges: Vec<Vec<i32>>, good: Vec<i32>) -> Vec<i32> {
        let n = n as usize;
        let mut g = vec![Vec::new(); n];
        for e in edges {
            let (x, y) = (e[0] as usize, e[1] as usize);
            g[x].push(y);
            g[y].push(x);
        }

        let mut parent = vec![usize::MAX; n];
        let mut order = Vec::with_capacity(n);
        let mut stack = vec![0usize];
        while let Some(x) = stack.pop() {
            order.push(x);
            for &y in &g[x] {
                if y != parent[x] {
                    parent[y] = x;
                    stack.push(y);
                }
            }
        }

        let mut ans: Vec<i32> = good.into_iter().map(|v| v * 2 - 1).collect();
        for &x in order.iter().rev() {
            let p = parent[x];
            if p != usize::MAX {
                ans[p] += ans[x].max(0);
            }
        }
        for &x in &order {
            for &y in &g[x] {
                if y != parent[x] {
                    let score_f = ans[x] - ans[y].max(0);
                    ans[y] += score_f.max(0);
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
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- Go 题解实现参考自 [EndlessCheng/codeforces-go](https://github.com/EndlessCheng/codeforces-go)。
- 题目来源：[力扣中文 #3772](https://leetcode.cn/problems/maximum-subgraph-score-in-a-tree/description/) · [LeetCode #3772](https://leetcode.com/problems/maximum-subgraph-score-in-a-tree/description/)。
