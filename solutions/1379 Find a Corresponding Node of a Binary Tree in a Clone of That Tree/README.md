# [1379. 找出克隆二叉树中的相同节点 (Find a Corresponding Node of a Binary Tree in a Clone of That Tree)](https://leetcode.cn/problems/find-a-corresponding-node-of-a-binary-tree-in-a-clone-of-that-tree/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`广度优先搜索`、`二叉树`
>
> [力扣中文题面](https://leetcode.cn/problems/find-a-corresponding-node-of-a-binary-tree-in-a-clone-of-that-tree/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-a-corresponding-node-of-a-binary-tree-in-a-clone-of-that-tree/description/) | 源码：[JavaScript](./1379%20Find%20a%20Corresponding%20Node%20of%20a%20Binary%20Tree%20in%20a%20Clone%20of%20That%20Tree.js)

## 题目描述

<p>给你两棵二叉树，原始树 <code>original</code> 和克隆树 <code>cloned</code>，以及一个位于原始树 <code>original</code>&nbsp;中的目标节点&nbsp;<code>target</code>。</p>

<p>其中，克隆树 <code>cloned</code>&nbsp;是原始树 <code>original</code>&nbsp;的一个<strong> 副本 </strong>。</p>

<p>请找出在树&nbsp;<code>cloned</code>&nbsp;中，与&nbsp;<code>target</code>&nbsp;<strong>相同&nbsp;</strong>的节点，并返回对该节点的引用（在 C/C++ 等有指针的语言中返回 节点指针，其他语言返回节点本身）。</p>

<p>&nbsp;</p>

<p><strong>注意：</strong>你 <strong>不能</strong> 对两棵二叉树，以及 <code>target</code>&nbsp;节点进行更改。<strong>只能</strong> 返回对克隆树&nbsp;<code>cloned</code>&nbsp;中已有的节点的引用。</p>

<ul>
</ul>

<p>&nbsp;</p>

<ul>
</ul>

<p><strong>示例 1:</strong></p>

<p><img alt="" src="./images/e1.png" /></p>

<pre>
<strong>输入:</strong> tree = [7,4,3,null,null,6,19], target = 3
<strong>输出:</strong> 3
<strong>解释:</strong> 上图画出了树 original 和 cloned。target 节点在树 original 中，用绿色标记。答案是树 cloned 中的黄颜色的节点（其他示例类似）。</pre>

<p><strong>示例 2:</strong></p>

<p><img alt="" src="./images/e2.png" /></p>

<pre>
<strong>输入:</strong> tree = [7], target =  7
<strong>输出:</strong> 7
</pre>

<p><strong>示例 3:</strong></p>

<p><img alt="" src="./images/e3.png" /></p>

<pre>
<strong>输入:</strong> tree = [8,null,6,null,5,null,4,null,3,null,2,null,1], target = 4
<strong>输出:</strong> 4
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>树中节点的数量范围为<meta charset="UTF-8" />&nbsp;<code>[1, 10<sup>4</sup>]</code>&nbsp;。</li>
	<li>同一棵树中，没有值相同的节点。</li>
	<li><code>target</code>&nbsp;节点是树&nbsp;<code>original</code>&nbsp;中的一个节点，并且不会是&nbsp;<code>null</code>&nbsp;。</li>
</ul>

<p>&nbsp;</p>

<p><strong>进阶：</strong>如果树中允许出现值相同的节点，将如何解答？</p>

## 解题思路（中文）

### 方法一：DFS

> **思考**
>
> 在结构相同的克隆树上找到与 $\textit{target}$ 对应的节点。节点值可以用来对照，但进阶允许重复值，故不能只比数值。两棵树同步 DFS，在原树走到 $\textit{target}$ 时返回克隆树上的同位节点。

我们设计一个函数 $\textit{dfs}(\textit{root1}, \textit{root2})$，它会在树 $\textit{root1}$ 和 $\textit{root2}$ 中同时进行 DFS 遍历，当遍历到某个节点时，如果这个节点恰好为 $\textit{target}$，那么我们就返回 $\textit{root2}$ 中对应的节点。否则，我们递归地在 $\textit{root1}$ 和 $\textit{root2}$ 的左右子树中寻找 $\textit{target}$，并返回找到的结果中不为空的那一个。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是树中节点的数量。

## Solution Explanation (English)

### Solution 1: DFS

> **Thinking**
>
> Find the node in a clone that corresponds to $\textit{target}$. Values identify a node only when they are unique; the follow-up allows duplicates. A paired DFS walks both trees and, upon hitting $\textit{target}$ in the original, returns the clone's current node.

We design a function $\textit{dfs}(\textit{root1}, \textit{root2})$, which performs DFS traversal simultaneously in trees $\textit{root1}$ and $\textit{root2}$. When traversing to a node, if this node happens to be $\textit{target}$, then we return the corresponding node in $\textit{root2}$. Otherwise, we recursively search for $\textit{target}$ in the left and right subtrees of $\textit{root1}$ and $\textit{root2}$, and return the result that is not empty.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the number of nodes in the tree.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入原树 original、克隆树 cloned 与目标 target"]) --> A["同步 DFS 遍历 (r1, r2)"]
    A --> B{"r1 为空?"}
    B -->|"是"| C(["返回 null"])
    B -->|"否"| D{"r1 节点引用等于 target?"}
    D -->|"是"| E(["返回克隆树对应节点 r2"])
    D -->|"否"| F["递归同步搜索左子树与右子树"]
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1379 Find a Corresponding Node of a Binary Tree in a Clone of That Tree.js](./1379%20Find%20a%20Corresponding%20Node%20of%20a%20Binary%20Tree%20in%20a%20Clone%20of%20That%20Tree.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-a-corresponding-node-of-a-binary-tree-in-a-clone-of-that-tree/description/
 */

/**
 * Definition for a binary tree node.
 * function TreeNode(val) {
 *     this.val = val;
 *     this.left = this.right = null;
 * }
 */
/**
 * @param {TreeNode} original
 * @param {TreeNode} cloned
 * @param {TreeNode} target
 * @return {TreeNode}
 */
function getTargetCopy(original, cloned, target) {
    const dfs = (root1, root2)=>{
        if (!root1) {
            return null;
        }
        if (root1 === target) {
            return root2;
        }
        return dfs(root1.left, root2.left) || dfs(root1.right, root2.right);
    };
    return dfs(original, cloned);
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1379](https://leetcode.cn/problems/find-a-corresponding-node-of-a-binary-tree-in-a-clone-of-that-tree/description/) · [LeetCode #1379](https://leetcode.com/problems/find-a-corresponding-node-of-a-binary-tree-in-a-clone-of-that-tree/description/)。
