# [2925. 在树上执行操作以后得到的最大分数 (Maximum Score After Applying Operations on a Tree)](https://leetcode.cn/problems/maximum-score-after-applying-operations-on-a-tree/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`动态规划`、`树形 DP`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-score-after-applying-operations-on-a-tree/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-score-after-applying-operations-on-a-tree/description/) | 源码：[JavaScript](./2925%20Maximum%20Score%20After%20Applying%20Operations%20on%20a%20Tree.js) · [Go](./2925%20Maximum%20Score%20After%20Applying%20Operations%20on%20a%20Tree.go) · [Rust](./2925%20Maximum%20Score%20After%20Applying%20Operations%20on%20a%20Tree.rs)

## 题目描述

<p>有一棵 <code>n</code>&nbsp;个节点的无向树，节点编号为 0&nbsp;到 <code>n - 1</code>&nbsp;，根节点编号为 0&nbsp;。给你一个长度为 <code>n - 1</code>&nbsp;的二维整数数组&nbsp;<code>edges</code>&nbsp;表示这棵树，其中&nbsp;<code>edges[i] = [a<sub>i</sub>, b<sub>i</sub>]</code>&nbsp;表示树中节点&nbsp;<code>a<sub>i</sub></code>&nbsp;和&nbsp;<code>b<sub>i</sub></code>&nbsp;有一条边。</p>

<p>同时给你一个长度为 <code>n</code>&nbsp;下标从 <strong>0</strong>&nbsp;开始的整数数组&nbsp;<code>values</code>&nbsp;，其中&nbsp;<code>values[i]</code>&nbsp;表示第 <code>i</code>&nbsp;个节点的值。</p>

<p>一开始你的分数为 0。在一次操作中，你选择一个节点 <code>i</code>，将 <code>values[i]</code> 的值 <strong>加</strong> 到你的得分上，然后将 <code>values[i]</code> <strong>设置</strong> 为 0。这三个步骤作为一个单一操作同时发生。</p>

<p>如果从根节点出发，到 <strong>任意</strong> 叶子节点经过的路径上的节点值之和都 <strong>不等于</strong> 0 ，那么我们称这棵树是 <strong>健康的</strong>&nbsp;。</p>

<p>你可以对这棵树执行任意次操作，但要求执行完所有操作以后树是&nbsp;<strong>健康的</strong>&nbsp;，请你返回你可以获得的 <strong>最大分数</strong>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<p><img alt="" src="./images/graph-13-1.png" style="width: 515px; height: 443px;" /></p>

<pre>
<b>输入：</b>edges = [[0,1],[0,2],[0,3],[2,4],[4,5]], values = [5,2,5,2,1,1]
<b>输出：</b>11
<b>解释：</b>我们对节点 1、2、3、4 和 5 进行操作，因此值变为 [5,0,0,0,0,0]。叶子节点是节点 1、3 和 5。
- 从 0 到 1 的路径上值的总和等于 5。
- 从 0 到 3 的路径上值的总和等于 5。
- 从 0 到 5 的路径上值的总和等于 5。
每个叶子节点都有非零的路径和，所以树是健康的。得分是所选节点的原始值的总和：2 + 5 + 2 + 1 + 1 = 11。
可以证明 11 是通过在树上执行任何数量的操作所能获得的最大分数。
</pre>

<p><strong class="example">示例 2：</strong></p>

<p><img alt="" src="./images/graph-14-2.png" style="width: 522px; height: 245px;" /></p>

<pre>
<b>输入：</b>edges = [[0,1],[0,2],[1,3],[1,4],[2,5],[2,6]], values = [20,10,9,7,4,3,5]
<b>输出：</b>40
<b>解释：</b>我们对节点 0、2、3 和 4 进行操作，因此值变为 [0,10,0,0,0,3,5]。叶子节点是节点 3、4、5 和 6。
- 从 0 到 3 的路径上值的总和等于 10。
- 从 0 到 4 的路径上值的总和等于 10。
- 从 0 到 5 的路径上值的总和等于 3。
- 从 0 到 6 的路径上值的总和等于 5。
每个叶子节点都有非零的路径和，所以树是健康的。得分是所选节点原始值的总和：20 + 9 + 7 + 4 = 40。
可以证明 40 是通过在树上执行任何数量的操作所能获得的最高分数。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= n &lt;= 2 * 10<sup>4</sup></code></li>
	<li><code>edges.length == n - 1</code></li>
	<li><code>edges[i].length == 2</code></li>
	<li><code>0 &lt;= a<sub>i</sub>, b<sub>i</sub> &lt; n</code></li>
	<li><code>values.length == n</code></li>
	<li><code>1 &lt;= values[i] &lt;= 10<sup>9</sup></code></li>
	<li>输入保证&nbsp;<code>edges</code>&nbsp;构成一棵合法的树。</li>
