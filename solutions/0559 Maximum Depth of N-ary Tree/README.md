# [559. N 叉树的最大深度 (Maximum Depth of N-ary Tree)](https://leetcode.cn/problems/maximum-depth-of-n-ary-tree/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`广度优先搜索`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-depth-of-n-ary-tree/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-depth-of-n-ary-tree/description/) | 源码：[JavaScript](./559%20Maximum%20Depth%20of%20N-ary%20Tree.js) · [Go](./559%20Maximum%20Depth%20of%20N-ary%20Tree.go)

## 题目描述

<p>给定一个 N 叉树，找到其最大深度。</p>

<p class="MachineTrans-lang-zh-CN">最大深度是指从根节点到最远叶子节点的最长路径上的节点总数。</p>

<p class="MachineTrans-lang-zh-CN">N 叉树输入按层序遍历序列化表示，每组子节点由空值分隔（请参见示例）。</p>

<p class="MachineTrans-lang-zh-CN"> </p>

<p><strong>示例 1：</strong></p>

<p><img src="./images/narytreeexample.png" style="width: 100%; max-width: 300px;" /></p>

<pre>
<strong>输入：</strong>root = [1,null,3,2,4,null,5,6]
<strong>输出：</strong>3
</pre>

<p><strong>示例 2：</strong></p>

<p><img alt="" src="./images/sample_4_964.png" style="width: 296px; height: 241px;" /></p>

<pre>
<strong>输入：</strong>root = [1,null,2,3,4,5,null,null,6,7,null,8,null,9,10,null,null,11,null,12,null,13,null,null,14]
<strong>输出：</strong>5
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li>树的深度不会超过 <code>1000</code> 。</li>
	<li>树的节点数目位于 <code>[0, 10<sup>4</sup>]</code> 之间。</li>
</ul>

## 解题思路（中文）

### 方法一：递归

> **思考**
>
> N 叉树深度是根到最深叶子的边数加一。与二叉树相同，取所有孩子深度的最大值再加一。
>
> 空节点深度为 $0$。遍历 `children` 递归求深度，维护最大值。每个节点访问一次。

我们首先判断 $\textit{root}$ 是否为空，若为空则返回 0。否则我们初始化一个变量 $mx$ 用来记录子节点的最大深度，然后遍历 $\textit{root}$ 的所有子节点，递归调用 $\textit{maxDepth}$ 函数，更新 $mx$ 的值。最后返回 $mx + 1$ 即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为节点的数量。

## Solution Explanation (English)

### Solution 1: Recursion

> **Thinking**
>
> The depth of an $N$-ary tree is one plus the deepest child. The same recurrence as a binary tree applies.
>
> An empty node has depth $0$. Recurse on every child and take a maximum. Each node is visited once.

First, we check if $\textit{root}$ is null. If it is, we return 0. Otherwise, we initialize a variable $mx$ to record the maximum depth of the child nodes, then traverse all the child nodes of $\textit{root}$, recursively call the $\textit{maxDepth}$ function, and update the value of $mx$. Finally, we return $mx + 1$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the number of nodes.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 N 叉树根节点 root"]) --> A{"root 是否为空?"}
    A -->|"是"| Z(["返回深度 0"])
    A -->|"否"| B["初始化本层队列 level = [root], depth = 0"]
    B --> C["层序展开当前层所有节点的 children 到下一层"]
    C --> D["每完成一层 depth 加 1 直到下一层为空"]
    D --> Z2(["返回最大深度 depth"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[559 Maximum Depth of N-ary Tree.js](./559%20Maximum%20Depth%20of%20N-ary%20Tree.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-depth-of-n-ary-tree/description/
 */

/**
 * // Definition for a _Node.
 * function _Node(val,children) {
 *    this.val = val === undefined ? null : val;
 *    this.children = children === undefined ? null : children;
 * };
 */
/**
 * @param {_Node|null} root
 * @return {number}
 */
var maxDepth = function (root) {
  let depth = 0, level = root ? [root] : [];
  while (level.length) {
    depth++;
    const next = [];
    for (const node of level) next.push(...node.children);
    level = next;
  }
  return depth;
};
```

### Go

> 源码：[559 Maximum Depth of N-ary Tree.go](./559%20Maximum%20Depth%20of%20N-ary%20Tree.go)

```go
// @desc see:https://leetcode.com/problems/maximum-depth-of-n-ary-tree/description/

/**
 * Definition for a Node.
 * type Node struct {
 *     Val int
 *     Children []*Node
 * }
 */

func maxDepth(root *Node) int {
	if root == nil {
		return 0
	}
	mx := 0
	for _, child := range root.Children {
		mx = max(mx, maxDepth(child))
	}
	return 1 + mx
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #559](https://leetcode.cn/problems/maximum-depth-of-n-ary-tree/description/) · [LeetCode #559](https://leetcode.com/problems/maximum-depth-of-n-ary-tree/description/)。
