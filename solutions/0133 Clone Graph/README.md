# [133. 克隆图 (Clone Graph)](https://leetcode.cn/problems/clone-graph/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`深度优先搜索`、`广度优先搜索`、`图`、`哈希表`
>
> [力扣中文题面](https://leetcode.cn/problems/clone-graph/description/) · [LeetCode 英文题面](https://leetcode.com/problems/clone-graph/description/) | 源码：[JavaScript](./133%20Clone%20Graph.js) · [Go](./133%20Clone%20Graph.go)

## 题目描述

<p>给你无向&nbsp;<strong><a href="https://baike.baidu.com/item/连通图/6460995?fr=aladdin" target="_blank">连通</a>&nbsp;</strong>图中一个节点的引用，请你返回该图的&nbsp;<a href="https://baike.baidu.com/item/深拷贝/22785317?fr=aladdin" target="_blank"><strong>深拷贝</strong></a>（克隆）。</p>

<p>图中的每个节点都包含它的值 <code>val</code>（<code>int</code>） 和其邻居的列表（<code>list[Node]</code>）。</p>

<pre>
class Node {
    public int val;
    public List&lt;Node&gt; neighbors;
}</pre>

<p>&nbsp;</p>

<p><strong>测试用例格式：</strong></p>

<p>简单起见，每个节点的值都和它的索引相同。例如，第一个节点值为 1（<code>val = 1</code>），第二个节点值为 2（<code>val = 2</code>），以此类推。该图在测试用例中使用邻接列表表示。</p>

<p><strong>邻接列表</strong> 是用于表示有限图的无序列表的集合。每个列表都描述了图中节点的邻居集。</p>

<p>给定节点将始终是图中的第一个节点（值为 1）。你必须将&nbsp;<strong>给定节点的拷贝&nbsp;</strong>作为对克隆图的引用返回。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/133_clone_graph_question.png" style="height: 500px; width: 500px;" /></p>

<pre>
<strong>输入：</strong>adjList = [[2,4],[1,3],[2,4],[1,3]]
<strong>输出：</strong>[[2,4],[1,3],[2,4],[1,3]]
<strong>解释：
</strong>图中有 4 个节点。
节点 1 的值是 1，它有两个邻居：节点 2 和 4 。
节点 2 的值是 2，它有两个邻居：节点 1 和 3 。
节点 3 的值是 3，它有两个邻居：节点 2 和 4 。
节点 4 的值是 4，它有两个邻居：节点 1 和 3 。
</pre>

<p><strong>示例 2：</strong></p>

<p><img alt="" src="./images/graph.png" style="height: 148px; width: 163px;" /></p>

<pre>
<strong>输入：</strong>adjList = [[]]
<strong>输出：</strong>[[]]
<strong>解释：</strong>输入包含一个空列表。该图仅仅只有一个值为 1 的节点，它没有任何邻居。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>adjList = []
<strong>输出：</strong>[]
<strong>解释：</strong>这个图是空的，它不含任何节点。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>这张图中的节点数在 <code>[0, 100]</code>&nbsp;之间。</li>
	<li><code>1 &lt;= Node.val &lt;= 100</code></li>
	<li>每个节点值&nbsp;<code>Node.val</code> 都是唯一的，</li>
	<li>图中没有重复的边，也没有自环。</li>
	<li>图是连通图，你可以从给定节点访问到所有节点。</li>
</ul>

## 解题思路（中文）

### 方法一：哈希表 + DFS

> **思考**
>
> 深拷贝连通无向图，节点值唯一， $n\le 100$。只复制值不够，邻居指针必须指向新图中的对应节点，且图中有环，直接递归会转圈。
>
> 用哈希表记下「原节点 → 副本」。第一次访问时建好副本再递归邻居，再次遇到同一节点则直接返回已有副本，环被截断。

我们用一个哈希表 $g$ 记录原图中的每个节点和它的拷贝节点之间的对应关系，然后进行深度优先搜索。

我们定义函数 $\textit{dfs}(\textit{node})$，它的功能是返回 $\textit{node}$ 节点的拷贝节点。 $\textit{dfs}(\textit{node})$ 的过程如下：

- 如果 $\textit{node}$ 是 $\textit{null}$，那么 $\textit{dfs}(\textit{node})$ 的返回值是 $\textit{null}$。
- 如果 $\textit{node}$ 在 $g$ 中，那么 $\textit{dfs}(\textit{node})$ 的返回值是 $g[\textit{node}]$。
- 否则我们创建一个新的节点 $\textit{cloned}$，并将 $g[\textit{node}]$ 的值设为 $\textit{cloned}$，然后遍历 $\textit{node}$ 的所有邻居节点 $\textit{nxt}$，并将 $\textit{cloned}$ 的邻居节点列表中加入 $\textit{dfs}(\textit{nxt})$。
- 最后返回 $\textit{cloned}$。

在主函数中，我们返回 $\textit{dfs}(\textit{node})$。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是节点的数量。

## Solution Explanation (English)

### Solution 1: Hash Table + DFS

> **Thinking**
>
> Deep-copy a connected undirected graph; values are unique and $n\le 100$. Copying values is not enough: neighbor pointers must refer to the new nodes, and cycles would loop if we recurse blindly.
>
> A map from original node to clone does it. On the first visit we create the clone and recurse on neighbors; a later visit returns the existing clone, which cuts cycles.

We use a hash table $g$ to record the correspondence between each node in the original graph and its copy, and then perform depth-first search.

We define the function $\textit{dfs}(\textit{node})$, which returns the copy of the $\textit{node}$. The process of $\textit{dfs}(\textit{node})$ is as follows:

- If $\textit{node}$ is $\textit{null}$, then the return value of $\textit{dfs}(\textit{node})$ is $\textit{null}$.
- If $\textit{node}$ is in $g$, then the return value of $\textit{dfs}(\textit{node})$ is $g[\textit{node}]$.
- Otherwise, we create a new node $\textit{cloned}$ and set the value of $g[\textit{node}]$ to $\textit{cloned}$. Then, we traverse all the neighbor nodes $\textit{nxt}$ of $\textit{node}$ and add $\textit{dfs}(\textit{nxt})$ to the neighbor list of $\textit{cloned}$.
- Finally, return $\textit{cloned}$.

In the main function, we return $\textit{dfs}(\textit{node})$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the number of nodes.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入无向图起点 node"]) --> A["若空则返回 null 并建哈希表 copies"]
    A --> B["调用 dfs(cur) 检查 cur 是否已在 copies"]
    B -->|"已存在"| C(["直接返回已创建副本防环"])
    B -->|"未访问"| D["新建副本节点并存入 copies 映射"]
    D --> E["遍历原邻居递归 dfs(nb) 加入副本邻居表"]
    E --> Z(["返回深拷贝图节点"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[133 Clone Graph.js](./133%20Clone%20Graph.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/clone-graph/description/
 */

/**
 * // Definition for a _Node.
 * function _Node(val, neighbors) {
 *    this.val = val === undefined ? 0 : val;
 *    this.neighbors = neighbors === undefined ? [] : neighbors;
 * };
 */
/**
 * @param {_Node} node
 * @return {_Node}
 */
var cloneGraph = function (node) {
  if (!node) return null;
  const copies = new Map([[node, new _Node(node.val)]]);
  const stack = [node];
  while (stack.length) {
    const cur = stack.pop();
    for (const neighbor of cur.neighbors) {
      if (!copies.has(neighbor)) {
        copies.set(neighbor, new _Node(neighbor.val));
        stack.push(neighbor);
      }
      copies.get(cur).neighbors.push(copies.get(neighbor));
    }
  }
  return copies.get(node);
};
```

### Go

> 源码：[133 Clone Graph.go](./133%20Clone%20Graph.go)

```go
// @desc see:https://leetcode.com/problems/clone-graph/description/

/**
 * Definition for a Node.
 * type Node struct {
 *     Val int
 *     Neighbors []*Node
 * }
 */

func cloneGraph(node *Node) *Node {
	g := map[*Node]*Node{}
	var dfs func(node *Node) *Node
	dfs = func(node *Node) *Node {
		if node == nil {
			return nil
		}
		if n, ok := g[node]; ok {
			return n
		}
		cloned := &Node{node.Val, []*Node{}}
		g[node] = cloned
		for _, nxt := range node.Neighbors {
			cloned.Neighbors = append(cloned.Neighbors, dfs(nxt))
		}
		return cloned
	}
	return dfs(node)
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #133](https://leetcode.cn/problems/clone-graph/description/) · [LeetCode #133](https://leetcode.com/problems/clone-graph/description/)。