</ul>

## 解题思路（中文）

### 方法一：树形 DP

> **思考**
>
> 树上每条根到叶的路径必须留下至少一个未选节点，其余节点值可计入得分。若直接枚举每个点选或不选，需保证所有路径约束，状态过多。树形 DP 把约束收束到子树：要么不选根，则子树可全选；要么选根，则每个子树内部仍须各自留下一个未选点。
>
> $\textit{dfs}$ 返回子树总和以及「满足路径约束的最大选取」。叶子只能不选自身才能留下未选点，故第二维为 $0$。非叶取 $\max(\textit{values}[i]+b, a)$，其中 $a$ 为子树全和、 $b$ 为子树均已合法。答案是根的第二维。

题目实际上是让我们从树的所有节点中选出一些节点，使得这些节点的值之和最大，并且每条从根节点到叶子节点的路径上都有一个点没有被选中。

我们可以使用树形 DP 的方法解决这个问题。

我们设计一个函数 $\textit{dfs}(i, fa)$，其中 $i$ 表示当前以节点 $i$ 作为子树的根节点，且 $fa$ 表示 $i$ 的父节点，函数返回一个长度为 $2$ 的数组，其中 $[0]$ 表示该子树中所有节点的值之和，而 $[1]$ 表示该子树满足每条路径上都有一个点没有被选中的最大值。

其中 $[0]$ 的值可以直接通过 DFS 累加每个节点的值得到，而 $[1]$ 的值，则需要考虑两种情况，即节点 $i$ 是否被选中。如果被选中，那么节点 $i$ 的每个子树得必须满足每条路径上都有一个点没有被选中；如果没有被选中，那么节点 $i$ 的每个子树可以选取所有节点。我们取这两种情况中的最大值即可。

需要注意的是，叶子节点的 $[1]$ 的值为 $0$，因为叶子节点没有子树，所以不需要考虑每条路径上都有一个点没有被选中的情况。

答案为 $\textit{dfs}(0, -1)[1]$。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为节点数。

## Solution Explanation (English)

### Solution 1: Tree DP

> **Thinking**
>
> Every root-to-leaf path must keep at least one unselected node; the rest may add to the score. Enumerating select/skip at each vertex while enforcing every path explodes. Tree DP localizes the constraint: skip the root and take whole subtrees, or take the root and leave each subtree still valid.
>
> $\textit{dfs}$ returns the subtree sum and the best valid selection. A leaf can only leave itself unselected, so the second value is $0$. An internal node takes $\max(\textit{values}[i]+b, a)$. The answer is the second value at the root.

The problem is actually asking us to select some nodes from all nodes of the tree so that the sum of these nodes' values is maximized, and there is one node on each path from the root node to the leaf node that is not selected.

We can use the method of tree DP to solve this problem.

We design a function $\textit{dfs}(i, fa)$, where $i$ represents the current node with node $i$ as the root of the subtree, and $fa$ represents the parent node of $i$. The function returns an array of length $2$, where $[0]$ represents the sum of the values of all nodes in the subtree, and $[1]$ represents the maximum value of the subtree satisfying that there is one node not selected on each path.

The value of $[0]$ can be obtained directly by DFS accumulating the values of each node, while the value of $[1]$ needs to consider two situations, namely whether node $i$ is selected. If it is selected, then each subtree of node $i$ must satisfy that there is one node not selected on each path; if it is not selected, then all nodes of each subtree of node $i$ can be selected. We take the maximum of these two situations.

