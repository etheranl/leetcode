# [112. 路径总和 (Path Sum)](https://leetcode.cn/problems/path-sum/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`广度优先搜索`、`二叉树`
>
> [力扣中文题面](https://leetcode.cn/problems/path-sum/description/) · [LeetCode 英文题面](https://leetcode.com/problems/path-sum/description/) · [源码文件](./112%20Path%20Sum.js)

## 题目描述

<p>给你二叉树的根节点&nbsp;<code>root</code> 和一个表示目标和的整数&nbsp;<code>targetSum</code> 。判断该树中是否存在 <strong>根节点到叶子节点</strong> 的路径，这条路径上所有节点值相加等于目标和&nbsp;<code>targetSum</code> 。如果存在，返回 <code>true</code> ；否则，返回 <code>false</code> 。</p>

<p><strong>叶子节点</strong> 是指没有子节点的节点。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/pathsum1.jpg" style="width: 500px; height: 356px;" />
<pre>
<strong>输入：</strong>root = [5,4,8,11,null,13,4,7,2,null,null,null,1], targetSum = 22
<strong>输出：</strong>true
<strong>解释：</strong>等于目标和的根节点到叶节点路径如上图所示。
</pre>

<p><strong>示例 2：</strong></p>
<img alt="" src="./images/pathsum2.jpg" />
<pre>
<strong>输入：</strong>root = [1,2,3], targetSum = 5
<strong>输出：</strong>false
<strong>解释：</strong>树中存在两条根节点到叶子节点的路径：
(1 --&gt; 2): 和为 3
(1 --&gt; 3): 和为 4
不存在 sum = 5 的根节点到叶子节点的路径。</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>root = [], targetSum = 0
<strong>输出：</strong>false
<strong>解释：</strong>由于树是空的，所以不存在根节点到叶子节点的路径。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>树中节点的数目在范围 <code>[0, 5000]</code> 内</li>
	<li><code>-1000 &lt;= Node.val &lt;= 1000</code></li>
	<li><code>-1000 &lt;= targetSum &lt;= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一：递归

> **思考**
>
> 需要判断是否存在根到叶子的路径，其节点和等于目标。枚举所有路径再求和， $n \le 5000$ 可行，但路径复制有额外开销。
>
> 沿递归向下累加当前和，只有到达叶子时才判断是否命中。左右两边有一边成功即可，不必保存整条路径。

从根节点开始，递归地对树进行遍历，并在遍历过程中更新节点的值为从根节点到该节点的路径和。当遍历到叶子节点时，判断该路径和是否等于目标值，如果相等则返回 `true`，否则返回 `false`。

时间复杂度 $O(n)$。其中 $n$ 是二叉树的节点数。对每个节点访问一次。

## Solution Explanation (English)

### Solution 1: Recursion

> **Thinking**
>
> We need a root-to-leaf path whose values sum to the target. Enumerating every path works for $n \le 5000$, but copying paths is extra work.
>
> Accumulate the running sum on the way down and test it only at a leaf. Either child succeeding is enough; the full path need not be stored.

Starting from the root node, recursively traverse the tree and update the value of the node to the path sum from the root node to that node. When you traverse to a leaf node, determine whether this path sum is equal to the target value. If it is equal, return `true`, otherwise return `false`.

The time complexity is $O(n)$, where $n$ is the number of nodes in the binary tree. Each node is visited once.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二叉树 root 与 targetSum"]) --> A{"当前节点为空?"}
    A -->|"是"| F(["返回 false"])
    A -->|"否"| B["目标和减去当前节点值 rest = sum - val"]
    B --> C{"到达叶子节点?"}
    C -->|"是"| D(["返回 rest 是否等于 0"])
    C -->|"否"| E["递归左右子树返回二者逻辑或"]
```

## 代码实现 / Implementation

> 源码：[112 Path Sum.js](./112%20Path%20Sum.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/path-sum/description/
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
 * @param {number} targetSum
 * @return {boolean}
 */
var hasPathSum = function (root, targetSum) {
  if (!root) return false;
  if (!root.left && !root.right) return root.val === targetSum;
  return hasPathSum(root.left, targetSum - root.val) || hasPathSum(root.right, targetSum - root.val);
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #112](https://leetcode.cn/problems/path-sum/description/) · [LeetCode #112](https://leetcode.com/problems/path-sum/description/)。
