# [1490. 克隆 N 叉树 (Clone N-ary Tree) 🔒](https://leetcode.cn/problems/clone-n-ary-tree/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`广度优先搜索`、`哈希表`
>
> [力扣中文题面](https://leetcode.cn/problems/clone-n-ary-tree/description/) · [LeetCode 英文题面](https://leetcode.com/problems/clone-n-ary-tree/description/) | 源码：[JavaScript](./1490%20Clone%20N-ary%20Tree.js) · [Go](./1490%20Clone%20N-ary%20Tree.go) · [Rust](./1490%20Clone%20N-ary%20Tree.rs)

## 题目描述

<p>给定一棵 N 叉树的根节点&nbsp;<code>root</code>&nbsp;，返回该树的<a href="https://baike.baidu.com/item/深拷贝/22785317?fr=aladdin"><strong>深拷贝</strong></a>（克隆）。</p>

<p>N 叉树的每个节点都包含一个值（ <code>int</code>&nbsp;）和子节点的列表（ <code>List[Node]</code>&nbsp;）。</p>

<pre>
class Node {
    public int val;
    public List&lt;Node&gt; children;
}
</pre>

<p><em>N 叉树的输入序列用层序遍历表示，每组子节点用 null 分隔（见示例）。</em></p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img src="./images/narytreeexample.png" style="width:330px" /></p>

<pre>
<strong>输入：</strong>root = [1,null,3,2,4,null,5,6]
<strong>输出：</strong>[1,null,3,2,4,null,5,6]
</pre>

<p><strong>示例 2：</strong></p>

<p><img alt="" src="./images/sample_4_964.png" style="height:241px; width:296px" /></p>

<pre>
<strong>输入：</strong>root = [1,null,2,3,4,5,null,null,6,7,null,8,null,9,10,null,null,11,null,12,null,13,null,null,14]
<strong>输出：</strong>[1,null,2,3,4,5,null,null,6,7,null,8,null,9,10,null,null,11,null,12,null,13,null,null,14]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>给定的 N 叉树的深度小于或等于&nbsp;<code>1000</code>。</li>
	<li>节点的总个数在&nbsp;<code>[0,&nbsp;10<sup>4</sup>]</code>&nbsp;之间</li>
</ul>

<p>&nbsp;</p>

<p><strong>进阶：</strong>你的解决方案可以适用于<a href="https://leetcode.cn/problems/clone-graph/">克隆图</a>问题吗？</p>

## 解题思路（中文）

### 方法一：递归

> **思考**
>
> N 叉树无随机指针，深拷贝即复制结点值并递归复制全部孩子。结点至多 $10^4$，一次遍历即可。空结点返回空。

我们可以用递归的方法来实现 N 叉树的深拷贝。

对于当前节点，如果为空，则返回空；否则，创建一个新节点，其值为当前节点的值，然后对当前节点的每个子节点递归调用该函数，将返回值作为新节点的子节点。最后返回新节点即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为 N 叉树的节点个数。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> There is no random pointer, so a deep copy clones the value and recurses on every child. At most $10^4$ nodes, one traversal. A null root returns null.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 N 叉树根节点 root"]) --> A{"root 是否为空?"}
    A -->|"是"| B(["返回 null"])
    A -->|"否"| C["创建新节点 copy(root.val)"]
    C --> D["遍历 root.children 对每个孩子递归克隆"]
    D --> E["将克隆子节点逐一加入 copy.children"]
    E --> Z(["返回 copy"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1490 Clone N-ary Tree.js](./1490%20Clone%20N-ary%20Tree.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/clone-n-ary-tree/description/
 */

/**
 * // Definition for a _Node.
 * function _Node(val, children) {
 *    this.val = val === undefined ? 0 : val;
 *    this.children = children === undefined ? [] : children;
 * };
 */

/**
 * @param {_Node|null} node
 * @return {_Node|null}
 */
var cloneTree = function(root) {
  if (!root) return null;

  const clonedNode = new _Node(root.val);
  clonedNode.children = root.children.map(child => cloneTree(child));

  return clonedNode;
};
```

### Go

> 源码：[1490 Clone N-ary Tree.go](./1490%20Clone%20N-ary%20Tree.go)

```go
// @desc see:https://leetcode.com/problems/clone-n-ary-tree/description/

/**
 * Definition for a Node.
 * type Node struct {
 *     Val int
 *     Children []*Node
 * }
 */

func cloneTree(root *Node) *Node {
	if root == nil {
		return nil
	}
	children := []*Node{}
	for _, child := range root.Children {
		children = append(children, cloneTree(child))
	}
	return &Node{root.Val, children}
}
```

### Rust

> 源码：[1490 Clone N-ary Tree.rs](./1490%20Clone%20N-ary%20Tree.rs)

```rust
// @desc see:https://leetcode.com/problems/clone-n-ary-tree/description/

use std::cell::RefCell;
use std::rc::Rc;

#[derive(Debug, PartialEq, Eq)]
pub struct Node {
    pub val: i32,
    pub children: Vec<Option<Rc<RefCell<Node>>>>,
}

impl Solution {
    pub fn clone_tree(root: Option<Rc<RefCell<Node>>>) -> Option<Rc<RefCell<Node>>> {
        let rc = root?;
        let borrowed = rc.borrow();
        let children = borrowed
            .children
            .iter()
            .map(|c| Self::clone_tree(c.clone()))
            .collect();
        Some(Rc::new(RefCell::new(Node {
            val: borrowed.val,
            children,
        })))
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- 题目来源：[力扣中文 #1490](https://leetcode.cn/problems/clone-n-ary-tree/description/) · [LeetCode #1490](https://leetcode.com/problems/clone-n-ary-tree/description/)。
