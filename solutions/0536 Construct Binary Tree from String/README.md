# [536. 从字符串生成二叉树 (Construct Binary Tree from String) 🔒](https://leetcode.cn/problems/construct-binary-tree-from-string/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`栈`、`树`、`深度优先搜索`、`字符串`、`二叉树`
>
> [力扣中文题面](https://leetcode.cn/problems/construct-binary-tree-from-string/description/) · [LeetCode 英文题面](https://leetcode.com/problems/construct-binary-tree-from-string/description/) · [源码文件](./536%20Construct%20Binary%20Tree%20from%20String.js)

## 题目描述

<p>你需要用一个包括括号和整数的字符串构建一棵二叉树。</p>

<p>输入的字符串代表一棵二叉树。它包括整数和随后的 0 、1 或 2 对括号。整数代表根的值，一对括号内表示同样结构的子树。</p>

<p>若存在子结点，则从<strong>左子结点</strong>开始构建。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>
<img alt="" src="./images/butree.jpg" style="height: 322px; width: 382px;" />
<pre>
<strong>输入：</strong> s = "4(2(3)(1))(6(5))"
<strong>输出：</strong> [4,2,6,3,1,5]
</pre>

<p><strong>示例 2:</strong></p>

<pre>
<strong>输入：</strong> s = "4(2(3)(1))(6(5)(7))"
<strong>输出：</strong> [4,2,6,3,1,5,7]
</pre>

<p><strong>示例 3:</strong></p>

<pre>
<strong>输入：</strong> s = "-4(2(3)(1))(6(5)(7))"
<strong>输出： </strong>[-4,2,6,3,1,5,7]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>0 &lt;= s.length &lt;= 3 * 10<sup>4</sup></code></li>
	<li>输入字符串中只包含&nbsp;<code>'('</code>, <code>')'</code>, <code>'-'</code>&nbsp;和&nbsp;<code>'0'</code> ~ <code>'9'</code>&nbsp;</li>
	<li>树中所有数字的值 <strong>最多</strong> 不超过&nbsp;<code>2<sup>30</sup></code>。</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 串由「整数值 + 可选的左子树括号 + 可选的右子树括号」递归构成。线性扫描要同时切出数值和配对的括号段。
>
> 找不到 `'('` 则整段是叶子。否则数值在首个括号之前；再用计数匹配括号，第一次配平的是左子树，其后配平的是右子树，分别递归。括号深度保证切分与嵌套结构一致。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> The encoding is a value, then an optional parenthesized left subtree, then an optional right subtree. A linear scan must split the number from matched parenthesis blocks.
>
> If there is no `'('`, the whole token is a leaf. Otherwise the value is the prefix before the first parenthesis; a depth counter finds the first balanced block (left) and the next (right), each parsed recursively. Depth tracks nesting.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二叉树描述串 s"]) --> A{"s 是否为空?"}
    A -->|"是"| Z(["返回 null"])
    A -->|"否"| B["解析首个整数作为根节点 val"]
    B --> C{"存在左括号?"}
    C -->|"否"| D(["返回叶子节点"])
    C -->|"是"| E["通过括号计数 bal 定位首对平衡括号作左子树递归"]
    E --> F["若右侧仍有剩余括号段则递归构造右子树"]
    F --> Z
```

## 代码实现 / Implementation

> 源码：[536 Construct Binary Tree from String.js](./536%20Construct%20Binary%20Tree%20from%20String.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/construct-binary-tree-from-string/description/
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
 * @param {string} s
 * @return {TreeNode}
 */
var str2tree = function(s) {
  if (!s) return null;
  let index = 0;
  return constructTree();

  function parseNumber() {
    const isNegative = s[index] === '-';
    if (isNegative) index++;

    let num = 0;
    while (index < s.length && /[0-9]/.test(s[index])) {
      num = num * 10 + parseInt(s[index]);
      index++;
    }

    return isNegative ? -num : num;
  }

  function constructTree() {
    if (index >= s.length) return null;

    const value = parseNumber();
    const node = new TreeNode(value);
    if (index < s.length && s[index] === '(') {
      index++;
      node.left = constructTree();
      index++;
    }

    if (index < s.length && s[index] === '(') {
      index++;
      node.right = constructTree();
      index++;
    }

    return node;
  }
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #536](https://leetcode.cn/problems/construct-binary-tree-from-string/description/) · [LeetCode #536](https://leetcode.com/problems/construct-binary-tree-from-string/description/)。
