# [257. 二叉树的所有路径 (Binary Tree Paths)](https://leetcode.cn/problems/binary-tree-paths/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`字符串`、`回溯`、`二叉树`
>
> [力扣中文题面](https://leetcode.cn/problems/binary-tree-paths/description/) · [LeetCode 英文题面](https://leetcode.com/problems/binary-tree-paths/description/) · [源码文件](./257%20Binary%20Tree%20Paths.js)

## 题目描述

<p>给你一个二叉树的根节点 <code>root</code>。</p>

<p>按 <strong>任意顺序</strong> ，返回所有 <strong>从根节点到叶子节点</strong> 的路径。</p>

<p><strong>叶子节点</strong> 是指没有子节点的节点。</p>
&nbsp;

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/paths-tree.jpg" style="width: 207px; height: 293px;" />
<pre>
<strong>输入：</strong>root = [1,2,3,null,5]
<strong>输出：</strong>["1-&gt;2-&gt;5","1-&gt;3"]
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>root = [1]
<strong>输出：</strong>["1"]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>树中节点的数目在范围 <code>[1, 100]</code> 内</li>
	<li><code>-100 &lt;= Node.val &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：DFS

> **思考**
>
> 根到叶的路径需在遍历时记下沿途结点。DFS 下行时把当前值加入路径，到达叶子则拼接进答案，返回时弹出以回溯。

我们可以使用深度优先搜索的方法遍历整棵二叉树，每一次我们将当前的节点添加到路径中。如果当前的节点是叶子节点，则我们将整个路径加入到答案中。否则我们继续递归遍历节点的孩子节点。最后当我们递归结束返回到当前节点时，我们需要将当前节点从路径中删除。

时间复杂度 $O(n^2)$，空间复杂度 $O(n)$。其中 $n$ 是二叉树的节点数。

## Solution Explanation (English)

### Solution 1: DFS

> **Thinking**
>
> Root-to-leaf paths are recorded while we walk. DFS appends the current value, joins the path at a leaf, and pops on the way back.

We can use depth-first search to traverse the entire binary tree. Each time, we add the current node to the path. If the current node is a leaf node, we add the entire path to the answer. Otherwise, we continue to recursively traverse the child nodes of the node. Finally, when the recursion ends and returns to the current node, we need to remove the current node from the path.

The time complexity is $O(n^2)$, and the space complexity is $O(n)$, where $n$ is the number of nodes in the binary tree.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二叉树根 root"]) --> A["初始化路径列表 path 与结果列表 res"]
    A --> B["DFS 访问当前节点: 将 node.val 压入 path"]
    B --> C{"node 为叶子节点?"}
    C -->|"是"| D["用 '→' 拼接 path 存入 res"]
    C -->|"否"| E["分别递归非空左子树与右子树"]
    D --> F["从 path 弹出当前节点完成回溯"]
    E --> F
    F --> Z(["遍历结束返回 res"])
```

## 代码实现 / Implementation

> 源码：[257 Binary Tree Paths.js](./257%20Binary%20Tree%20Paths.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/binary-tree-paths/description/
 */

/**
 * Definition for a binary tree node.
 * function TreeNode(val, left, right) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.left = (left===undefined ? null : left)
 *     this.right = (right===undefined ? null : right)
 * }
 */
/**
 * @param {TreeNode} root
 * @return {string[]}
 */
var binaryTreePaths = function (root) {
  const result = [];
  const dfs = (node, path) => {
    path += node.val;
    if (!node.left && !node.right) {
      result.push(path);
      return;
    }
    if (node.left) dfs(node.left, path + '->');
    if (node.right) dfs(node.right, path + '->');
  };
  dfs(root, '');
  return result;
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #257](https://leetcode.cn/problems/binary-tree-paths/description/) · [LeetCode #257](https://leetcode.com/problems/binary-tree-paths/description/)。
