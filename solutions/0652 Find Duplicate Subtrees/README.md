# [652. 寻找重复的子树 (Find Duplicate Subtrees)](https://leetcode.cn/problems/find-duplicate-subtrees/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`哈希表`、`二叉树`
>
> [力扣中文题面](https://leetcode.cn/problems/find-duplicate-subtrees/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-duplicate-subtrees/description/) · [源码文件](./652%20Find%20Duplicate%20Subtrees.js)

## 题目描述

<p>给你一棵二叉树的根节点 <code>root</code> ，返回所有 <strong>重复的子树 </strong>。</p>

<p>对于同一类的重复子树，你只需要返回其中任意 <strong>一棵 </strong>的根结点即可。</p>

<p>如果两棵树具有<strong> 相同的结构</strong> 和 <strong>相同的结点值 </strong>，则认为二者是 <strong>重复 </strong>的。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/e1.jpg" style="height: 236px; width: 300px;" /></p>

<pre>
<strong>输入：</strong>root = [1,2,3,4,null,2,4,null,null,4]
<strong>输出：</strong>[[2,4],[4]]</pre>

<p><strong>示例 2：</strong></p>

<p><img alt="" src="./images/e2.jpg" style="height: 125px; width: 200px;" /></p>

<pre>
<strong>输入：</strong>root = [2,1,1]
<strong>输出：</strong>[[1]]</pre>

<p><strong>示例 3：</strong></p>

<p><strong><img alt="" src="./images/e33.jpg" style="height: 202px; width: 300px;" /></strong></p>

<pre>
<strong>输入：</strong>root = [2,2,2,3,null,3,null]
<strong>输出：</strong>[[2,3],[3]]</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>树中的结点数在 <code>[1, 5000]</code> 范围内。</li>
	<li><code>-200 &lt;= Node.val &lt;= 200</code></li>
</ul>

## 解题思路（中文）

### 方法一：后序遍历

> **思考**
>
> 两棵子树相同当结构与值都相同。两两比较子树是平方级，且同构判定本身不便。
>
> 后序把子树序列化成字符串，用计数表记录；某序列第一次变成 $2$ 时把根加入答案，避免同一形态重复输出。

后序遍历，序列化每个子树，用哈希表判断序列化的字符串出现次数是否等于 `2`，若是，说明这棵子树重复。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Duplicate subtrees share structure and values. Pairwise comparison is quadratic.
>
> Serialize each subtree in postorder and count the strings. When a serialization first reaches $2$, record that root so each shape is reported once.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二叉树根节点 root"]) --> A["后序遍历节点 node，空节点返回占位符"]
    A --> B["递归获取左右子树序列化串并拼接为 key"]
    B --> C["在哈希表中累加 key 的出现次数"]
    C --> D{"key 出现次数恰好等于 2?"}
    D -->|"是"| E["将当前节点 node 加入结果数组 ans"]
    D -->|"否"| F["向上返回序列化串 key"]
    E --> F
    F --> Z(["遍历完成后返回 ans"])
```

## 代码实现 / Implementation

> 源码：[652 Find Duplicate Subtrees.js](./652%20Find%20Duplicate%20Subtrees.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-duplicate-subtrees/description/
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
 * @return {TreeNode[]}
 */
function findDuplicateSubtrees(root) {
    const map = new Map();
    const res = [];
    const dfs = (root)=>{
        if (root == null) {
            return '#';
        }
        const { val, left, right } = root;
        const s = `${val},${dfs(left)},${dfs(right)}`;
        map.set(s, (map.get(s) ?? 0) + 1);
        if (map.get(s) === 2) {
            res.push(root);
        }
        return s;
    };
    dfs(root);
    return res;
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #652](https://leetcode.cn/problems/find-duplicate-subtrees/description/) · [LeetCode #652](https://leetcode.com/problems/find-duplicate-subtrees/description/)。
