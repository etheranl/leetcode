# [431. 将 N 叉树编码为二叉树 (Encode N-ary Tree to Binary Tree) 🔒](https://leetcode.cn/problems/encode-n-ary-tree-to-binary-tree/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`广度优先搜索`、`设计`、`二叉树`
>
> [力扣中文题面](https://leetcode.cn/problems/encode-n-ary-tree-to-binary-tree/description/) · [LeetCode 英文题面](https://leetcode.com/problems/encode-n-ary-tree-to-binary-tree/description/) | 源码：[JavaScript](./431%20Encode%20N-ary%20Tree%20to%20Binary%20Tree.js) · [Go](./431%20Encode%20N-ary%20Tree%20to%20Binary%20Tree.go) · [Rust](./431%20Encode%20N-ary%20Tree%20to%20Binary%20Tree.rs)

## 题目描述

<p>设计一个算法，可以将 N 叉树编码为二叉树，并能将该二叉树解码为原 N 叉树。一个 N 叉树是指每个节点都有不超过 N 个孩子节点的有根树。类似地，一个二叉树是指每个节点都有不超过 2 个孩子节点的有根树。你的编码 / 解码的算法的实现没有限制，你只需要保证一个 N 叉树可以编码为二叉树且该二叉树可以解码回原始 N 叉树即可。</p>

<p>例如，你可以将下面的 <code>3-叉</code> 树以该种方式编码：</p>

<p>&nbsp;</p>

<p><img src="./images/narytreebinarytreeexample.png" style="width: 500px;" /></p>

<p>&nbsp;</p>

<pre>
<strong>输入：</strong>root = [1,null,3,2,4,null,5,6]
</pre>

<p>注意，上面的方法仅仅是一个例子，可能可行也可能不可行。你没有必要遵循这种形式转化，你可以自己创造和实现不同的方法。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>root = [1,null,3,2,4,null,5,6]
<strong>输出：</strong>[1,null,3,2,4,null,5,6]
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>root = [1,null,2,3,4,5,null,null,6,7,null,8,null,9,10,null,null,11,null,12,null,13,null,null,14]
<strong>输出：</strong>[1,null,2,3,4,5,null,null,6,7,null,8,null,9,10,null,null,11,null,12,null,13,null,null,14]
</pre>

<p><strong class="example">示例 3：</strong></p>

<pre>
<strong>输入：</strong>root = []
<strong>输出：</strong>[]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ol>
	<li><code>N</code>&nbsp;的范围在 <code>[1, 10<sup>4</sup>]</code></li>
	<li><code>0 &lt;= Node.val &lt;= 10<sup>4</sup></code></li>
	<li>N 叉树的高度小于等于&nbsp;<code>1000</code>。</li>
	<li>不要使用类成员 / 全局变量 / 静态变量来存储状态。你的编码和解码算法应是无状态的。</li>
</ol>

## 解题思路（中文）

### 方法一：递归

> **思考**
>
> 二叉树只有左右两个指针，却要编码任意多个孩子。孩子之间本身有顺序，可以把「第一个孩子」与「下一个兄弟」分开存放。
>
> 编码时左指针指向第一个孩子，右指针沿兄弟链串起其余孩子。解码时从左孩子出发，沿右指针收集兄弟并递归还原。
>
> 这一对应可逆：每个 N 叉结点的孩子列表被唯一地写成一条右链，挂在左孩子上。

我们可以将二叉树的左指针指向 N 叉树的第一个孩子，将二叉树的右指针指向 N 叉树的下一个兄弟节点。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为 N 叉树的节点数量。

## Solution Explanation (English)

### Solution 1: Recursion

> **Thinking**
>
> A binary node has only two pointers, yet an $N$-ary node may have many children. The children are ordered, so the first child and the next sibling can occupy different pointers.
>
> Encode: left points to the first child; right threads the remaining siblings. Decode: start at the left child and walk right, recursively restoring each sibling.
>
> The map is invertible: each child list becomes a unique right spine hanging off the left pointer.

We can point the left pointer of the binary tree to the first child of the N-ary tree and the right pointer of the binary tree to the next sibling node of the N-ary tree.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the number of nodes in the N-ary tree.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 N 叉树或编码二叉树"]) --> A{"执行编码还是解码?"}
    A -->|"编码"| B["二叉树 left 指向 N 叉树首个孩子"]
    B --> C["沿 right 链依次串联其余兄弟节点"]
    C --> Z(["返回二叉树节点"])
    A -->|"解码"| D["由二叉树 root 创建 N 叉树节点"]
    D --> E["从 root.left 起沿 right 链收集所有孩子递归还原"]
    E --> F(["返回 N 叉树节点"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[431 Encode N-ary Tree to Binary Tree.js](./431%20Encode%20N-ary%20Tree%20to%20Binary%20Tree.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/encode-n-ary-tree-to-binary-tree/description/
 */

class Codec {
    constructor(){}
    serialize(root) {
        if (root === null) {
            return null;
        }
        const node = new TreeNode(root.val);
        if (root.children.length === 0) {
            return node;
        }
        let left = this.serialize(root.children[0]);
        node.left = left;
        for(let i = 1; i < root.children.length; i++){
            if (left) {
                left.right = this.serialize(root.children[i]);
                left = left.right;
            }
        }
        return node;
    }
    deserialize(root) {
        if (root === null) {
            return null;
        }
        const node = new _Node(root.val);
        if (root.left === null) {
            return node;
        }
        let left = root.left;
        while(left !== null){
            node.children.push(this.deserialize(left));
            left = left.right;
        }
        return node;
    }
}
```

### Go

> 源码：[431 Encode N-ary Tree to Binary Tree.go](./431%20Encode%20N-ary%20Tree%20to%20Binary%20Tree.go)

```go
// @desc see:https://leetcode.com/problems/encode-n-ary-tree-to-binary-tree/description/

/**
 * Definition for a Node.
 * type Node struct {
 *     Val int
 *     Children []*Node
 * }
 */

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */

type Codec struct {
}

func Constructor() *Codec {
	return &Codec{}
}

// Encodes an n-ary tree to a binary tree.
func (this *Codec) encode(root *Node) *TreeNode {
	if root == nil {
		return nil
	}
	node := &TreeNode{Val: root.Val}
	if len(root.Children) == 0 {
		return node
	}
	left := this.encode(root.Children[0])
	node.Left = left
	for i := 1; i < len(root.Children); i++ {
		left.Right = this.encode(root.Children[i])
		left = left.Right
	}
	return node
}

// Decodes your binary tree to an n-ary tree.
func (this *Codec) decode(data *TreeNode) *Node {
	if data == nil {
		return nil
	}
	node := &Node{Val: data.Val, Children: []*Node{}}
	if data.Left == nil {
		return node
	}
	left := data.Left
	for left != nil {
		node.Children = append(node.Children, this.decode(left))
		left = left.Right
	}
	return node
}

/**
 * Your Codec object will be instantiated and called as such:
 * obj := Constructor();
 * bst := obj.encode(root);
 * ans := obj.decode(bst);
 */
```

### Rust

> 源码：[431 Encode N-ary Tree to Binary Tree.rs](./431%20Encode%20N-ary%20Tree%20to%20Binary%20Tree.rs)

```rust
// @desc see:https://leetcode.com/problems/encode-n-ary-tree-to-binary-tree/description/

use std::cell::RefCell;
use std::rc::Rc;

#[derive(Debug, PartialEq, Eq)]
pub struct Node {
    pub val: i32,
    pub children: Vec<Option<Rc<RefCell<Node>>>>,
}

impl Node {
    #[inline]
    pub fn new(val: i32) -> Self {
        Self {
            val,
            children: Vec::new(),
        }
    }
}

pub struct Codec {}

impl Codec {
    pub fn new() -> Self {
        Self {}
    }

    pub fn encode(&self, root: Option<Rc<RefCell<Node>>>) -> Option<Rc<RefCell<TreeNode>>> {
        let root_rc = root?;
        let (val, children) = {
            let n = root_rc.borrow();
            (n.val, n.children.clone())
        };
        let t_root = Rc::new(RefCell::new(TreeNode::new(val)));
        let mut prev_right: Option<Rc<RefCell<TreeNode>>> = None;
        for child in children {
            if let Some(ec) = self.encode(child) {
                if let Some(prev) = prev_right {
                    prev.borrow_mut().right = Some(ec.clone());
                } else {
                    t_root.borrow_mut().left = Some(ec.clone());
                }
                prev_right = Some(ec);
            }
        }
        Some(t_root)
    }

    pub fn decode(&self, data: Option<Rc<RefCell<TreeNode>>>) -> Option<Rc<RefCell<Node>>> {
        let data_rc = data?;
        let (val, mut curr) = {
            let t = data_rc.borrow();
            (t.val, t.left.clone())
        };
        let mut children = Vec::new();
        while let Some(c) = curr {
            let next = c.borrow().right.clone();
            children.push(self.decode(Some(c)));
            curr = next;
        }
        Some(Rc::new(RefCell::new(Node { val, children })))
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #431](https://leetcode.cn/problems/encode-n-ary-tree-to-binary-tree/description/) · [LeetCode #431](https://leetcode.com/problems/encode-n-ary-tree-to-binary-tree/description/)。
