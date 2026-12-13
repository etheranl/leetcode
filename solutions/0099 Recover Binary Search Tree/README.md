# [99. 恢复二叉搜索树 (Recover Binary Search Tree)](https://leetcode.cn/problems/recover-binary-search-tree/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`二叉搜索树`、`二叉树`
>
> [力扣中文题面](https://leetcode.cn/problems/recover-binary-search-tree/description/) · [LeetCode 英文题面](https://leetcode.com/problems/recover-binary-search-tree/description/) | 源码：[JavaScript](./99%20Recover%20Binary%20Search%20Tree.js) · [Go](./99%20Recover%20Binary%20Search%20Tree.go) · [Rust](./99%20Recover%20Binary%20Search%20Tree.rs)

## 题目描述

<p>给你二叉搜索树的根节点 <code>root</code> ，该树中的 <strong>恰好</strong> 两个节点的值被错误地交换。<em>请在不改变其结构的情况下，恢复这棵树&nbsp;</em>。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/recover1.jpg" style="width: 300px;" />
<pre>
<strong>输入：</strong>root = [1,3,null,null,2]
<strong>输出：</strong>[3,1,null,null,2]
<strong>解释：</strong>3 不能是 1 的左孩子，因为 3 &gt; 1 。交换 1 和 3 使二叉搜索树有效。
</pre>

<p><strong>示例 2：</strong></p>
<img alt="" src="./images/recover2.jpg" style="height: 208px; width: 400px;" />
<pre>
<strong>输入：</strong>root = [3,1,4,null,null,2]
<strong>输出：</strong>[2,1,4,null,null,3]
<strong>解释：</strong>2 不能在 3 的右子树中，因为 2 &lt; 3 。交换 2 和 3 使二叉搜索树有效。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>树上节点的数目在范围 <code>[2, 1000]</code> 内</li>
	<li><code>-2<sup>31</sup> &lt;= Node.val &lt;= 2<sup>31</sup> - 1</code></li>
</ul>

<p>&nbsp;</p>

<p><strong>进阶：</strong>使用 <code>O(n)</code> 空间复杂度的解法很容易实现。你能想出一个只使用&nbsp;<code>O(1)</code> 空间的解决方案吗？</p>

## 解题思路（中文）

### 方法一：中序遍历

> **思考**
>
> 二叉搜索树的中序序列应严格递增。恰好两个结点被交换后，序列里会出现一处或两处逆序：相邻交换只有一处，不相邻则有两处（第一处逆序的前者、第二处逆序的后者）。
>
> 因此中序走一遍，记下这两处，最后交换它们的值即可，不必重建树。本题采用递归中序，空间为 $O(n)$ 的递归栈；进阶若要 $O(1)$ 空间，可改用 Morris 遍历。此处先保证错误结点被正确找出。

中序遍历二叉搜索树，得到的序列是递增的。如果有两个节点的值被错误地交换，那么中序遍历得到的序列中，一定会出现两个逆序对。我们用 `first` 和 `second` 分别记录这两个逆序对中较小值和较大值的节点，最后交换这两个节点的值即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是二叉搜索树的节点个数。

## Solution Explanation (English)

### Solution 1: In-order Traversal

> **Thinking**
>
> Inorder of a BST is strictly increasing. After swapping two nodes, the sequence has one or two inversions: adjacent swap yields one; non-adjacent yields two (the earlier node of the first inversion and the later node of the second).
>
> Walk inorder, record those two nodes, and swap their values. No need to rebuild the tree. This solution uses recursive inorder ($O(n)$ stack); Morris would meet the $O(1)$ follow-up. The point of this method is to identify the swapped pair.

In-order traversal of a binary search tree results in an increasing sequence. If two nodes' values are mistakenly swapped, there will definitely be two reverse pairs in the sequence obtained from the in-order traversal. We use `first` and `second` to record the smaller and larger values of these two reverse pairs, respectively. Finally, swapping the values of these two nodes will correct the mistake.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the number of nodes in the binary search tree.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入错误 BST 根节点 root"]) --> A["初始化 prev, first, second 为空"]
    A --> B["对树执行中序遍历访问节点 cur"]
    B --> C{"prev 非空且 prev.val 大于 cur.val?"}
    C -->|"是"| D["若 first 为空记 first=prev 并更新 second=cur"]
    C -->|"否"| E["更新 prev = cur 继续中序遍历"]
    D --> E
    E -->|"遍历结束"| F["交换 first.val 与 second.val"]
    F --> Z(["原地恢复二叉搜索树"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[99 Recover Binary Search Tree.js](./99%20Recover%20Binary%20Search%20Tree.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/recover-binary-search-tree/description/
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
 * @return {void} Do not return anything, modify root in-place instead.
 */
var recoverTree = function (root) {
  const stack = [];
  let first = null, second = null, prev = null, cur = root;
  while (cur || stack.length) {
    while (cur) {
      stack.push(cur);
      cur = cur.left;
    }
    cur = stack.pop();
    if (prev && prev.val > cur.val) {
      if (!first) first = prev;
      second = cur;
    }
    prev = cur;
    cur = cur.right;
  }
  [first.val, second.val] = [second.val, first.val];
};
```

### Go

> 源码：[99 Recover Binary Search Tree.go](./99%20Recover%20Binary%20Search%20Tree.go)

```go
// @desc see:https://leetcode.com/problems/recover-binary-search-tree/description/

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */
func recoverTree(root *TreeNode) {
	var prev, first, second *TreeNode
	var dfs func(*TreeNode)
	dfs = func(root *TreeNode) {
		if root == nil {
			return
		}
		dfs(root.Left)
		if prev != nil && prev.Val > root.Val {
			if first == nil {
				first = prev
			}
			second = root
		}
		prev = root
		dfs(root.Right)
	}
	dfs(root)
	first.Val, second.Val = second.Val, first.Val
}
```

### Rust

> 源码：[99 Recover Binary Search Tree.rs](./99%20Recover%20Binary%20Search%20Tree.rs)

```rust
// @desc see:https://leetcode.com/problems/recover-binary-search-tree/description/

use std::cell::RefCell;
use std::mem;
use std::rc::Rc;

enum State {
    Initial,
    GotPrev(Rc<RefCell<TreeNode>>, i32),
    GotFirst(Rc<RefCell<TreeNode>>, Rc<RefCell<TreeNode>>, i32),
    GotSecond(Rc<RefCell<TreeNode>>, Rc<RefCell<TreeNode>>),
}

impl Solution {
    #[expect(clippy::needless_pass_by_ref_mut, reason = "required")]
    pub fn recover_tree(root: &mut Option<Rc<RefCell<TreeNode>>>) {
        let mut state = State::Initial;
        let mut current = root.clone().unwrap();

        'outer: loop {
            let current_ref = current.borrow();

            if let Some(left) = &current_ref.left {
                let mut node = Rc::clone(left);

                loop {
                    let mut node_ref = node.borrow_mut();

                    if let Some(right) = node_ref.right.clone() {
                        if Rc::ptr_eq(&right, &current) {
                            node_ref.right = None;

                            break;
                        }

                        drop(node_ref);
                        node = right;
                    } else {
                        let left = Rc::clone(left);

                        drop(current_ref);

                        node_ref.right = Some(mem::replace(&mut current, left));

                        continue 'outer;
                    }
                }
            }

            let current_val = current_ref.val;
            let maybe_right = current_ref.right.clone();

            drop(current_ref);

            match state {
                State::Initial => state = State::GotPrev(current, current_val),
                State::GotPrev(previous, previous_val) => {
                    state = if current_val < previous_val {
                        State::GotFirst(previous, current, current_val)
                    } else {
                        State::GotPrev(current, current_val)
                    }
                }
                State::GotFirst(first_left, first_right, previous_val) => {
                    state = if current_val < previous_val {
                        State::GotSecond(first_left, current)
                    } else {
                        State::GotFirst(first_left, first_right, current_val)
                    }
                }
                State::GotSecond(..) => {}
            }

            if let Some(right) = maybe_right {
                current = right;
            } else {
                break;
            }
        }

        if let State::GotFirst(first, second, _) | State::GotSecond(first, second) = state {
            mem::swap(&mut first.borrow_mut().val, &mut second.borrow_mut().val);
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #99](https://leetcode.cn/problems/recover-binary-search-tree/description/) · [LeetCode #99](https://leetcode.com/problems/recover-binary-search-tree/description/)。
