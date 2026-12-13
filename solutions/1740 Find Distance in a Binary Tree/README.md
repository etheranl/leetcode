# [1740. 找到二叉树中的距离 (Find Distance in a Binary Tree) 🔒](https://leetcode.cn/problems/find-distance-in-a-binary-tree/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`广度优先搜索`、`哈希表`、`二叉树`、`最近公共祖先`
>
> [力扣中文题面](https://leetcode.cn/problems/find-distance-in-a-binary-tree/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-distance-in-a-binary-tree/description/) · [源码文件](./1740%20Find%20Distance%20in%20a%20Binary%20Tree.js)

## 题目描述

<p>给定一棵二叉树的根节点 <code>root</code> 以及两个整数 <code>p</code> 和 <code>q</code> ，返回该二叉树中值为 <code>p</code> 的结点与值为 <code>q</code> 的结点间的 <strong>距离 </strong>。</p>

<p>两个结点间的<strong> 距离 </strong>就是从一个结点到另一个结点的路径上边的数目。</p>

<p> </p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/binarytree.png" />
<pre>
<strong>输入：</strong>root = [3,5,1,6,2,0,8,null,null,7,4], p = 5, q = 0
<strong>输出：</strong>3
<strong>解释：</strong>在 5 和 0 之间有 3 条边：5-3-1-0</pre>

<p><strong>示例 2：</strong></p>
<img alt="" src="./images/binarytree.png" />
<pre>
<strong>输入：</strong>root = [3,5,1,6,2,0,8,null,null,7,4], p = 5, q = 7
<strong>输出：</strong>2
<strong>解释：</strong>在 5 和 7 之间有 2 条边：5-2-7</pre>

<p><strong>示例 3：</strong></p>
<img alt="" src="./images/binarytree.png" />
<pre>
<strong>输入：</strong>root = [3,5,1,6,2,0,8,null,null,7,4], p = 5, q = 5
<strong>输出：</strong>0
<strong>解释：</strong>一个结点与它本身之间的距离为 0</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li>树中结点个数的范围在 <code>[1, 10<sup>4</sup>]</code>.</li>
	<li><code>0 <= Node.val <= 10<sup>9</sup></code></li>
	<li>树中所有结点的值都是唯一的.</li>
	<li><code>p</code> 和<code>q</code> 是树中结点的值.</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 树上两点距离等于各自到最近公共祖先的深度之和。结点值唯一，可先找 LCA 再量深度。
>
> $\textit{lca}$ 递归：命中 $p$ 或 $q$ 或空则返回；左右都非空则为分叉点。再从该点 DFS 到 $p$、 $q$ 的深度并相加。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> The distance between two nodes is the sum of their depths from the LCA. Values are unique, so find the LCA then measure depths.
>
> $\textit{lca}$ returns on $p$, $q$, or null; both children nonempty marks the fork. DFS from that node to $p$ and to $q$ and add the depths.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二叉树 root 与节点值 p, q"]) --> A["递归查找 p 与 q 的最近公共祖先 LCA"]
    A --> B["定义 dfs(node, target) 计算从根到目标的边数"]
    B --> C["从 LCA 出发分别计算到 p 和 q 的深度"]
    C --> D["将两段深度相加得到树上路径长度"]
    D --> Z(["返回节点间距离"])
```

## 代码实现 / Implementation

> 源码：[1740 Find Distance in a Binary Tree.js](./1740%20Find%20Distance%20in%20a%20Binary%20Tree.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-distance-in-a-binary-tree/description/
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
 * @param {number} p
 * @param {number} q
 * @return {number}
 */
var findDistance = function(root, p, q) {
  if (p === q) return 0;

  const lca = findLCA(root);
  const depthP = findDepth(lca, p, 0);
  const depthQ = findDepth(lca, q, 0);

  return depthP + depthQ;

  function findLCA(node) {
    if (!node || node.val === p || node.val === q) return node;

    const leftResult = findLCA(node.left);
    const rightResult = findLCA(node.right);

    if (leftResult && rightResult) return node;
    return leftResult || rightResult;
  }

  function findDepth(node, target, depth) {
    if (!node) return -1;
    if (node.val === target) return depth;

    const leftDepth = findDepth(node.left, target, depth + 1);
    if (leftDepth !== -1) return leftDepth;

    return findDepth(node.right, target, depth + 1);
  }
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- 题目来源：[力扣中文 #1740](https://leetcode.cn/problems/find-distance-in-a-binary-tree/description/) · [LeetCode #1740](https://leetcode.com/problems/find-distance-in-a-binary-tree/description/)。
