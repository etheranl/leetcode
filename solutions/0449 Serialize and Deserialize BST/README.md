# [449. 序列化和反序列化二叉搜索树 (Serialize and Deserialize BST)](https://leetcode.cn/problems/serialize-and-deserialize-bst/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`广度优先搜索`、`设计`、`二叉搜索树`、`字符串`、`二叉树`
>
> [力扣中文题面](https://leetcode.cn/problems/serialize-and-deserialize-bst/description/) · [LeetCode 英文题面](https://leetcode.com/problems/serialize-and-deserialize-bst/description/) | 源码：[JavaScript](./449%20Serialize%20and%20Deserialize%20BST.js) · [Go](./449%20Serialize%20and%20Deserialize%20BST.go) · [Rust](./449%20Serialize%20and%20Deserialize%20BST.rs)

## 题目描述

<p>序列化是将数据结构或对象转换为一系列位的过程，以便它可以存储在文件或内存缓冲区中，或通过网络连接链路传输，以便稍后在同一个或另一个计算机环境中重建。</p>

<p>设计一个算法来序列化和反序列化<strong> 二叉搜索树</strong> 。 对序列化/反序列化算法的工作方式没有限制。 您只需确保二叉搜索树可以序列化为字符串，并且可以将该字符串反序列化为最初的二叉搜索树。</p>

<p><strong>编码的字符串应尽可能紧凑。</strong></p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>root = [2,1,3]
<strong>输出：</strong>[2,1,3]
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>root = []
<strong>输出：</strong>[]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>树中节点数范围是 <code>[0, 10<sup>4</sup>]</code></li>
	<li><code>0 &lt;= Node.val &lt;= 10<sup>4</sup></code></li>
	<li>题目数据 <strong>保证</strong> 输入的树是一棵二叉搜索树。</li>
</ul>

## 解题思路（中文）

### 方法一：先序遍历

> **思考**
>
> 普通二叉树序列化需要空结点占位。BST 的中序已知有序，先序遍历加上值域即可唯一还原，不必存空标记。
>
> 序列化只写先序值。反序列化维护区间 $[mi,mx]$：下一个值落在区间内才建结点，并分别对左子树 $(mi,x)$、右子树 $(x,mx)$ 递归。
>
> 先序保证下一个合法值一定是当前子树的根；越界则该子树为空，指针不前进。

题目给定的是二叉搜索树，我们知道二叉搜索树的中序遍历是有序的，而通过“先序遍历”和“中序遍历”可以唯一确定一棵二叉树，所以我们可以通过先序遍历的结果和中序遍历的结果来唯一确定一棵二叉搜索树。

在 `serialize` 方法中，我们使用先序遍历的方式将二叉搜索树序列化为空格分隔的字符串，然后在 `deserialize` 方法中，我们将字符串按空格分割为数组，然后使用递归的方式来构建二叉搜索树。递归函数为 $\textit{dfs}(mi, mx)$，表示当前节点的值必须在 $[mi, mx]$ 之间，如果当前节点的值不在 $[mi, mx]$ 之间，则说明这个节点不是当前递归树的节点，返回 `None`。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是二叉搜索树的节点数。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> A general binary serialization stores nulls. A BST is already ordered in in-order, so a preorder list plus value bounds reconstructs the tree without null markers.
>
> Serialize the preorder values. Deserialize with a range $[mi,mx]$: the next value becomes a node only if it lies inside, then recurse on $(mi,x)$ and $(x,mx)$.
>
> Preorder makes the next in-range value the current root; out of range means an empty child and the cursor stays.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 BST 根节点或序列化字符串"]) --> A{"执行序列化还是反序列化?"}
    A -->|"序列化"| B["先序遍历树输出数值并拼接为字符串"]
    B --> Z(["返回序列化结果"])
    A -->|"反序列化"| C["维护当前值域上下界 (lower, upper)"]
    C --> D{"队首数值落在区间内?"}
    D -->|"否"| E(["返回空节点"])
    D -->|"是"| F["弹出队首建节点并递归构造 (lower, val) 与 (val, upper)"]
    F --> G(["返回恢复后的 BST 根节点"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[449 Serialize and Deserialize BST.js](./449%20Serialize%20and%20Deserialize%20BST.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/serialize-and-deserialize-bst/description/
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
  const vals = [], stack = root ? [root] : [];
  while (stack.length) {
    const node = stack.pop();
    vals.push(node.val);
    if (node.right) stack.push(node.right);
    if (node.left) stack.push(node.left);
  }
  return vals.join(',');
};

/**
 * Decodes your encoded data to tree.
 *
 * @param {string} data
 * @return {TreeNode}
 */
var deserialize = function (data) {
  if (!data) return null;
  const vals = data.split(',').map(Number);
  const root = new TreeNode(vals[0]), stack = [root];
  for (let i = 1; i < vals.length; i++) {
    const node = new TreeNode(vals[i]);
    if (vals[i] < stack[stack.length - 1].val) stack[stack.length - 1].left = node;
    else {
      let parent = null;
      while (stack.length && stack[stack.length - 1].val < vals[i]) parent = stack.pop();
      parent.right = node;
    }
    stack.push(node);
  }
  return root;
};
```

### Go

> 源码：[449 Serialize and Deserialize BST.go](./449%20Serialize%20and%20Deserialize%20BST.go)

```go
// @desc see:https://leetcode.com/problems/serialize-and-deserialize-bst/description/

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
	data := &strings.Builder{}
	var dfs func(*TreeNode)
	dfs = func(root *TreeNode) {
		if root == nil {
			return
		}
		data.WriteString(strconv.Itoa(root.Val))
		data.WriteByte(' ')
		dfs(root.Left)
		dfs(root.Right)
	}
	dfs(root)
	return data.String()[0 : data.Len()-1]
}

// Deserializes your encoded data to tree.
func (this *Codec) deserialize(data string) *TreeNode {
	if data == "" {
		return nil
	}
	vals := strings.Split(data, " ")
	i := 0
	var dfs func(int, int) *TreeNode
	dfs = func(mi, mx int) *TreeNode {
		if i == len(vals) {
			return nil
		}
		x, _ := strconv.Atoi(vals[i])
		if x < mi || x > mx {
			return nil
		}
		i++
		root := &TreeNode{Val: x}
		root.Left = dfs(mi, x)
		root.Right = dfs(x, mx)
		return root
	}
	return dfs(math.MinInt64, math.MaxInt64)
}

/**
 * Your Codec object will be instantiated and called as such:
 * ser := Constructor()
 * deser := Constructor()
 * tree := ser.serialize(root)
 * ans := deser.deserialize(tree)
 * return ans
 */
```

### Rust

> 源码：[449 Serialize and Deserialize BST.rs](./449%20Serialize%20and%20Deserialize%20BST.rs)

```rust
// @desc see:https://leetcode.com/problems/serialize-and-deserialize-bst/description/

use std::cell::RefCell;
use std::iter::Peekable;
use std::rc::Rc;

pub struct Codec;

impl Codec {
    fn new() -> Self {
        Self
    }

    fn serialize_helper(root: Option<&RefCell<TreeNode>>, result: &mut Vec<u8>) {
        if let Some(node) = root {
            let node_ref = node.borrow();

            result.push((node_ref.val / 128) as _);
            result.push((node_ref.val % 128) as _);

            Self::serialize_helper(node_ref.left.as_deref(), result);
            Self::serialize_helper(node_ref.right.as_deref(), result);
        }
    }

    #[expect(clippy::unused_self, reason = "required")]
    fn serialize(&self, root: Option<Rc<RefCell<TreeNode>>>) -> String {
        let mut result = Vec::new();

        Self::serialize_helper(root.as_deref(), &mut result);

        String::from_utf8(result).unwrap()
    }

    fn deserialize_helper(
        data: &mut Peekable<impl Iterator<Item = i32>>,
        lower: i32,
        upper: i32,
    ) -> Option<Rc<RefCell<TreeNode>>> {
        data.peek()
            .filter(|&&val| val >= lower && val <= upper)
            .copied()
            .map(|val| {
                data.next();

                Rc::new(RefCell::new(TreeNode {
                    val,
                    left: Self::deserialize_helper(data, lower, val),
                    right: Self::deserialize_helper(data, val, upper),
                }))
            })
    }

    #[expect(clippy::unused_self, reason = "required")]
    fn deserialize(&self, data: String) -> Option<Rc<RefCell<TreeNode>>> {
        let mut iter = data
            .bytes()
            .zip(data.bytes().skip(1))
            .step_by(2)
            .map(|(high, low)| 128 * i32::from(high) + i32::from(low))
            .peekable();

        Self::deserialize_helper(&mut iter, i32::MIN, i32::MAX)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #449](https://leetcode.cn/problems/serialize-and-deserialize-bst/description/) · [LeetCode #449](https://leetcode.com/problems/serialize-and-deserialize-bst/description/)。
