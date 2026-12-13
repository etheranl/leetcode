# [654. 最大二叉树 (Maximum Binary Tree)](https://leetcode.cn/problems/maximum-binary-tree/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`栈`、`树`、`数组`、`分治`、`二叉树`、`单调栈`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-binary-tree/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-binary-tree/description/) · [源码文件](./654%20Maximum%20Binary%20Tree.js)

## 题目描述

<p>给定一个不重复的整数数组&nbsp;<code>nums</code> 。&nbsp;<strong>最大二叉树</strong>&nbsp;可以用下面的算法从&nbsp;<code>nums</code> 递归地构建:</p>

<ol>
	<li>创建一个根节点，其值为&nbsp;<code>nums</code> 中的最大值。</li>
	<li>递归地在最大值&nbsp;<strong>左边</strong>&nbsp;的&nbsp;<strong>子数组前缀上</strong>&nbsp;构建左子树。</li>
	<li>递归地在最大值 <strong>右边</strong> 的&nbsp;<strong>子数组后缀上</strong>&nbsp;构建右子树。</li>
</ol>

<p>返回&nbsp;<em><code>nums</code> 构建的 </em><strong><em>最大二叉树</em> </strong>。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/tree1.jpg" />
<pre>
<strong>输入：</strong>nums = [3,2,1,6,0,5]
<strong>输出：</strong>[6,3,5,null,2,0,null,null,1]
<strong>解释：</strong>递归调用如下所示：
- [3,2,1,6,0,5] 中的最大值是 6 ，左边部分是 [3,2,1] ，右边部分是 [0,5] 。
    - [3,2,1] 中的最大值是 3 ，左边部分是 [] ，右边部分是 [2,1] 。
        - 空数组，无子节点。
        - [2,1] 中的最大值是 2 ，左边部分是 [] ，右边部分是 [1] 。
            - 空数组，无子节点。
            - 只有一个元素，所以子节点是一个值为 1 的节点。
    - [0,5] 中的最大值是 5 ，左边部分是 [0] ，右边部分是 [] 。
        - 只有一个元素，所以子节点是一个值为 0 的节点。
        - 空数组，无子节点。
</pre>

<p><strong>示例 2：</strong></p>
<img alt="" src="./images/tree2.jpg" />
<pre>
<strong>输入：</strong>nums = [3,2,1]
<strong>输出：</strong>[3,null,2,null,1]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 1000</code></li>
	<li><code>0 &lt;= nums[i] &lt;= 1000</code></li>
	<li><code>nums</code> 中的所有整数 <strong>互不相同</strong></li>
</ul>

## 解题思路（中文）

### 方法一：递归

> **思考**
>
> 根是区间最大值，左右递归同一规则。每次线性找最大值，最坏 $O(n^2)$，但 $n\le 10^3$ 可通过。
>
> 对当前数组取 `max` 与下标，切开左右再递归即可对应定义。

先找到数组 $\textit{nums}$ 的最大元素所在的位置 $i$，将 $\textit{nums}[i]$ 作为根节点，然后递归左右两侧的子数组，构建左右子树。

时间复杂度 $O(n^2)$，空间复杂度 $O(n)$。其中 $n$ 是数组的长度。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> The root is the interval maximum; children follow the same rule. A linear scan for the max is $O(n^2)$ worst-case, acceptable for $n\le 10^3$.
>
> Take `max` and its index, then recurse on the two sides.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入无重复整数数组 nums"]) --> A["调用递归 build(l, r)"]
    A --> B{"区间 l 大于 r?"}
    B -->|"是"| C(["返回 null 空节点"])
    B -->|"否"| D["线性扫描 [l, r] 找到最大值及下标 idx"]
    D --> E["以 nums[idx] 构造当前根节点"]
    E --> F["递归构建左子树 [l, idx-1] 与右子树 [idx+1, r]"]
    F --> Z(["返回当前根节点"])
```

## 代码实现 / Implementation

> 源码：[654 Maximum Binary Tree.js](./654%20Maximum%20Binary%20Tree.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-binary-tree/description/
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
 * @param {number[]} nums
 * @return {TreeNode}
 */
function constructMaximumBinaryTree(nums) {
    const n = nums.length;
    if (n === 0) {
        return null;
    }
    const [val, i] = nums.reduce((r, v, i)=>r[0] < v ? [
            v,
            i
        ] : r, [
        -1,
        0
    ]);
    return new TreeNode(val, constructMaximumBinaryTree(nums.slice(0, i)), constructMaximumBinaryTree(nums.slice(i + 1)));
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #654](https://leetcode.cn/problems/maximum-binary-tree/description/) · [LeetCode #654](https://leetcode.com/problems/maximum-binary-tree/description/)。
