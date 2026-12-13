# [428. 序列化和反序列化 N 叉树 (Serialize and Deserialize N-ary Tree) 🔒](https://leetcode.cn/problems/serialize-and-deserialize-n-ary-tree/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`广度优先搜索`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/serialize-and-deserialize-n-ary-tree/description/) · [LeetCode 英文题面](https://leetcode.com/problems/serialize-and-deserialize-n-ary-tree/description/) | 源码：[JavaScript](./428%20Serialize%20and%20Deserialize%20N-ary%20Tree.js) · [Go](./428%20Serialize%20and%20Deserialize%20N-ary%20Tree.go) · [Rust](./428%20Serialize%20and%20Deserialize%20N-ary%20Tree.rs)

## 题目描述

<p>序列化是指将一个数据结构转化为位序列的过程，因此可以将其存储在文件中或内存缓冲区中，以便稍后在相同或不同的计算机环境中恢复结构。</p>

<p>设计一个序列化和反序列化 N 叉树的算法。一个 N 叉树是指每个节点都有不超过 N 个孩子节点的有根树。序列化 / 反序列化算法的算法实现没有限制。你只需要保证 N 叉树可以被序列化为一个字符串并且该字符串可以被反序列化成原树结构即可。</p>

<p>例如，你需要序列化下面的 <code>3-叉</code> 树。</p>

<p>&nbsp;</p>

<p><img src="./images/1727093143-BPVnoI-image.png" style="height: 321px; width: 500px;" /></p>

<p>&nbsp;</p>

<p>为&nbsp;<code>[1 [3[5 6] 2 4]]</code>。你不需要以这种形式完成，你可以自己创造和实现不同的方法。</p>

<p>或者，您可以遵循 LeetCode 的层序遍历序列化格式，其中每组孩子节点由空值分隔。</p>

<p><img alt="" src="./images/1727093169-WGFOps-image.png" style="height: 454px; width: 500px;" /></p>

<p>例如，上面的树可以序列化为 <code>[1,null,2,3,4,5,null,null,6,7,null,8,null,9,10,null,null,11,null,12,null,13,null,null,14]</code></p>

<p>你不一定要遵循以上建议的格式，有很多不同的格式，所以请发挥创造力，想出不同的方法来完成本题。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1:</strong></p>

<pre>
<strong>输入:</strong> root = [1,null,2,3,4,5,null,null,6,7,null,8,null,9,10,null,null,11,null,12,null,13,null,null,14]
<strong>输出:</strong> [1,null,2,3,4,5,null,null,6,7,null,8,null,9,10,null,null,11,null,12,null,13,null,null,14]
</pre>

<p><strong class="example">示例 2:</strong></p>

<pre>
<strong>输入:</strong> root = [1,null,3,2,4,null,5,6]
<strong>输出:</strong> [1,null,3,2,4,null,5,6]
</pre>

<p><strong class="example">示例 3:</strong></p>

<pre>
<strong>输入:</strong> root = []
<strong>输出:</strong> []
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>树中节点数目的范围是 <code>[0,&nbsp;10<sup>4</sup>]</code>.</li>
	<li><code>0 &lt;= Node.val &lt;= 10<sup>4</sup></code></li>
	<li>N 叉树的高度小于等于 <code>1000</code></li>
	<li>不要使用类成员 / 全局变量 / 静态变量来存储状态。你的序列化和反序列化算法应是无状态的。</li>
</ul>

## 解题思路（中文）

### 方法一：层序遍历

> **思考**
>
> N 叉树孩子个数不定，前序若只写值无法知道一棵子树在何处结束。需要在每个节点的孩子列表后加入结束标记。
>
> 层序遍历：写出根值，弹出节点时依次写出孩子并入队，再写 $\#$。反序列化按同一顺序：队列中的节点不断领取后续值作为孩子，直到遇到 $\#$。
>
> 结束符与出队顺序一一对应，保证多叉列表可以还原，且空树写成空串。

我们可以采用层序遍历对 N 叉树进行序列化。从根节点开始，将其值加入结果，再将根节点入队。每次弹出一个节点时，依次将其所有孩子的值加入结果并入队，然后加入特殊字符 `#` 表示该节点的孩子列表结束。最后用逗号拼接成字符串返回。

反序列化时，将序列化字符串按分隔符切分。先根据第一个值创建根节点并入队，然后对队列中的每个节点，不断取出后续元素作为孩子，直到遇到 `#`。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是 N 叉树的节点个数。

## Solution Explanation (English)

### Solution 1: Level Order Traversal

> **Thinking**
>
> An $N$-ary node has a variable number of children, so a value-only preorder cannot tell where a child list ends. A terminator after each list is required.
>
> Serialize in level order: write the root, then when a node is popped write its children and enqueue them, and finally write $\#$. Deserialize with the same queue: a node keeps taking the next tokens as children until $\#$.
>
> The sentinel lines up with the dequeue order, so every child list can be rebuilt; an empty tree is the empty string.

We can serialize an N-ary tree with level order traversal. Start from the root, append its value, and enqueue it. Each time we dequeue a node, we append the values of all its children and enqueue them, then append a special character `#` to mark the end of that node's children. Finally we join the values with commas.

