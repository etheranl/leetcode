# [1273. 删除树节点 (Delete Tree Nodes) 🔒](https://leetcode.cn/problems/delete-tree-nodes/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`广度优先搜索`、`数组`、`树形 DP`
>
> [力扣中文题面](https://leetcode.cn/problems/delete-tree-nodes/description/) · [LeetCode 英文题面](https://leetcode.com/problems/delete-tree-nodes/description/) | 源码：[JavaScript](./1273%20Delete%20Tree%20Nodes.js) · [Go](./1273%20Delete%20Tree%20Nodes.go) · [Rust](./1273%20Delete%20Tree%20Nodes.rs)

## 题目描述

<p>给你一棵以节点 0 为根节点的树，定义如下：</p>

<ul>
	<li>节点的总数为&nbsp;<code>nodes</code>&nbsp;个；</li>
	<li>第&nbsp;<code>i</code> 个节点的值为&nbsp;<code>value[i]</code>&nbsp;；</li>
	<li>第&nbsp;<code>i</code> 个节点的父节点是&nbsp;<code>parent[i]</code>&nbsp;。</li>
</ul>

<p>请你删除节点值之和为 0 的每一棵子树。</p>

<p>在完成所有删除之后，返回树中剩余节点的数目。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/1421_sample_1.png" style="height: 347px; width: 403px;"></p>

<pre><strong>输入：</strong>nodes = 7, parent = [-1,0,0,1,2,2,2], value = [1,-2,4,0,-2,-1,-1]
<strong>输出：</strong>2
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>nodes = 7, parent = [-1,0,0,1,2,2,2], value = [1,-2,4,0,-2,-1,-2]
<strong>输出：</strong>6
</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>nodes = 5, parent = [-1,0,1,0,0], value = [-672,441,18,728,378]
<strong>输出：</strong>5
</pre>

<p><strong>示例 4：</strong></p>

<pre><strong>输入：</strong>nodes = 5, parent = [-1,0,0,1,1], value = [-686,-842,616,-739,-746]
<strong>输出：</strong>5
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nodes &lt;= 10^4</code></li>
	<li><code>parent.length == nodes</code></li>
	<li><code>0 &lt;= parent[i] &lt;= nodes - 1</code></li>
	<li><code>parent[0] == -1</code>&nbsp;表示节点 <code>0</code> 是树的根。</li>
	<li><code>value.length == nodes</code></li>
	<li><code>-10^5 &lt;= value[i] &lt;= 10^5</code></li>
	<li>题目输入数据 <strong>保证</strong> 是一棵 <strong>有效的树</strong> 。</li>
</ul>

## 解题思路（中文）

### 方法一：DFS

> **思考**
>
> 子树权和为 $0$ 则整棵子树删除。 $n \le 10^4$，自底向上一次 DFS 即可：先汇总子女的权与残存节点数，若本子树权和为 $0$ 则残存数置 $0$。返回根的残存数。后序保证删子再决定父亲。

我们先将树转换成图 $g$，其中 $g[i]$ 表示节点 $i$ 的所有子节点。

然后我们设计一个函数 $\textit{dfs}(i)$，表示以节点 $i$ 为根的子树的节点数目和权值之和。那么答案就是 $\textit{dfs}(0)[1]$。

在这个函数中，我们递归地计算出以每个子节点 $j$ 为根的子树的节点数目和权值之和，然后将这些值进行累加，如果累加后的值为零，那么我们就将这个子树的节点数目置为零。最后我们返回以节点 $i$ 为根的子树的节点数目和权值之和。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是树的节点数目。

## Solution Explanation (English)

### Solution 1: DFS

> **Thinking**
>
> A subtree whose values sum to $0$ is deleted. $n \le 10^4$, so one bottom-up DFS: sum children's values and surviving sizes, then zero the size if this subtree sums to $0$. The root's surviving size is the answer. Post-order deletes children before the parent decides.

First, we convert the tree into a graph $g$, where $g[i]$ represents all the child nodes of node $i$.

Then we design a function $\textit{dfs}(i)$, which represents the number of nodes and the sum of the weights in the subtree rooted at node $i$. The answer is $\textit{dfs}(0)[1]$.

In this function, we recursively calculate the number of nodes and the sum of the weights in the subtree rooted at each child node $j$, and then accumulate these values. If the accumulated value is zero, we set the number of nodes in this subtree to zero. Finally, we return the number of nodes and the sum of the weights in the subtree rooted at node $i$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the number of nodes in the tree.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nodes, parent, value"]) --> A["根据 parent 构建邻接表 children"]
    A --> B["后序 dfs(u) 汇总子树权和 s 与节点数 c"]
    B --> C{"当前子树权和 s = 0?"}
    C -->|"是"| D["将残存节点数 c 置为 0"]
    C -->|"否"| E["保留当前权和 s 与节点数 c"]
    D --> F["向上返回 (s, c)"]
    E --> F
    F --> Z(["返回根 dfs(0) 的残存节点数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1273 Delete Tree Nodes.js](./1273%20Delete%20Tree%20Nodes.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/delete-tree-nodes/description/
 */

/**
 * @param {number} nodes
 * @param {number[]} parent
 * @param {number[]} value
 * @return {number}
 */
var deleteTreeNodes = function(nodes, parent, value) {
  const children = new Array(nodes).fill().map(() => []);

  for (let i = 1; i < nodes; i++) {
    children[parent[i]].push(i);
  }

  return dfs(0)[1];

  function dfs(node) {
    let subtreeSum = value[node];
    let subtreeCount = 1;

    for (const child of children[node]) {
      const [childSum, childCount] = dfs(child);
      subtreeSum += childSum;
      subtreeCount += childCount;
    }

    if (subtreeSum === 0) {
      return [0, 0];
    }

    return [subtreeSum, subtreeCount];
  }
};
```

### Go

> 源码：[1273 Delete Tree Nodes.go](./1273%20Delete%20Tree%20Nodes.go)

```go
// @desc see:https://leetcode.com/problems/delete-tree-nodes/description/

func deleteTreeNodes(nodes int, parent []int, value []int) int {
	g := make([][]int, nodes)
	for i := 1; i < nodes; i++ {
		g[parent[i]] = append(g[parent[i]], i)
	}
	type pair struct{ s, n int }
	var dfs func(int) pair
	dfs = func(i int) pair {
		s, m := value[i], 1
		for _, j := range g[i] {
			t := dfs(j)
			s += t.s
			m += t.n
		}
		if s == 0 {
			m = 0
		}
		return pair{s, m}
	}
	return dfs(0).n
}
```

### Rust

> 源码：[1273 Delete Tree Nodes.rs](./1273%20Delete%20Tree%20Nodes.rs)

```rust
// @desc see:https://leetcode.com/problems/delete-tree-nodes/description/

use std::collections::HashMap;

impl Solution {
    pub fn delete_tree_nodes(nodes: i32, parent: Vec<i32>, value: Vec<i32>) -> i32 {
        let mut hm: HashMap<usize, Vec<usize>> = HashMap::new();
        let n = nodes as usize;
        let mut root = n;
        for i in 0..n {
            if parent[i] != -1 {
                hm.entry(parent[i] as usize).or_default().push(i);
            } else {
                root = i;
            }
        }
        let (_, size) = Self::postorder(root, &hm, &value, n);
        size as i32
    }

    fn postorder(
        i: usize,
        hm: &HashMap<usize, Vec<usize>>,
        value: &[i32],
        n: usize,
    ) -> (i32, usize) {
        let mut sum = value[i];
        let mut size = 1;
        if let Some(children) = hm.get(&i) {
            for &j in children {
                let child = Self::postorder(j, hm, value, n);
                sum += child.0;
                size += child.1;
            }
        }
        if sum == 0 {
            (0, 0)
        } else {
            (sum, size)
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #1273](https://leetcode.cn/problems/delete-tree-nodes/description/) · [LeetCode #1273](https://leetcode.com/problems/delete-tree-nodes/description/)。
