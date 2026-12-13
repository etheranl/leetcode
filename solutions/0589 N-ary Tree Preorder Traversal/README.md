# [589. N 叉树的前序遍历 (N-ary Tree Preorder Traversal)](https://leetcode.cn/problems/n-ary-tree-preorder-traversal/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`栈`、`树`、`深度优先搜索`
>
> [力扣中文题面](https://leetcode.cn/problems/n-ary-tree-preorder-traversal/description/) · [LeetCode 英文题面](https://leetcode.com/problems/n-ary-tree-preorder-traversal/description/) | 源码：[JavaScript](./589%20N-ary%20Tree%20Preorder%20Traversal.js) · [Go](./589%20N-ary%20Tree%20Preorder%20Traversal.go)

## 题目描述

<p>给定一个 n&nbsp;叉树的根节点 <meta charset="UTF-8" />&nbsp;<code>root</code>&nbsp;，返回 <em>其节点值的<strong> 前序遍历</strong></em> 。</p>

<p>n 叉树 在输入中按层序遍历进行序列化表示，每组子节点由空值 <code>null</code> 分隔（请参见示例）。</p>

<p><br />
<strong>示例 1：</strong></p>

<p><img src="./images/narytreeexample.png" style="height: 193px; width: 300px;" /></p>

<pre>
<strong>输入：</strong>root = [1,null,3,2,4,null,5,6]
<strong>输出：</strong>[1,3,5,6,2,4]
</pre>

<p><strong>示例 2：</strong></p>

<p><img alt="" src="./images/sample_4_964.png" style="height: 272px; width: 300px;" /></p>

<pre>
<strong>输入：</strong>root = [1,null,2,3,4,5,null,null,6,7,null,8,null,9,10,null,null,11,null,12,null,13,null,null,14]
<strong>输出：</strong>[1,2,3,6,7,11,14,4,8,12,5,9,13,10]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>节点总数在范围<meta charset="UTF-8" />&nbsp;<code>[0, 10<sup>4</sup>]</code>内</li>
	<li><code>0 &lt;= Node.val &lt;= 10<sup>4</sup></code></li>
	<li>n 叉树的高度小于或等于 <code>1000</code></li>
</ul>

<p>&nbsp;</p>

<p><strong>进阶：</strong>递归法很简单，你可以使用迭代法完成此题吗?</p>

## 解题思路（中文）

### 方法一：递归

> **思考**
>
> N 叉树前序是根、再从左到右的子树。递归按定义写即可。
>
> 先把根值放入答案，再依次递归每个孩子。空树返回空列表。每个节点访问一次。

我们可以递归地遍历整棵树。对于每个节点，先将节点的值加入答案，然后对该节点的每个子节点递归地调用函数。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为节点数。

## Solution Explanation (English)

### Solution 1: Recursion

> **Thinking**
>
> N-ary preorder is the root, then children from left to right. Recursion matches the definition.
>
> Append the root, then recurse on each child. An empty tree yields an empty list. Each node is visited once.

We can recursively traverse the entire tree. For each node, we first add the node's value to the answer, then recursively call the function for each of the node's children.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the number of nodes.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 N 叉树根节点 root"]) --> A{"当前节点为空?"}
    A -->|"是"| B(["返回空数组"])
    A -->|"否"| C["将当前节点 val 加入结果列表"]
    C --> D["从左到右遍历 children 每个子节点"]
    D --> E["递归前序遍历该子树"]
    E --> D
    D --> Z(["返回前序结果列表"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[589 N-ary Tree Preorder Traversal.js](./589%20N-ary%20Tree%20Preorder%20Traversal.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/n-ary-tree-preorder-traversal/description/
 */

/**
 * // Definition for a _Node.
 * function _Node(val, children) {
 *    this.val = val;
 *    this.children = children;
 * };
 */
/**
 * @param {_Node|null} root
 * @return {number[]}
 */
var preorder = function (root) {
  const result = [], stack = root ? [root] : [];
  while (stack.length) {
    const node = stack.pop();
    result.push(node.val);
    for (let i = node.children.length - 1; i >= 0; i--) stack.push(node.children[i]);
  }
  return result;
};
```

### Go

> 源码：[589 N-ary Tree Preorder Traversal.go](./589%20N-ary%20Tree%20Preorder%20Traversal.go)

```go
// @desc see:https://leetcode.com/problems/n-ary-tree-preorder-traversal/description/

/**
 * Definition for a Node.
 * type Node struct {
 *     Val int
 *     Children []*Node
 * }
 */

func preorder(root *Node) (ans []int) {
	var dfs func(*Node)
	dfs = func(root *Node) {
		if root == nil {
			return
		}
		ans = append(ans, root.Val)
		for _, child := range root.Children {
			dfs(child)
		}
	}
	dfs(root)
	return
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #589](https://leetcode.cn/problems/n-ary-tree-preorder-traversal/description/) · [LeetCode #589](https://leetcode.com/problems/n-ary-tree-preorder-traversal/description/)。