It should be noted that the value of $[1]$ of the leaf node is $0$, because the leaf node has no subtree, so there is no need to consider the situation where there is one node not selected on each path.

The answer is $\textit{dfs}(0, -1)[1]$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the number of nodes.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入树 edges 与点权 values"]) --> A["建树并定义 dfs(i, fa) 返回 (总和, 最大分)"]
    A --> B{"节点 i 是否为叶子?"}
    B -->|"是"| C["必须留该点不选返回 (values[i], 0)"]
    B -->|"否"| D["累加所有子树的和 a 与合法分 b"]
    D --> E["决策: 不选 i 取 a 或选 i 取 values[i]+b"]
    E --> Z(["返回根节点的最大合法得分"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2925 Maximum Score After Applying Operations on a Tree.js](./2925%20Maximum%20Score%20After%20Applying%20Operations%20on%20a%20Tree.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-score-after-applying-operations-on-a-tree/description/
 */

/**
 * @param {number[][]} edges
 * @param {number[]} values
 * @return {number}
 */
function maximumScoreAfterOperations(edges, values) {
    const g = Array.from({
        length: values.length
    }, ()=>[]);
    for (const [a, b] of edges){
        g[a].push(b);
        g[b].push(a);
    }
    const dfs = (i, fa)=>{
        let [a, b] = [
            0,
            0
        ];
        let leaf = true;
        for (const j of g[i]){
            if (j !== fa) {
                const [aa, bb] = dfs(j, i);
                a += aa;
                b += bb;
                leaf = false;
            }
        }
        if (leaf) {
            return [
                values[i],
                0
            ];
        }
        return [
            values[i] + a,
            Math.max(values[i] + b, a)
        ];
    };
    return dfs(0, -1)[1];
}
```

### Go

> 源码：[2925 Maximum Score After Applying Operations on a Tree.go](./2925%20Maximum%20Score%20After%20Applying%20Operations%20on%20a%20Tree.go)

```go
// @desc see:https://leetcode.com/problems/maximum-score-after-applying-operations-on-a-tree/description/

func maximumScoreAfterOperations(edges [][]int, values []int) int64 {
	g := make([][]int, len(values))
	for _, e := range edges {
		a, b := e[0], e[1]
		g[a] = append(g[a], b)
		g[b] = append(g[b], a)
	}
	var dfs func(int, int) (int64, int64)
	dfs = func(i, fa int) (int64, int64) {
		a, b := int64(0), int64(0)
		leaf := true
		for _, j := range g[i] {
			if j != fa {
				leaf = false
				aa, bb := dfs(j, i)
				a += aa
				b += bb
			}
		}
		if leaf {
			return int64(values[i]), int64(0)
		}
		return int64(values[i]) + a, max(int64(values[i])+b, a)
	}
	_, b := dfs(0, -1)
	return b
}
```

### Rust

> 源码：[2925 Maximum Score After Applying Operations on a Tree.rs](./2925%20Maximum%20Score%20After%20Applying%20Operations%20on%20a%20Tree.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-score-after-applying-operations-on-a-tree/description/

impl Solution {
    pub fn maximum_score_after_operations(edges: Vec<Vec<i32>>, values: Vec<i32>) -> i64 {
        fn dfs(i: usize, fa: usize, g: &[Vec<usize>], values: &[i32]) -> (i64, i64) {
            let mut a = 0i64;
            let mut b = 0i64;
            let mut leaf = true;
            for &j in &g[i] {
                if j != fa {
                    leaf = false;
                    let (aa, bb) = dfs(j, i, g, values);
                    a += aa;
                    b += bb;
                }
            }
            let v = values[i] as i64;
            if leaf {
                (v, 0)
            } else {
                (v + a, (v + b).max(a))
            }
        }

        let mut g = vec![Vec::new(); values.len()];
        for e in edges {
            let (a, b) = (e[0] as usize, e[1] as usize);
            g[a].push(b);
            g[b].push(a);
        }
        let (_, b) = dfs(0, usize::MAX, &g, &values);
        b
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2925](https://leetcode.cn/problems/maximum-score-after-applying-operations-on-a-tree/description/) · [LeetCode #2925](https://leetcode.com/problems/maximum-score-after-applying-operations-on-a-tree/description/)。
