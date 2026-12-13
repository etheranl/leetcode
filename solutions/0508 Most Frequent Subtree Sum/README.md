# [508. 出现次数最多的子树元素和 (Most Frequent Subtree Sum)](https://leetcode.cn/problems/most-frequent-subtree-sum/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`哈希表`、`二叉树`、`树形 DP`
>
> [力扣中文题面](https://leetcode.cn/problems/most-frequent-subtree-sum/description/) · [LeetCode 英文题面](https://leetcode.com/problems/most-frequent-subtree-sum/description/) · [源码文件](./508%20Most%20Frequent%20Subtree%20Sum.js)

## 题目描述

<p>给你一个二叉树的根结点&nbsp;<code>root</code>&nbsp;，请返回出现次数最多的子树元素和。如果有多个元素出现的次数相同，返回所有出现次数最多的子树元素和（不限顺序）。</p>

<p>一个结点的&nbsp;<strong>「子树元素和」</strong>&nbsp;定义为以该结点为根的二叉树上所有结点的元素之和（包括结点本身）。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img src="./images/freq1-tree.jpg" /></p>

<pre>
<strong>输入:</strong> root = [5,2,-3]
<strong>输出:</strong> [2,-3,4]
</pre>

<p><strong>示例&nbsp;2：</strong></p>

<p><img src="./images/freq2-tree.jpg" /></p>

<pre>
<strong>输入:</strong> root = [5,2,-5]
<b>输出:</b> [2]
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li>节点数在&nbsp;<code>[1, 10<sup>4</sup>]</code>&nbsp;范围内</li>
	<li><code>-10<sup>5</sup>&nbsp;&lt;= Node.val &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：哈希表 + DFS

> **思考**
>
> 子树和 = 左子树和 + 右子树和 + 根值，必须先得到两棵子树的和。若对每个节点再扫一遍子树，会重复累加。
>
> 后序 DFS 在回溯时算出当前子树和，并用哈希表统计每个和出现的次数。全部节点处理完后，取出现次数最大的那些和。一次遍历同时完成求和与计数。

我们可以使用一个哈希表 $\textit{cnt}$ 记录每个子树元素和出现的次数，然后使用深度优先搜索遍历整棵树，统计每个子树的元素和，并更新 $\textit{cnt}$。

最后，我们遍历 $\textit{cnt}$，找到所有出现次数最多的子树元素和。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为二叉树的节点个数。

## Solution Explanation (English)

### Solution 1: Hash Table + DFS

> **Thinking**
>
> A subtree sum is left + right + root, so both children must be known first. Rescanning each subtree repeats work.
>
> A post-order DFS returns the current sum and a hash map counts frequencies. After the walk, keep the sums whose frequency is maximal. One traversal both sums and counts.

We can use a hash table $\textit{cnt}$ to record the frequency of each subtree sum. Then, we use depth-first search (DFS) to traverse the entire tree, calculate the sum of elements for each subtree, and update $\textit{cnt}$.

Finally, we traverse $\textit{cnt}$ to find all subtree sums that appear most frequently.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the number of nodes in the binary tree.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二叉树 root"]) --> A["初始化和频次哈希表 cnt 与 maxFreq = 0"]
    A --> B["后序 DFS 递归计算左子树和与右子树和"]
    B --> C["当前子树和 sum = left + right + node.val"]
    C --> D["更新 cnt[sum] 频次并维护最大频次 maxFreq"]
    D --> E["遍历哈希表收集频次等于 maxFreq 的所有和"]
    E --> Z(["返回结果数组"])
```

## 代码实现 / Implementation

> 源码：[508 Most Frequent Subtree Sum.js](./508%20Most%20Frequent%20Subtree%20Sum.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/most-frequent-subtree-sum/description/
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
var findFrequentTreeSum = function (root) {
  const count = new Map();
  let best = 0;
  const sum = (node) => {
    if (!node) return 0;
    const total = node.val + sum(node.left) + sum(node.right), freq = (count.get(total) || 0) + 1;
    count.set(total, freq);
    best = Math.max(best, freq);
    return total;
  };
  sum(root);
  return [...count].filter(([, freq]) => freq === best).map(([total]) => total);
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #508](https://leetcode.cn/problems/most-frequent-subtree-sum/description/) · [LeetCode #508](https://leetcode.com/problems/most-frequent-subtree-sum/description/)。
