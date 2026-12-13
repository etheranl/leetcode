# [988. 从叶结点开始的最小字符串 (Smallest String Starting From Leaf)](https://leetcode.cn/problems/smallest-string-starting-from-leaf/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`字符串`、`回溯`、`二叉树`
>
> [力扣中文题面](https://leetcode.cn/problems/smallest-string-starting-from-leaf/description/) · [LeetCode 英文题面](https://leetcode.com/problems/smallest-string-starting-from-leaf/description/) | 源码：[JavaScript](./988%20Smallest%20String%20Starting%20From%20Leaf.js) · [Go](./988%20Smallest%20String%20Starting%20From%20Leaf.go) · [Rust](./988%20Smallest%20String%20Starting%20From%20Leaf.rs)

## 题目描述

<p>给定一颗根结点为&nbsp;<code>root</code>&nbsp;的二叉树，树中的每一个结点都有一个&nbsp;<code>[0, 25]</code>&nbsp;范围内的值，分别代表字母&nbsp;<code>'a'</code> 到&nbsp;<code>'z'</code>。</p>

<p>返回 <em><strong>按字典序最小</strong> 的字符串，该字符串从这棵树的一个叶结点开始，到根结点结束</em>。</p>

<blockquote>
<p>注<strong>：</strong>字符串中任何较短的前缀在 <strong>字典序上</strong> 都是 <strong>较小</strong> 的：</p>

<ul>
	<li>例如，在字典序上&nbsp;<code>"ab"</code> 比&nbsp;<code>"aba"</code>&nbsp;要小。叶结点是指没有子结点的结点。&nbsp;</li>
</ul>
</blockquote>

<p>节点的叶节点是没有子节点的节点。</p>

<p>&nbsp;</p>

<ol>
</ol>

<p><strong>示例 1：</strong></p>

<p><strong><img alt="" src="./images/tree1.png" style="height: 358px; width: 534px;" /></strong></p>

<pre>
<strong>输入：</strong>root = [0,1,2,3,4,3,4]
<strong>输出：</strong>"dba"
</pre>

<p><strong>示例 2：</strong></p>

<p><img src="./images/tree2.png" /></p>

<pre>
<strong>输入：</strong>root = [25,1,3,1,3,0,2]
<strong>输出：</strong>"adz"
</pre>

<p><strong>示例 3：</strong></p>

<p><img src="./images/tree3.png" style="height: 513px; width: 490px;" /></p>

<pre>
<strong>输入：</strong>root = [2,2,1,null,1,0,null,0]
<strong>输出：</strong>"abc"
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>给定树的结点数在&nbsp;<code>[1, 8500]</code> 范围内</li>
	<li><code>0 &lt;= Node.val &lt;= 25</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 从叶到根的路径看成字母串，求字典序最小者。结点至多 $8500$，可枚举所有根到叶路径。DFS 沿途把字母压栈，到达叶子时反转与当前答案比较，回溯弹栈。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> A leaf-to-root path is a string; we want the lexicographically smallest. At most $8500$ nodes, so every root-to-leaf path can be enumerated. DFS pushes letters, and at a leaf the reversed path is compared with the answer; then the letter is popped.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二叉树 root"]) --> A["DFS 携带路径字符向下递归"]
    A --> B["当前字母压入 path"]
    B --> C{"当前为叶节点?"}
    C -->|"是"| D["反转 path 得到叶到根串并更新最小 ans"]
    C -->|"否"| E["递归遍历非空左右子树"]
    D --> F["回溯弹出 path 末尾字母"]
    E --> F
    F --> Z(["遍历结束返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[988 Smallest String Starting From Leaf.js](./988%20Smallest%20String%20Starting%20From%20Leaf.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/smallest-string-starting-from-leaf/description/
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
 * @return {string}
 */
var smallestFromLeaf = function(root) {
  let result = null;
  traverse(root, []);
  return result || '';

  function traverse(node, path) {
    if (!node) return;

    path.unshift(String.fromCharCode(node.val + 97));

    if (!node.left && !node.right) {
      const current = path.join('');
      if (!result || current < result) {
        result = current;
      }
    }

    traverse(node.left, path);
    traverse(node.right, path);
    path.shift();
  }
};
```

### Go

> 源码：[988 Smallest String Starting From Leaf.go](./988%20Smallest%20String%20Starting%20From%20Leaf.go)

```go
// @desc see:https://leetcode.com/problems/smallest-string-starting-from-leaf/description/

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */
func smallestFromLeaf(root *TreeNode) string {
	ans := ""
	var dfs func(root *TreeNode, path string)
	dfs = func(root *TreeNode, path string) {
		if root == nil {
			return
		}
		path = string('a'+root.Val) + path
		if root.Left == nil && root.Right == nil {
			if ans == "" || path < ans {
				ans = path
			}
			return
		}
		dfs(root.Left, path)
		dfs(root.Right, path)
	}

	dfs(root, "")
	return ans
}
```

### Rust

> 源码：[988 Smallest String Starting From Leaf.rs](./988%20Smallest%20String%20Starting%20From%20Leaf.rs)

```rust
// @desc see:https://leetcode.com/problems/smallest-string-starting-from-leaf/description/

use std::cell::RefCell;
use std::iter;
use std::rc::Rc;

impl Solution {
    fn dfs(node: &RefCell<TreeNode>, parent: u16, parents: &mut Vec<(u16, u16)>, leaves: &mut Vec<u16>) {
        let node = node.borrow();
        let id = parents.len() as _;

        parents.push((parent, node.val as _));

        match (node.left.as_deref(), node.right.as_deref()) {
            (None, None) => leaves.push(id),
            (None, Some(child)) | (Some(child), None) => Self::dfs(child, id, parents, leaves),
            (Some(left), Some(right)) => {
                Self::dfs(left, id, parents, leaves);
                Self::dfs(right, id, parents, leaves);
            }
        }
    }

    fn make_iter(parents: &[(u16, u16)], mut node: u16) -> impl Iterator<Item = u16> + '_ {
        iter::from_fn(move || {
            parents.get(usize::from(node)).map(|&(parent, value)| {
                node = parent;

                value
            })
        })
    }

    pub fn smallest_from_leaf(root: Option<Rc<RefCell<TreeNode>>>) -> String {
        let mut parents = Vec::new();
        let mut leaves = Vec::new();

        Self::dfs(root.as_deref().unwrap(), u16::MAX, &mut parents, &mut leaves);

        let parents = parents.as_slice();

        leaves
            .iter()
            .map(|&id| move || Self::make_iter(parents, id))
            .min_by(|lhs, rhs| lhs().cmp(rhs()))
            .unwrap()()
        .map(|value| char::from(b'a' + value as u8))
        .collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #988](https://leetcode.cn/problems/smallest-string-starting-from-leaf/description/) · [LeetCode #988](https://leetcode.com/problems/smallest-string-starting-from-leaf/description/)。
