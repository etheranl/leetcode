# [297. 二叉树的序列化与反序列化 (Serialize and Deserialize Binary Tree)](https://leetcode.cn/problems/serialize-and-deserialize-binary-tree/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`广度优先搜索`、`设计`、`字符串`、`二叉树`
>
> [力扣中文题面](https://leetcode.cn/problems/serialize-and-deserialize-binary-tree/description/) · [LeetCode 英文题面](https://leetcode.com/problems/serialize-and-deserialize-binary-tree/description/) | 源码：[JavaScript](./297%20Serialize%20and%20Deserialize%20Binary%20Tree.js) · [Go](./297%20Serialize%20and%20Deserialize%20Binary%20Tree.go) · [Rust](./297%20Serialize%20and%20Deserialize%20Binary%20Tree.rs)

## 题目描述

<p>序列化是将一个数据结构或者对象转换为连续的比特位的操作，进而可以将转换后的数据存储在一个文件或者内存中，同时也可以通过网络传输到另一个计算机环境，采取相反方式重构得到原数据。</p>

<p>请设计一个算法来实现二叉树的序列化与反序列化。这里不限定你的序列 / 反序列化算法执行逻辑，你只需要保证一个二叉树可以被序列化为一个字符串并且将这个字符串反序列化为原始的树结构。</p>

<p><strong>提示: </strong>输入输出格式与 LeetCode 目前使用的方式一致，详情请参阅&nbsp;<a href="https://leetcode.cn/help-center/3812581/">LeetCode 序列化二叉树的格式</a>。你并非必须采取这种方式，你也可以采用其他的方法解决这个问题。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/serdeser.jpg" style="width: 442px; height: 324px;" />
<pre>
<strong>输入：</strong>root = [1,2,3,null,null,4,5]
<strong>输出：</strong>[1,2,3,null,null,4,5]
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>root = []
<strong>输出：</strong>[]
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>root = [1]
<strong>输出：</strong>[1]
</pre>

<p><strong>示例 4：</strong></p>

<pre>
<strong>输入：</strong>root = [1,2]
<strong>输出：</strong>[1,2]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>树中结点数在范围 <code>[0, 10<sup>4</sup>]</code> 内</li>
	<li><code>-1000 &lt;= Node.val &lt;= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一：层序遍历

> **思考**
>
> 任意二叉树需能还原空孩子，仅存非空值会丢失结构。层序把空结点写成 $\#$，即可按父子位置重建。
>
> 序列化时队列扩展左右孩子；反序列化按同样顺序给队头结点挂左右子。

我们可以采用层序遍历的方式对二叉树进行序列化，即从根节点开始，依次将二叉树的节点按照从上到下、从左到右的顺序加入队列中，然后将队列中的节点依次出队。如果节点不为空，则将其值加入序列化字符串中，否则加入特殊字符 `#`。最后将序列化字符串返回即可。

反序列化时，我们将序列化字符串按照分隔符进行切分，得到一个字符串数组，然后依次将字符串数组中的元素加入队列中。队列中的元素即为二叉树的节点，我们从队列中依次取出元素，如果元素不为 `#`，则将其转换为整数后作为节点的值，然后将该节点加入队列中，否则将其置为 `null`。最后返回根节点即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为二叉树的节点个数。

## Solution Explanation (English)

### Solution 1: Level Order Traversal

> **Thinking**
>
> A general binary tree must record missing children; storing only present values loses shape. Level order writes $\#$ for nulls so parent–child slots can be rebuilt.
>
> Serialize by enqueueing both children; deserialize assigns the next two tokens as the front node’s left and right.

We can use level order traversal to serialize the binary tree. Starting from the root node, we add the nodes of the binary tree to the queue in the order from top to bottom, from left to right. Then we dequeue the nodes in the queue one by one. If the node is not null, we add its value to the serialized string; otherwise, we add a special character `#`. Finally, we return the serialized string.

During deserialization, we split the serialized string by the delimiter to get a string array, and then add the elements in the string array to the queue in order. The elements in the queue are the nodes of the binary tree. We dequeue the elements from the queue one by one. If the element is not `#`, we convert it to an integer and use it as the value of the node, and then add the node to the queue; otherwise, we set it to `null`. Finally, we return the root node.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the number of nodes in the binary tree.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["选择操作: 序列化或反序列化"]) --> A{"操作类型?"}
    A -->|"序列化"| B["层序队列出队: 非空写值并入队左右子, 空写 #"]
    B --> Z(["返回逗号分隔字符串"])
    A -->|"反序列化"| C["按逗号切分, 根节点入队后依次取两值挂左右子"]
    C --> D["非空子结点继续入队直至队列处理完毕"]
    D --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[297 Serialize and Deserialize Binary Tree.js](./297%20Serialize%20and%20Deserialize%20Binary%20Tree.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/serialize-and-deserialize-binary-tree/description/
 */

/**
 * Definition for a binary tree node.
 * function TreeNode(val) {
 *     this.val = val;
 *     this.left = this.right = null;
 * }
 */
/**
 * Encodes a tree to a single string.
 *
 * @param {TreeNode} root
 * @return {string}
 */
var serialize = function (root) {
  const parts = [], queue = [root];
  for (let i = 0; i < queue.length; i++) {
    const node = queue[i];
    if (!node) {
      parts.push('#');
      continue;
    }
    parts.push(node.val);
    queue.push(node.left, node.right);
  }
  return parts.join(',');
};

/**
 * Decodes your encoded data to tree.
 *
 * @param {string} data
 * @return {TreeNode}
 */
var deserialize = function (data) {
  const parts = data.split(',');
  if (parts[0] === '#') return null;
  const root = new TreeNode(Number(parts[0])), queue = [root];
  for (let i = 0, k = 1; i < queue.length; i++) {
    const node = queue[i];
    if (parts[k] !== '#') {
      node.left = new TreeNode(Number(parts[k]));
      queue.push(node.left);
    }
    k++;
    if (parts[k] !== '#') {
      node.right = new TreeNode(Number(parts[k]));
      queue.push(node.right);
    }
    k++;
  }
  return root;
};
```

### Go

> 源码：[297 Serialize and Deserialize Binary Tree.go](./297%20Serialize%20and%20Deserialize%20Binary%20Tree.go)

```go
// @desc see:https://leetcode.com/problems/serialize-and-deserialize-binary-tree/description/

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

func Constructor() Codec {
	return Codec{}
}

// Serializes a tree to a single string.
func (this *Codec) serialize(root *TreeNode) string {
	if root == nil {
		return ""
	}
	q := []*TreeNode{root}
	ans := []string{}
	for len(q) > 0 {
		node := q[0]
		q = q[1:]
		if node != nil {
			ans = append(ans, strconv.Itoa(node.Val))
			q = append(q, node.Left)
			q = append(q, node.Right)
		} else {
			ans = append(ans, "#")
		}
	}
	return strings.Join(ans, ",")
}

// Deserializes your encoded data to tree.
func (this *Codec) deserialize(data string) *TreeNode {
	if data == "" {
		return nil
	}
	vals := strings.Split(data, ",")
	v, _ := strconv.Atoi(vals[0])
	i := 1
	root := &TreeNode{Val: v}
	q := []*TreeNode{root}
	for len(q) > 0 {
		node := q[0]
		q = q[1:]
		if x, err := strconv.Atoi(vals[i]); err == nil {
			node.Left = &TreeNode{Val: x}
			q = append(q, node.Left)
		}
		i++
		if x, err := strconv.Atoi(vals[i]); err == nil {
			node.Right = &TreeNode{Val: x}
			q = append(q, node.Right)
		}
		i++
	}
	return root
}

/**
 * Your Codec object will be instantiated and called as such:
 * ser := Constructor();
 * deser := Constructor();
 * data := ser.serialize(root);
 * ans := deser.deserialize(data);
 */
```

### Rust

> 源码：[297 Serialize and Deserialize Binary Tree.rs](./297%20Serialize%20and%20Deserialize%20Binary%20Tree.rs)

```rust
// @desc see:https://leetcode.com/problems/serialize-and-deserialize-binary-tree/description/

use std::cell::RefCell;
use std::collections::VecDeque;
use std::rc::Rc;

pub struct Codec;

impl Codec {
    fn new() -> Self {
        Self
    }

    #[expect(clippy::unused_self, reason = "required")]
    fn serialize(&self, root: Option<Rc<RefCell<TreeNode>>>) -> String {
        use std::fmt::Write;

        let mut result = String::from("[");

        if let Some(mut node) = root {
            let mut queue = VecDeque::new();
            let mut non_null_nodes = 0;

            'outer: loop {
                let node_ref = node.borrow();

                write!(&mut result, "{}", node_ref.val).unwrap();

                queue.push_back(node_ref.left.clone());
                queue.push_back(node_ref.right.clone());
                non_null_nodes += usize::from(node_ref.left.is_some()) + usize::from(node_ref.right.is_some());

                drop(node_ref);

                if non_null_nodes != 0 {
                    loop {
                        if let Some(next) = queue.pop_front().unwrap() {
                            node = next;
                            non_null_nodes -= 1;

                            result.push(',');

                            continue 'outer;
                        }

                        result.push_str(",null");
                    }
                }

                break;
            }
        }

        result.push(']');

        result
    }

    #[expect(clippy::unused_self, reason = "required")]
    fn deserialize(&self, data: String) -> Option<Rc<RefCell<TreeNode>>> {
        let mut iter = data[1..data.len() - 1].split_terminator(',');

        iter.next().map(|val| {
            let root = Rc::new(RefCell::new(TreeNode::new(val.parse().unwrap())));
            let mut queue = VecDeque::from([Rc::clone(&root)]);

            while let Some(item) = iter.next() {
                let target = queue.pop_front().unwrap();
                let mut target_ref = target.borrow_mut();

                if let Ok(val) = item.parse() {
                    let left = Rc::new(RefCell::new(TreeNode::new(val)));

                    target_ref.left = Some(Rc::clone(&left));

                    queue.push_back(left);
                }

                if let Some(item) = iter.next() {
                    if let Ok(val) = item.parse() {
                        let right = Rc::new(RefCell::new(TreeNode::new(val)));

                        target_ref.right = Some(Rc::clone(&right));

                        queue.push_back(right);
                    }
                } else {
                    break;
                }
            }

            root
        })
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #297](https://leetcode.cn/problems/serialize-and-deserialize-binary-tree/description/) · [LeetCode #297](https://leetcode.com/problems/serialize-and-deserialize-binary-tree/description/)。
