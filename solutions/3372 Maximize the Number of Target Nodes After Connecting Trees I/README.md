# [3372. 连接两棵树后最大目标节点数目 I (Maximize the Number of Target Nodes After Connecting Trees I)](https://leetcode.cn/problems/maximize-the-number-of-target-nodes-after-connecting-trees-i/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`广度优先搜索`
>
> [力扣中文题面](https://leetcode.cn/problems/maximize-the-number-of-target-nodes-after-connecting-trees-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximize-the-number-of-target-nodes-after-connecting-trees-i/description/) | 源码：[JavaScript](./3372%20Maximize%20the%20Number%20of%20Target%20Nodes%20After%20Connecting%20Trees%20I.js) · [Go](./3372%20Maximize%20the%20Number%20of%20Target%20Nodes%20After%20Connecting%20Trees%20I.go) · [Rust](./3372%20Maximize%20the%20Number%20of%20Target%20Nodes%20After%20Connecting%20Trees%20I.rs)

## 题目描述

<p>有两棵 <strong>无向</strong>&nbsp;树，分别有&nbsp;<code>n</code> 和&nbsp;<code>m</code>&nbsp;个树节点。两棵树中的节点编号分别为<code>[0, n - 1]</code> 和&nbsp;<code>[0, m - 1]</code>&nbsp;中的整数。</p>

<p>给你两个二维整数&nbsp;<code>edges1</code> 和&nbsp;<code>edges2</code>&nbsp;，长度分别为&nbsp;<code>n - 1</code> 和&nbsp;<code>m - 1</code>&nbsp;，其中&nbsp;<code>edges1[i] = [a<sub>i</sub>, b<sub>i</sub>]</code>&nbsp;表示第一棵树中节点&nbsp;<code>a<sub>i</sub></code> 和&nbsp;<code>b<sub>i</sub></code>&nbsp;之间有一条边，<code>edges2[i] = [u<sub>i</sub>, v<sub>i</sub>]</code>&nbsp;表示第二棵树中节点&nbsp;<code>u<sub>i</sub></code> 和&nbsp;<code>v<sub>i</sub></code>&nbsp;之间有一条边。同时给你一个整数&nbsp;<code>k</code>&nbsp;。</p>

<p>如果节点 <code>u</code>&nbsp;和节点 <code>v</code>&nbsp;之间路径的边数小于等于 <code>k</code>&nbsp;，那么我们称节点 <code>u</code>&nbsp;是节点 <code>v</code>&nbsp;的 <strong>目标节点</strong>&nbsp;。<strong>注意</strong>&nbsp;，一个节点一定是它自己的 <strong>目标节点</strong>&nbsp;。</p>

<p>请你返回一个长度为&nbsp;<code>n</code> 的整数数组&nbsp;<code>answer</code>&nbsp;，<code>answer[i]</code>&nbsp;表示将第一棵树中的一个节点与第二棵树中的一个节点连接一条边后，第一棵树中节点 <code>i</code>&nbsp;的 <strong>目标节点</strong>&nbsp;数目的 <strong>最大值</strong>&nbsp;。</p>

<p><strong>注意</strong>&nbsp;，每个查询相互独立。意味着进行下一次查询之前，你需要先把刚添加的边给删掉。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>edges1 = [[0,1],[0,2],[2,3],[2,4]], edges2 = [[0,1],[0,2],[0,3],[2,7],[1,4],[4,5],[4,6]], k = 2</span></p>

<p><span class="example-io"><b>输出：</b>[9,7,9,8,8]</span></p>

<p><b>解释：</b></p>

<ul>
	<li>对于&nbsp;<code>i = 0</code>&nbsp;，连接第一棵树中的节点 0 和第二棵树中的节点 0 。</li>
	<li>对于&nbsp;<code>i = 1</code>&nbsp;，连接第一棵树中的节点 1 和第二棵树中的节点 0 。</li>
	<li>对于&nbsp;<code>i = 2</code>&nbsp;，连接第一棵树中的节点 2 和第二棵树中的节点 4 。</li>
	<li>对于&nbsp;<code>i = 3</code>&nbsp;，连接第一棵树中的节点 3 和第二棵树中的节点 4 。</li>
	<li>对于&nbsp;<code>i = 4</code>&nbsp;，连接第一棵树中的节点 4&nbsp;和第二棵树中的节点 4 。</li>
</ul>

<p><img alt="" src="./images/3982-1.png" style="width: 600px; height: 169px;" /></p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>edges1 = [[0,1],[0,2],[0,3],[0,4]], edges2 = [[0,1],[1,2],[2,3]], k = 1</span></p>

<p><span class="example-io"><b>输出：</b>[6,3,3,3,3]</span></p>

<p><b>解释：</b></p>

<p>对于每个&nbsp;<code>i</code>&nbsp;，连接第一棵树中的节点&nbsp;<code>i</code>&nbsp;和第二棵树中的任意一个节点。</p>
<img alt="" src="./images/3928-2.png" style="height: 281px; width: 500px;" /></div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= n, m &lt;= 1000</code></li>
	<li><code>edges1.length == n - 1</code></li>
	<li><code>edges2.length == m - 1</code></li>
	<li><code>edges1[i].length == edges2[i].length == 2</code></li>
	<li><code>edges1[i] = [a<sub>i</sub>, b<sub>i</sub>]</code></li>
	<li><code>0 &lt;= a<sub>i</sub>, b<sub>i</sub> &lt; n</code></li>
	<li><code>edges2[i] = [u<sub>i</sub>, v<sub>i</sub>]</code></li>
	<li><code>0 &lt;= u<sub>i</sub>, v<sub>i</sub> &lt; m</code></li>
	<li>输入保证&nbsp;<code>edges1</code>&nbsp;和&nbsp;<code>edges2</code>&nbsp;都表示合法的树。</li>
	<li><code>0 &lt;= k &lt;= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一：枚举 + DFS

> **思考**
>
> 把第一棵树的 $i$ 连到第二棵的某个 $j$，目标节点是距离不超过 $k$ 的点。 $n,m \le 1000$，可对每个起点 DFS。
>
> 连边后， $i$ 侧贡献为深度 $\le k$ 的点数； $j$ 侧深度预算变成 $k-1$。第二棵树上这个量与 $i$ 无关，取全局最大即可。
>
> 因此先算第二棵每个点深度 $\le k-1$ 的点数的最大值 $t$，再对第一棵每个 $i$ 加上深度 $\le k$ 的点数。

根据题目描述，要使得节点 $i$ 的目标节点数目最大，对于第 $i$ 个节点，我们一定会选择该节点与第二棵树中的其中一个节点 $j$ 相连，因此，节点 $i$ 的目标节点数可以分成两部分计算：

- 在第一棵树中，从节点 $i$ 出发，深度不超过 $k$ 的节点数目；
- 在第二棵树中，从任意节点 $j$ 出发，深度不超过 $k - 1$ 的节点数目，取最大值。

因此，我们可以先计算第二棵树中每个节点的深度不超过 $k - 1$ 的节点数目，然后枚举第一棵树中的每个节点 $i$，计算上述两部分的和，取最大值即可。

时间复杂度 $O(n^2 + m^2)$，空间复杂度 $O(n + m)$。其中 $n$ 和 $m$ 分别为两棵树的节点数。

## Solution Explanation (English)

### Solution 1: Enumeration + DFS

> **Thinking**
>
> We connect $i$ in the first tree to some $j$ in the second; targets are nodes within distance $k$. With $n,m \le 1000$ we may DFS from every start.
>
> After the new edge, $i$ contributes nodes at depth $\le k$, while $j$ has budget $k-1$. The second-tree quantity does not depend on $i$, so we take its global maximum.
>
> Compute $t$, the best depth-$(k-1)$ count in the second tree, then add the depth-$k$ count of each $i$ in the first tree.

According to the problem description, to maximize the number of target nodes for node $i$, we must connect node $i$ to one of the nodes $j$ in the second tree. Therefore, the number of target nodes for node $i$ can be divided into two parts:

- In the first tree, the number of nodes reachable from node $i$ within a depth of $k$.
- In the second tree, the maximum number of nodes reachable from any node $j$ within a depth of $k - 1$.

Thus, we can first calculate the number of nodes reachable within a depth of $k - 1$ for each node in the second tree. Then, we enumerate each node $i$ in the first tree, calculate the sum of the two parts mentioned above, and take the maximum value.

The time complexity is $O(n^2 + m^2)$, and the space complexity is $O(n + m)$, where $n$ and $m$ are the number of nodes in the two trees, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入两棵树 edges1, edges2 与 k"]) --> A["对树 2 每个起点 DFS 求深度 ≤ k-1 点数"]
    A --> B["记录树 2 所有起点贡献的最大值 t"]
    B --> C["遍历树 1 的每个节点 i"]
    C --> D["DFS 求树 1 从 i 出发深度 ≤ k 的点数"]
    D --> E["将该点数加上 t 写入 ans[i]"]
    E --> Z(["返回结果数组 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3372 Maximize the Number of Target Nodes After Connecting Trees I.js](./3372%20Maximize%20the%20Number%20of%20Target%20Nodes%20After%20Connecting%20Trees%20I.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximize-the-number-of-target-nodes-after-connecting-trees-i/description/
 */

/**
 * @param {number[][]} edges1
 * @param {number[][]} edges2
 * @param {number} k
 * @return {number[]}
 */
function maxTargetNodes(edges1, edges2, k) {
    const g2 = build(edges2);
    const m = edges2.length + 1;
    let t = 0;
    for(let i = 0; i < m; i++){
        t = Math.max(t, dfs(g2, i, -1, k - 1));
    }
    const g1 = build(edges1);
    const n = edges1.length + 1;
    const ans = Array(n).fill(t);
    for(let i = 0; i < n; i++){
        ans[i] += dfs(g1, i, -1, k);
    }
    return ans;
}
function build(edges) {
    const n = edges.length + 1;
    const g = Array.from({
        length: n
    }, ()=>[]);
    for (const [a, b] of edges){
        g[a].push(b);
        g[b].push(a);
    }
    return g;
}
function dfs(g, a, fa, d) {
    if (d < 0) {
        return 0;
    }
    let cnt = 1;
    for (const b of g[a]){
        if (b !== fa) {
            cnt += dfs(g, b, a, d - 1);
        }
    }
    return cnt;
}
```

### Go

> 源码：[3372 Maximize the Number of Target Nodes After Connecting Trees I.go](./3372%20Maximize%20the%20Number%20of%20Target%20Nodes%20After%20Connecting%20Trees%20I.go)

```go
// @desc see:https://leetcode.com/problems/maximize-the-number-of-target-nodes-after-connecting-trees-i/description/

func maxTargetNodes(edges1 [][]int, edges2 [][]int, k int) []int {
	g2 := build(edges2)
	m := len(edges2) + 1
	t := 0
	for i := 0; i < m; i++ {
		t = max(t, dfs(g2, i, -1, k-1))
	}

	g1 := build(edges1)
	n := len(edges1) + 1
	ans := make([]int, n)
	for i := 0; i < n; i++ {
		ans[i] = t + dfs(g1, i, -1, k)
	}
	return ans
}

func build(edges [][]int) [][]int {
	n := len(edges) + 1
	g := make([][]int, n)
	for _, e := range edges {
		a, b := e[0], e[1]
		g[a] = append(g[a], b)
		g[b] = append(g[b], a)
	}
	return g
}

func dfs(g [][]int, a, fa, d int) int {
	if d < 0 {
		return 0
	}
	cnt := 1
	for _, b := range g[a] {
		if b != fa {
			cnt += dfs(g, b, a, d-1)
		}
	}
	return cnt
}
```

### Rust

> 源码：[3372 Maximize the Number of Target Nodes After Connecting Trees I.rs](./3372%20Maximize%20the%20Number%20of%20Target%20Nodes%20After%20Connecting%20Trees%20I.rs)

```rust
// @desc see:https://leetcode.com/problems/maximize-the-number-of-target-nodes-after-connecting-trees-i/description/

impl Solution {
    pub fn max_target_nodes(edges1: Vec<Vec<i32>>, edges2: Vec<Vec<i32>>, k: i32) -> Vec<i32> {
        fn build(edges: &Vec<Vec<i32>>) -> Vec<Vec<i32>> {
            let n = edges.len() + 1;
            let mut g = vec![vec![]; n];
            for e in edges {
                let a = e[0] as usize;
                let b = e[1] as usize;
                g[a].push(b as i32);
                g[b].push(a as i32);
            }
            g
        }

        fn dfs(g: &Vec<Vec<i32>>, a: usize, fa: i32, d: i32) -> i32 {
            if d < 0 {
                return 0;
            }
            let mut cnt = 1;
            for &b in &g[a] {
                if b != fa {
                    cnt += dfs(g, b as usize, a as i32, d - 1);
                }
            }
            cnt
        }

        let g2 = build(&edges2);
        let m = edges2.len() + 1;
        let mut t = 0;
        for i in 0..m {
            t = t.max(dfs(&g2, i, -1, k - 1));
        }

        let g1 = build(&edges1);
        let n = edges1.len() + 1;
        let mut ans = vec![t; n];
        for i in 0..n {
            ans[i] += dfs(&g1, i, -1, k);
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3372](https://leetcode.cn/problems/maximize-the-number-of-target-nodes-after-connecting-trees-i/description/) · [LeetCode #3372](https://leetcode.com/problems/maximize-the-number-of-target-nodes-after-connecting-trees-i/description/)。
