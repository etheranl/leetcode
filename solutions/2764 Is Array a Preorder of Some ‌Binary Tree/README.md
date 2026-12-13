# [2764. 数组是否表示某二叉树的前序遍历 (Is Array a Preorder of Some ‌Binary Tree) 🔒](https://leetcode.cn/problems/is-array-a-preorder-of-some-binary-tree/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`栈`、`树`、`深度优先搜索`、`二叉树`
>
> [力扣中文题面](https://leetcode.cn/problems/is-array-a-preorder-of-some-binary-tree/description/) · [LeetCode 英文题面](https://leetcode.com/problems/is-array-a-preorder-of-some-binary-tree/description/) | 源码：[JavaScript](./2764%20Is%20Array%20a%20Preorder%20of%20Some%20%E2%80%8CBinary%20Tree.js) · [Go](./2764%20Is%20Array%20a%20Preorder%20of%20Some%20%E2%80%8CBinary%20Tree.go) · [Rust](./2764%20Is%20Array%20a%20Preorder%20of%20Some%20%E2%80%8CBinary%20Tree.rs)

## 题目描述

<p>给定一个以 <strong>0</strong> 为起始索引的整数 <strong>二维数组</strong> <code>nodes</code> ，你的任务是确定给定的数组是否表示某个 <strong>二叉</strong> 树的 <strong>前序</strong> 遍历。</p>

<p>对于每个索引 <code>i</code> ，<code>nodes[i] = [id, parentId]</code> ，其中 <code>id</code> 是索引 <code>i</code> 处节点的 id，<code>parentId</code> 是其在树中的父节点 id（如果该节点没有父节点，则 <code>parentId = -1</code> ）。</p>

<p>如果给定的数组表示某个树的前序遍历，则返回 <code>true</code> ，否则返回 <code>false</code> 。</p>

<p><strong>注意</strong>：树的 <strong>前序</strong> 遍历是一种递归的遍历方式，它首先访问当前节点，然后对左子节点进行前序遍历，最后对右子节点进行前序遍历。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<b>输入：</b>nodes = [[0,-1],[1,0],[2,0],[3,2],[4,2]]
<b>输出：</b>true
<b>解释：</b>给定的 nodes 数组可以构成下面图片中的树。 
我们可以验证这是树的前序遍历，首先访问节点 0，然后对左子节点进行前序遍历，即 [1] ，然后对右子节点进行前序遍历，即 [2,3,4] 。
</pre>

<p><img alt="" src="./images/1.png" style="padding: 10px; background: #fff; border-radius: .5rem; width: 250px; height: 251px;" /></p>

<p><strong class="example">示例 2：</strong></p>

<pre>
<b>输入：</b>nodes = [[0,-1],[1,0],[2,0],[3,1],[4,1]]
<b>输出：</b>false
<b>解释：</b>给定的 nodes 数组可以构成下面图片中的树。 
对于前序遍历，首先访问节点 0，然后对左子节点进行前序遍历，即 [1,3,4]，但是我们可以看到在给定的顺序中，2 位于 1 和 3 之间，因此它不是树的前序遍历。
</pre>

<p><img alt="" src="./images/2.png" style="padding: 10px; background: #fff; border-radius: .5rem; width: 250px; height: 251px;" /></p>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nodes.length &lt;= 10<sup>5</sup></code></li>
	<li><code>nodes[i].length == 2</code></li>
	<li><code>0 &lt;= nodes[i][0] &lt;= 10<sup>5</sup></code></li>
	<li><code>-1 &lt;= nodes[i][1] &lt;= 10<sup>5</sup></code></li>
	<li>生成的输入保证 <code>nodes</code> 可以组成二叉树。</li>
</ul>

## 解题思路（中文）

### 方法一：DFS

> **思考**
>
> 给定带父指针的结点序列，判断它是否某棵二叉树的先序。按定义重建后再遍历，需要额外核对结构。
>
> 先按父指针建出子女列表，再从根做先序 DFS：当前结点必须等于序列第 $k$ 项，然后按子女出现顺序递归。走完时 $k$ 应恰好等于结点数。

我们先根据 $\textit{nodes}$ 数据构建图 $g$，其中 $g[i]$ 表示节点 $i$ 的所有子节点。

接下来，设计一个函数 $\textit{dfs}(i)$，表示从节点 $i$ 开始进行先序遍历，用一个变量 $k$ 表示当前遍历到 $\textit{nodes}$ 列表的第 $k$ 个节点，初始时 $k=0$。

函数 $\textit{dfs}(i)$ 的执行逻辑如下：

- 如果 $i \neq \textit{nodes}[k][0]$，说明当前序列不是二叉树的先序遍历序列，返回 `false`。
- 否则，我们将 $k$ 加 $1$，然后递归搜索 $i$ 的所有子节点，如果搜索过程中发现 `false`，那么提前返回 `false`，否则搜索结束，返回 `true`。

在主函数中，我们调用 $\textit{dfs}(\textit{nodes}[0][0])$，如果返回值为 `true`，并且 $k = |\textit{nodes}|$，那么 $\textit{nodes}$ 序列是二叉树的先序遍历序列，返回 `true`，否则返回 `false`。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是 $\textit{nodes}$ 中的节点数目。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Given nodes with parent pointers, decide whether the list is a preorder of some binary tree. Rebuilding and walking the tree would check the same fact with extra structure.
>
> Build child lists from the parents, then DFS from the root: the current node must equal item $k$ of the list, then recurse in child order. At the end $k$ must equal the number of nodes.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入节点父关系数组 nodes"]) --> A["按父节点分组建邻接表 g，设先序游标 k = 0"]
    A --> B["从根节点启动递归 dfs(u)"]
    B --> C{"u == nodes[k][0]?"}
    C -->|"否"| Z1(["返回 false"])
    C -->|"是"| D["游标 k += 1，依次对 g[u] 子节点递归 dfs"]
    D --> E{"所有递归返回 true 且 k == n?"}
    E -->|"是"| Z2(["返回 true"])
    E -->|"否"| Z1
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2764 Is Array a Preorder of Some ‌Binary Tree.js](./2764%20Is%20Array%20a%20Preorder%20of%20Some%20%E2%80%8CBinary%20Tree.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/is-array-a-preorder-of-some-binary-tree/description/
 */

function isPreorder(nodes) {
    let k = 0;
    const g = new Map();
    for (const [i, p] of nodes){
        if (!g.has(p)) {
            g.set(p, []);
        }
        g.get(p).push(i);
    }
    const dfs = (i)=>{
        if (i !== nodes[k][0]) {
            return false;
        }
        ++k;
        for (const j of g.get(i) ?? []){
            if (!dfs(j)) {
                return false;
            }
        }
        return true;
    };
    return dfs(nodes[0][0]) && k === nodes.length;
}
```

### Go

> 源码：[2764 Is Array a Preorder of Some ‌Binary Tree.go](./2764%20Is%20Array%20a%20Preorder%20of%20Some%20%E2%80%8CBinary%20Tree.go)

```go
// @desc see:https://leetcode.com/problems/is-array-a-preorder-of-some-binary-tree/description/

func isPreorder(nodes [][]int) bool {
	k := 0
	g := map[int][]int{}
	for _, node := range nodes {
		g[node[1]] = append(g[node[1]], node[0])
	}
	var dfs func(int) bool
	dfs = func(i int) bool {
		if i != nodes[k][0] {
			return false
		}
		k++
		for _, j := range g[i] {
			if !dfs(j) {
				return false
			}
		}
		return true
	}
	return dfs(nodes[0][0]) && k == len(nodes)
}
```

### Rust

> 源码：[2764 Is Array a Preorder of Some ‌Binary Tree.rs](./2764%20Is%20Array%20a%20Preorder%20of%20Some%20%E2%80%8CBinary%20Tree.rs)

```rust
// @desc see:https://leetcode.com/problems/is-array-a-preorder-of-some-binary-tree/description/

use std::collections::HashMap;

impl Solution {
    pub fn is_preorder(nodes: Vec<Vec<i32>>) -> bool {
        let mut g: HashMap<i32, Vec<i32>> = HashMap::new();
        for node in &nodes {
            g.entry(node[1]).or_default().push(node[0]);
        }

        fn dfs(
            i: i32,
            nodes: &[Vec<i32>],
            g: &HashMap<i32, Vec<i32>>,
            k: &mut usize,
        ) -> bool {
            if *k >= nodes.len() || i != nodes[*k][0] {
                return false;
            }
            *k += 1;
            if let Some(children) = g.get(&i) {
                for &j in children {
                    if !dfs(j, nodes, g, k) {
                        return false;
                    }
                }
            }
            true
        }

        let mut k = 0usize;
        dfs(nodes[0][0], &nodes, &g, &mut k) && k == nodes.len()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2764](https://leetcode.cn/problems/is-array-a-preorder-of-some-binary-tree/description/) · [LeetCode #2764](https://leetcode.com/problems/is-array-a-preorder-of-some-binary-tree/description/)。
