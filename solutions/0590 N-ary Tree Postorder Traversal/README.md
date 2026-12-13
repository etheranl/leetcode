# [590. N 叉树的后序遍历 (N-ary Tree Postorder Traversal)](https://leetcode.cn/problems/n-ary-tree-postorder-traversal/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`栈`、`树`、`深度优先搜索`
>
> [力扣中文题面](https://leetcode.cn/problems/n-ary-tree-postorder-traversal/description/) · [LeetCode 英文题面](https://leetcode.com/problems/n-ary-tree-postorder-traversal/description/) | 源码：[JavaScript](./590%20N-ary%20Tree%20Postorder%20Traversal.js) · [Go](./590%20N-ary%20Tree%20Postorder%20Traversal.go)

## 题目描述

<p>给定一个 n&nbsp;叉树的根节点<meta charset="UTF-8" />&nbsp;<code>root</code>&nbsp;，返回 <em>其节点值的<strong> 后序遍历</strong></em> 。</p>

<p>n 叉树 在输入中按层序遍历进行序列化表示，每组子节点由空值 <code>null</code> 分隔（请参见示例）。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<p><img src="./images/narytreeexample.png" style="height: 193px; width: 300px;" /></p>

<pre>
<strong>输入：</strong>root = [1,null,3,2,4,null,5,6]
<strong>输出：</strong>[5,6,3,2,4,1]
</pre>

<p><strong class="example">示例 2：</strong></p>

<p><img alt="" src="./images/sample_4_964.png" style="height: 269px; width: 296px;" /></p>

<pre>
<strong>输入：</strong>root = [1,null,2,3,4,5,null,null,6,7,null,8,null,9,10,null,null,11,null,12,null,13,null,null,14]
<strong>输出：</strong>[2,6,14,11,7,3,12,8,4,13,9,10,5,1]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>节点总数在范围 <code>[0, 10<sup>4</sup>]</code> 内</li>
	<li><code>0 &lt;= Node.val &lt;= 10<sup>4</sup></code></li>
	<li>n 叉树的高度小于或等于 <code>1000</code></li>
</ul>

<p>&nbsp;</p>

<p><strong>进阶：</strong>递归法很简单，你可以使用迭代法完成此题吗?</p>

## 解题思路（中文）

### 方法一：递归

> **思考**
>
> N 叉树后序是从左到右的子树、再根。递归先孩子后自己。
>
> 对每个孩子递归，再把根值加入答案。空树返回空列表。

我们可以递归地遍历整棵树。对于每个节点，先对该节点的每个子节点递归地调用函数，然后将节点的值加入答案。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为节点数。

## Solution Explanation (English)

### Solution 1: Recursion

> **Thinking**
>
> N-ary postorder is children left to right, then the root. Recursion visits children first.
>
> Recurse on each child, then append the root. An empty tree yields an empty list.

We can recursively traverse the entire tree. For each node, we first recursively call the function for each of the node's children, then add the node's value to the answer.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the number of nodes.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 N 叉树根节点 root"]) --> A{"当前节点为空?"}
    A -->|"是"| B(["返回空数组"])
    A -->|"否"| C["从左到右遍历 children 每个子节点"]
    C --> D["递归后序遍历该子树"]
    D --> C
    C --> E["回溯将当前节点 val 加入结果列表"]
    E --> Z(["返回后序结果列表"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[590 N-ary Tree Postorder Traversal.js](./590%20N-ary%20Tree%20Postorder%20Traversal.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/n-ary-tree-postorder-traversal/description/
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
 * @return {number[]}
 */
var postorder = function (root) {
  const result = [], stack = root ? [root] : [];
  while (stack.length) {
    const node = stack.pop();
    result.push(node.val);
    for (const child of node.children) stack.push(child);
  }
  return result.reverse();
};
```

### Go

> 源码：[590 N-ary Tree Postorder Traversal.go](./590%20N-ary%20Tree%20Postorder%20Traversal.go)

```go
// @desc see:https://leetcode.com/problems/n-ary-tree-postorder-traversal/description/

/**
 * Definition for a Node.
 * type Node struct {
 *     Val int
 *     Children []*Node
 * }
 */

func postorder(root *Node) (ans []int) {
	var dfs func(*Node)
	dfs = func(root *Node) {
		if root == nil {
			return
		}
		for _, child := range root.Children {
			dfs(child)
		}
		ans = append(ans, root.Val)
	}
	dfs(root)
	return
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #590](https://leetcode.cn/problems/n-ary-tree-postorder-traversal/description/) · [LeetCode #590](https://leetcode.com/problems/n-ary-tree-postorder-traversal/description/)。