During deserialization, we split the string by the delimiter. Create the root from the first value and enqueue it. For each dequeued node, keep reading the following values as its children until we meet `#`.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the number of nodes in the N-ary tree.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 N 叉树根节点或编码串"]) --> A{"执行序列化还是反序列化?"}
    A -->|"序列化"| B["先序或层序遍历输出节点值与孩子数"]
    B --> C["递归或入队遍历所有 children 写入编码"]
    C --> Z(["返回编码字符串"])
    A -->|"反序列化"| D["读取当前节点值与孩子个数创建节点"]
    D --> E["循环按次数递归重建或队列分配子节点"]
    E --> F(["返回还原后的 N 叉树根节点"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[428 Serialize and Deserialize N-ary Tree.js](./428%20Serialize%20and%20Deserialize%20N-ary%20Tree.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/serialize-and-deserialize-n-ary-tree/description/
 */

/**
 * // Definition for a _Node.
 * function _Node(val,children) {
 *    this.val = val;
 *    this.children = children;
 * };
 */

class Codec {
  constructor() {}

  serialize = function(root) {
    if (!root) return '';
    const result = [];

    function serializeNode(node) {
      result.push(node.val);
      result.push(node.children.length);
      for (const child of node.children) {
        serializeNode(child);
      }
    }

    serializeNode(root);
    return result.join(',');
  };

  deserialize = function(data) {
    if (!data) return null;
    const values = data.split(',').map(Number);
    let index = 0;

    function deserializeNode() {
      const val = values[index++];
      const childCount = values[index++];
      const children = [];
      for (let i = 0; i < childCount; i++) {
        children.push(deserializeNode());
      }
      return new _Node(val, children);
    }

    return deserializeNode();
  };
}
```

### Go

> 源码：[428 Serialize and Deserialize N-ary Tree.go](./428%20Serialize%20and%20Deserialize%20N-ary%20Tree.go)

```go
// @desc see:https://leetcode.com/problems/serialize-and-deserialize-n-ary-tree/description/

/**
 * Definition for a Node.
 * type Node struct {
 *     Val int
 *     Children []*Node
 * }
 */

type Codec struct {
}

func Constructor() *Codec {
	return &Codec{}
}

func (this *Codec) serialize(root *Node) string {
	if root == nil {
		return ""
	}
	ans := []string{strconv.Itoa(root.Val)}
	q := []*Node{root}
	for len(q) > 0 {
		node := q[0]
		q = q[1:]
		for _, child := range node.Children {
			ans = append(ans, strconv.Itoa(child.Val))
			q = append(q, child)
		}
		ans = append(ans, "#")
	}
	return strings.Join(ans, ",")
}

func (this *Codec) deserialize(data string) *Node {
	if data == "" {
		return nil
	}
	vals := strings.Split(data, ",")
	v, _ := strconv.Atoi(vals[0])
	root := &Node{Val: v}
	q := []*Node{root}
	i := 1
	for len(q) > 0 {
		node := q[0]
		q = q[1:]
		for i < len(vals) && vals[i] != "#" {
			v, _ = strconv.Atoi(vals[i])
			child := &Node{Val: v}
			node.Children = append(node.Children, child)
			q = append(q, child)
			i++
		}
		i++
	}
	return root
}

/**
 * Your Codec object will be instantiated and called as such:
 * obj := Constructor();
 * data := obj.serialize(root);
 * ans := obj.deserialize(data);
 */
```

### Rust

> 源码：[428 Serialize and Deserialize N-ary Tree.rs](./428%20Serialize%20and%20Deserialize%20N-ary%20Tree.rs)

```rust
// @desc see:https://leetcode.com/problems/serialize-and-deserialize-n-ary-tree/description/

use std::cell::RefCell;
use std::collections::VecDeque;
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

    pub fn serialize(&self, root: Option<Rc<RefCell<Node>>>) -> String {
        let Some(root_rc) = root else {
            return String::new();
        };
        let mut ans = vec![root_rc.borrow().val.to_string()];
        let mut q = VecDeque::new();
        q.push_back(root_rc);
        while let Some(rc) = q.pop_front() {
            let children = rc.borrow().children.clone();
            for child_opt in children {
                if let Some(child) = child_opt {
                    ans.push(child.borrow().val.to_string());
                    q.push_back(child);
                }
            }
            ans.push("#".to_string());
        }
        ans.join(",")
    }

    pub fn deserialize(&self, data: String) -> Option<Rc<RefCell<Node>>> {
        if data.is_empty() {
            return None;
        }
        let vals: Vec<&str> = data.split(',').collect();
        let root_val: i32 = vals[0].parse().unwrap();
        let root = Rc::new(RefCell::new(Node::new(root_val)));
        let mut q = VecDeque::new();
        q.push_back(root.clone());
        let mut i = 1;
        while let Some(node) = q.pop_front() {
            while i < vals.len() && vals[i] != "#" {
                let v: i32 = vals[i].parse().unwrap();
                let child = Rc::new(RefCell::new(Node::new(v)));
                node.borrow_mut().children.push(Some(child.clone()));
                q.push_back(child);
                i += 1;
            }
            i += 1;
        }
        Some(root)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #428](https://leetcode.cn/problems/serialize-and-deserialize-n-ary-tree/description/) · [LeetCode #428](https://leetcode.com/problems/serialize-and-deserialize-n-ary-tree/description/)。
