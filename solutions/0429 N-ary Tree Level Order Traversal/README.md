# [429. N 叉树的层序遍历 (N-ary Tree Level Order Traversal)](https://leetcode.cn/problems/n-ary-tree-level-order-traversal/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`广度优先搜索`
>
> [力扣中文题面](https://leetcode.cn/problems/n-ary-tree-level-order-traversal/description/) · [LeetCode 英文题面](https://leetcode.com/problems/n-ary-tree-level-order-traversal/description/) | 源码：[JavaScript](./429%20N-ary%20Tree%20Level%20Order%20Traversal.js) · [Go](./429%20N-ary%20Tree%20Level%20Order%20Traversal.go)

## 题目描述

<p>给定一个 N 叉树，返回其节点值的<em>层序遍历</em>。（即从左到右，逐层遍历）。</p>

<p>树的序列化输入是用层序遍历，每组子节点都由 null 值分隔（参见示例）。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<p><img src="./images/narytreeexample.png" style="width: 100%; max-width: 300px;" /></p>

<pre>
<strong>输入：</strong>root = [1,null,3,2,4,null,5,6]
<strong>输出：</strong>[[1],[3,2,4],[5,6]]
</pre>

<p><strong class="example">示例 2：</strong></p>

<p><img alt="" src="./images/sample_4_964.png" style="width: 296px; height: 241px;" /></p>

<pre>
<strong>输入：</strong>root = [1,null,2,3,4,5,null,null,6,7,null,8,null,9,10,null,null,11,null,12,null,13,null,null,14]
<strong>输出：</strong>[[1],[2,3,4,5],[6,7,8,9,10],[11,12,13],[14]]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>树的高度不会超过&nbsp;<code>1000</code></li>
	<li>树的节点总数在 <code>[0,&nbsp;10<sup>4</sup>]</code> 之间</li>
</ul>

## 解题思路（中文）

### 方法一：BFS

> **思考**
>
> 层序结果按层分组。深度优先若不分层，会把不同层的值混在一起。
>
> 队列记录当前层：每次先记下队长，弹出这些节点写入本层列表，并把它们的孩子入队。空根返回空列表。
>
> 用队长界定一层，保证同一层从左到右，且孩子在下一轮才被处理。

我们首先判断根节点是否为空，若为空则直接返回空列表。

否则，我们创建一个队列 $q$，初始时将根节点加入队列。

当队列不为空时，我们循环以下操作：

1. 创建一个空列表 $t$，用于存放当前层的节点值。
2. 对于队列中的每个节点，将其值加入 $t$ 中，并将其子节点加入队列。
3. 将 $t$ 加入结果列表 $\textit{ans}$。

最后返回结果列表 $\textit{ans}$。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为 N 叉树的节点数。

## Solution Explanation (English)

### Solution 1: BFS

> **Thinking**
>
> Level order groups values by depth. A depth-first walk without a layer index would mix levels.
>
> A queue holds the current layer: snapshot its length, pop that many nodes into a row, and enqueue their children. An empty root yields an empty list.
>
> The snapshot of the queue length isolates one layer and keeps left-to-right order.

First, we check if the root node is null. If it is, we return an empty list directly.

Otherwise, we create a queue $q$ and initially add the root node to the queue.

When the queue is not empty, we loop through the following operations:

1. Create an empty list $t$ to store the values of the current level nodes.
2. For each node in the queue, add its value to $t$ and add its child nodes to the queue.
3. Add $t$ to the result list $\textit{ans}$.

Finally, return the result list $\textit{ans}$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the number of nodes in the N-ary tree.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 N 叉树根节点 root"]) --> A{"root 是否为空?"}
    A -->|"是"| Z(["返回空列表 []"])
    A -->|"否"| B["初始化层列表 level = [root]"]
    B --> C{"level 是否非空?"}
    C -->|"否"| D(["返回结果列表 result"])
    C -->|"是"| E["收集 level 中节点值加入 result"]
    E --> F["将本层所有节点的 children 收集为 next"]
    F --> G["令 level = next 继续下一层"]
    G --> C
```

## 代码实现 / Implementation

### JavaScript

> 源码：[429 N-ary Tree Level Order Traversal.js](./429%20N-ary%20Tree%20Level%20Order%20Traversal.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/n-ary-tree-level-order-traversal/description/
 */

/**
 * // Definition for a _Node.
 * function _Node(val,children) {
 *    this.val = val;
 *    this.children = children;
 * };
 */
/**
 * @param {_Node|null} root
 * @return {number[][]}
 */
var levelOrder = function (root) {
  const result = [];
  let level = root ? [root] : [];
  while (level.length) {
    const next = [];
    result.push(level.map((node) => node.val));
    for (const node of level) next.push(...node.children);
    level = next;
  }
  return result;
};
```

### Go

> 源码：[429 N-ary Tree Level Order Traversal.go](./429%20N-ary%20Tree%20Level%20Order%20Traversal.go)

```go
// @desc see:https://leetcode.com/problems/n-ary-tree-level-order-traversal/description/

/**
 * Definition for a Node.
 * type Node struct {
 *     Val int
 *     Children []*Node
 * }
 */

func levelOrder(root *Node) (ans [][]int) {
	if root == nil {
		return
	}
	q := []*Node{root}
	for len(q) > 0 {
		var t []int
		for n := len(q); n > 0; n-- {
			root = q[0]
			q = q[1:]
			t = append(t, root.Val)
			for _, child := range root.Children {
				q = append(q, child)
			}
		}
		ans = append(ans, t)
	}
	return
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #429](https://leetcode.cn/problems/n-ary-tree-level-order-traversal/description/) · [LeetCode #429](https://leetcode.com/problems/n-ary-tree-level-order-traversal/description/)。
