# [637. 二叉树的层平均值 (Average of Levels in Binary Tree)](https://leetcode.cn/problems/average-of-levels-in-binary-tree/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`广度优先搜索`、`二叉树`
>
> [力扣中文题面](https://leetcode.cn/problems/average-of-levels-in-binary-tree/description/) · [LeetCode 英文题面](https://leetcode.com/problems/average-of-levels-in-binary-tree/description/) · [源码文件](./637%20Average%20of%20Levels%20in%20Binary%20Tree.js)

## 题目描述

<p>给定一个非空二叉树的根节点<meta charset="UTF-8" />&nbsp;<code>root</code>&nbsp;, 以数组的形式返回每一层节点的平均值。与实际答案相差&nbsp;<code>10<sup>-5</sup></code> 以内的答案可以被接受。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/avg1-tree.jpg" /></p>

<pre>
<strong>输入：</strong>root = [3,9,20,null,null,15,7]
<strong>输出：</strong>[3.00000,14.50000,11.00000]
<strong>解释：</strong>第 0 层的平均值为 3,第 1 层的平均值为 14.5,第 2 层的平均值为 11 。
因此返回 [3, 14.5, 11] 。
</pre>

<p><strong>示例 2:</strong></p>

<p><img alt="" src="./images/avg2-tree.jpg" /></p>

<pre>
<strong>输入：</strong>root = [3,9,20,15,7]
<strong>输出：</strong>[3.00000,14.50000,11.00000]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<p><meta charset="UTF-8" /></p>

<ul>
	<li>树中节点数量在&nbsp;<code>[1, 10<sup>4</sup>]</code> 范围内</li>
	<li><code>-2<sup>31</sup>&nbsp;&lt;= Node.val &lt;= 2<sup>31</sup>&nbsp;- 1</code></li>
</ul>

## 解题思路（中文）

### 方法一：BFS

> **思考**
>
> 按层求平均值，自然按层遍历。节点数可达 $10^4$，一次 BFS 即可。
>
> 队列每次取出整层，累加后除以层大小，并把孩子入队。

我们可以使用广度优先搜索的方法，遍历每一层的节点，计算每一层的平均值。

具体地，我们定义一个队列 $q$，初始时将根节点加入队列。每次将队列中的所有节点取出，计算这些节点的平均值，加入答案数组中，并将这些节点的子节点加入队列。重复这一过程，直到队列为空。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是二叉树的节点个数。

## Solution Explanation (English)

### Solution 1: BFS

> **Thinking**
>
> Level averages match a level-order walk. One BFS is enough for $n\le 10^4$.
>
> Drain the current queue, divide the sum by its size, and enqueue children.

We can use the Breadth-First Search (BFS) method to traverse the nodes of each level and calculate the average value of each level.

Specifically, we define a queue $q$, initially adding the root node to the queue. Each time, we take out all the nodes in the queue, calculate their average value, add it to the answer array, and then add their child nodes to the queue. Repeat this process until the queue is empty.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the number of nodes in the binary tree.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二叉树根节点 root"]) --> A["根节点入队 q，初始化结果数组 ans"]
    A --> B{"队列 q 非空?"}
    B -->|"否"| Z(["返回层平均值数组 ans"])
    B -->|"是"| C["记录当前层大小 sz 与累加和 sum = 0"]
    C --> D["出队 sz 个节点累加值并将非空子节点入队"]
    D --> E["将 sum / sz 加入 ans"]
    E --> B
```

## 代码实现 / Implementation

> 源码：[637 Average of Levels in Binary Tree.js](./637%20Average%20of%20Levels%20in%20Binary%20Tree.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/average-of-levels-in-binary-tree/description/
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
 * @return {number[]}
 */
var averageOfLevels = function (root) {
    const q = [root];
    const ans = [];
    while (q.length) {
        const n = q.length;
        const nq = [];
        let s = 0;
        for (const { val, left, right } of q) {
            s += val;
            left && nq.push(left);
            right && nq.push(right);
        }
        ans.push(s / n);
        q.splice(0, q.length, ...nq);
    }
    return ans;
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #637](https://leetcode.cn/problems/average-of-levels-in-binary-tree/description/) · [LeetCode #637](https://leetcode.com/problems/average-of-levels-in-binary-tree/description/)。
