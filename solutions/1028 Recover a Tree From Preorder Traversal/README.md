# [1028. 从先序遍历还原二叉树 (Recover a Tree From Preorder Traversal)](https://leetcode.cn/problems/recover-a-tree-from-preorder-traversal/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`字符串`、`二叉树`
>
> [力扣中文题面](https://leetcode.cn/problems/recover-a-tree-from-preorder-traversal/description/) · [LeetCode 英文题面](https://leetcode.com/problems/recover-a-tree-from-preorder-traversal/description/) | 源码：[JavaScript](./1028%20Recover%20a%20Tree%20From%20Preorder%20Traversal.js) · [Go](./1028%20Recover%20a%20Tree%20From%20Preorder%20Traversal.go) · [Rust](./1028%20Recover%20a%20Tree%20From%20Preorder%20Traversal.rs)

## 题目描述

<p>我们从二叉树的根节点 <code>root</code>&nbsp;开始进行深度优先搜索。</p>

<p>在遍历中的每个节点处，我们输出&nbsp;<code>D</code>&nbsp;条短划线（其中&nbsp;<code>D</code>&nbsp;是该节点的深度），然后输出该节点的值。（<em>如果节点的深度为 <code>D</code>，则其直接子节点的深度为 <code>D + 1</code>。根节点的深度为 <code>0</code>）。</em></p>

<p>如果节点只有一个子节点，那么保证该子节点为左子节点。</p>

<p>给出遍历输出&nbsp;<code>S</code>，还原树并返回其根节点&nbsp;<code>root</code>。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><strong><img alt="" src="./images/recover-a-tree-from-preorder-traversal.png" style="height: 200px; width: 320px;"></strong></p>

<pre><strong>输入：</strong>&quot;1-2--3--4-5--6--7&quot;
<strong>输出：</strong>[1,2,5,3,4,6,7]
</pre>

<p><strong>示例 2：</strong></p>

<p><strong><img alt="" src="./images/screen-shot-2019-04-10-at-114101-pm.png" style="height: 250px; width: 256px;"></strong></p>

<pre><strong>输入：</strong>&quot;1-2--3---4-5--6---7&quot;
<strong>输出：</strong>[1,2,5,3,null,6,null,4,null,7]
</pre>

<p><strong>示例 3：</strong></p>

<p><img alt="" src="./images/screen-shot-2019-04-10-at-114955-pm.png" style="height: 250px; width: 276px;"></p>

<pre><strong>输入：</strong>&quot;1-401--349---90--88&quot;
<strong>输出：</strong>[1,401,null,349,88,90]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>原始树中的节点数介于 <code>1</code> 和 <code>1000</code> 之间。</li>
	<li>每个节点的值介于 <code>1</code> 和 <code>10 ^ 9</code> 之间。</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 先按深度把序列拆成节点再递归挂左右孩子可以得到树， $n\le 1000$ 可行，但要反复切分字符串。先序加上深度意味着：新节点的父结点是深度恰好比它小 $1$ 的最近节点，也就是当前栈中深度为 $d-1$ 的栈顶。
>
> 从左到右解析连续的 `-` 作为深度、数字作为权值；栈中节点深度等于其下标，新节点入栈前弹出所有深度不小于它的节点，再挂到新的栈顶左侧或右侧。
>
> 扫完后栈底即为根。实现里用栈大小表示深度，与序列中的短横线计数对齐。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Splitting the traversal by depth and recursively attaching children builds the tree for $n\le 1000$, but the string is carved many times. In a depth-annotated preorder the parent of a new node is the nearest node whose depth is one smaller — the stack top after popping deeper nodes.
>
> We parse runs of `-` as depth and digits as values. Before pushing, nodes whose depth is not smaller are popped; the new node becomes the left or right child of the new top.
>
> The bottom of the stack is the root. Stack size is used as the current depth, matching the dashes in the string.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入先序字符串 traversal"]) --> A["初始化节点栈 stk"]
    A --> B["扫描连续短横线得深度 d, 再读取节点数值 val"]
    B --> C{"栈长度 大于 d?"}
    C -->|"是"| D["弹出栈顶节点"]
    C -->|"否"| E["新建节点并挂到栈顶左空位或右子"]
    D --> C
    E --> F["将新节点压入 stk"]
    F --> B
    B -->|"扫描完毕"| Z(["返回栈底根节点 stk[0]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1028 Recover a Tree From Preorder Traversal.js](./1028%20Recover%20a%20Tree%20From%20Preorder%20Traversal.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/recover-a-tree-from-preorder-traversal/description/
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
 * @param {string} traversal
 * @return {TreeNode}
 */
function recoverFromPreorder(traversal) {
    const stack = [];
    let i = 0;

    while (i < traversal.length) {
        let depth = 0;
        while (i < traversal.length && traversal[i] === '-') {
            depth++;
            i++;
        }

        let num = 0;
        while (i < traversal.length && !Number.isNaN(+traversal[i])) {
            num = num * 10 + +traversal[i];
            i++;
        }

        // Create the new node
        const newNode = new TreeNode(num);

        while (stack.length > depth) {
            stack.pop();
        }

        if (stack.length > 0) {
            const i = stack.length - 1;
            if (stack[i].left === null) {
                stack[i].left = newNode;
            } else {
                stack[i].right = newNode;
            }
        }

        stack.push(newNode);
    }

    return stack.length ? stack[0] : null;
}
```

### Go

> 源码：[1028 Recover a Tree From Preorder Traversal.go](./1028%20Recover%20a%20Tree%20From%20Preorder%20Traversal.go)

```go
// @desc see:https://leetcode.com/problems/recover-a-tree-from-preorder-traversal/description/

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */
func recoverFromPreorder(traversal string) *TreeNode {
	var stack []*TreeNode
	i := 0
	for i < len(traversal) {
		depth := 0
		for i < len(traversal) && traversal[i] == '-' {
			depth++
			i++
		}
		num := 0
		for i < len(traversal) && traversal[i] >= '0' && traversal[i] <= '9' {
			num = num*10 + int(traversal[i]-'0')
			i++
		}
		newNode := &TreeNode{Val: num}
		for len(stack) > depth {
			stack = stack[:len(stack)-1]
		}
		if len(stack) > 0 {
			parent := stack[len(stack)-1]
			if parent.Left == nil {
				parent.Left = newNode
			} else {
				parent.Right = newNode
			}
		}
		stack = append(stack, newNode)
	}
	if len(stack) == 0 {
		return nil
	}
	return stack[0]
}
```

### Rust

> 源码：[1028 Recover a Tree From Preorder Traversal.rs](./1028%20Recover%20a%20Tree%20From%20Preorder%20Traversal.rs)

```rust
// @desc see:https://leetcode.com/problems/recover-a-tree-from-preorder-traversal/description/

use std::cell::RefCell;
use std::rc::Rc;

type Item = (u32, i32);

impl Solution {
    fn helper(input: &[Item], depth: u32) -> (Option<Rc<RefCell<TreeNode>>>, &[Item]) {
        if let Some((&(first_depth, val), rest)) = input.split_first()
            && first_depth == depth
        {
            let (left, rest) = Self::helper(rest, depth + 1);
            let (right, rest) = Self::helper(rest, depth + 1);

            return (Some(Rc::new(RefCell::new(TreeNode { val, left, right }))), rest);
        }

        (None, input)
    }

    pub fn recover_from_preorder(traversal: String) -> Option<Rc<RefCell<TreeNode>>> {
        let mut items = Vec::new();
        let mut traversal = traversal.as_bytes();

        while let Some(depth) = traversal.iter().position(|&c| c != b'-') {
            traversal = &traversal[depth..];

            let value_str_length = traversal.iter().position(|&c| c == b'-').unwrap_or(traversal.len());
            let (left, right) = traversal.split_at(value_str_length);
            let mut value = 0;

            for &c in left {
                value = value * 10 + i32::from(c - b'0');
            }

            items.push((depth as _, value));

            traversal = right;
        }

        Self::helper(&items, 0).0
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1028](https://leetcode.cn/problems/recover-a-tree-from-preorder-traversal/description/) · [LeetCode #1028](https://leetcode.com/problems/recover-a-tree-from-preorder-traversal/description/)。
