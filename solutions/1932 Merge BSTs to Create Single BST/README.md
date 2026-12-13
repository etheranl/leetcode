# [1932. 合并多棵二叉搜索树 (Merge BSTs to Create Single BST)](https://leetcode.cn/problems/merge-bsts-to-create-single-bst/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`二叉搜索树`、`数组`、`哈希表`、`二叉树`
>
> [力扣中文题面](https://leetcode.cn/problems/merge-bsts-to-create-single-bst/description/) · [LeetCode 英文题面](https://leetcode.com/problems/merge-bsts-to-create-single-bst/description/) | 源码：[JavaScript](./1932%20Merge%20BSTs%20to%20Create%20Single%20BST.js) · [Go](./1932%20Merge%20BSTs%20to%20Create%20Single%20BST.go) · [Rust](./1932%20Merge%20BSTs%20to%20Create%20Single%20BST.rs)

## 题目描述

<p>给你 <code>n</code> 个 <strong>二叉搜索树的根节点</strong> ，存储在数组 <code>trees</code> 中（<strong>下标从 0 开始</strong>），对应 <code>n</code> 棵不同的二叉搜索树。<code>trees</code> 中的每棵二叉搜索树 <strong>最多有 3 个节点</strong> ，且不存在值相同的两个根节点。在一步操作中，将会完成下述步骤：</p>

<ul>
	<li>选择两个 <strong>不同的</strong> 下标 <code>i</code> 和 <code>j</code> ，要求满足在&nbsp;<code>trees[i]</code> 中的某个 <strong>叶节点</strong> 的值等于&nbsp;<code>trees[j]</code> 的 <strong>根节点的值</strong> 。</li>
	<li>用&nbsp;<code>trees[j]</code> 替换 <code>trees[i]</code> 中的那个叶节点。</li>
	<li>从 <code>trees</code> 中移除 <code>trees[j]</code> 。</li>
</ul>

<p>如果在执行 <code>n - 1</code> 次操作后，能形成一棵有效的二叉搜索树，则返回结果二叉树的 <strong>根节点</strong> ；如果无法构造一棵有效的二叉搜索树<em>，</em>返回<em> </em><code>null</code> 。</p>

<p>二叉搜索树是一种二叉树，且树中每个节点均满足下述属性：</p>

<ul>
	<li>任意节点的左子树中的值都 <strong>严格小于</strong>&nbsp;此节点的值。</li>
	<li>任意节点的右子树中的值都 <strong>严格大于</strong>&nbsp;此节点的值。</li>
</ul>

<p>叶节点是不含子节点的节点。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/d1.png" />
<pre>
<strong>输入：</strong>trees = [[2,1],[3,2,5],[5,4]]
<strong>输出：</strong>[3,2,5,1,null,4]
<strong>解释：</strong>
第一步操作中，选出 i=1 和 j=0 ，并将 trees[0] 合并到 trees[1] 中。
删除 trees[0] ，trees = [[3,2,5,1],[5,4]] 。
<img alt="" src="./images/diagram.png" />
在第二步操作中，选出 i=0 和 j=1 ，将 trees[1] 合并到 trees[0] 中。
删除 trees[1] ，trees = [[3,2,5,1,null,4]] 。
<img alt="" src="./images/diagram-2.png" />
结果树如上图所示，为一棵有效的二叉搜索树，所以返回该树的根节点。</pre>

<p><strong>示例 2：</strong></p>
<img alt="" src="./images/d2.png" />
<pre>
<strong>输入：</strong>trees = [[5,3,8],[3,2,6]]
<strong>输出：</strong>[]
<strong>解释：</strong>
选出 i=0 和 j=1 ，然后将 trees[1] 合并到 trees[0] 中。
删除 trees[1] ，trees = [[5,3,8,2,6]] 。
<img alt="" src="./images/diagram-3.png" />
结果树如上图所示。仅能执行一次有效的操作，但结果树不是一棵有效的二叉搜索树，所以返回 null 。
</pre>

<p><strong>示例 3：</strong></p>
<img alt="" src="./images/d3.png" />
<pre>
<strong>输入：</strong>trees = [[5,4],[3]]
<strong>输出：</strong>[]
<strong>解释：</strong>无法执行任何操作。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == trees.length</code></li>
	<li><code>1 &lt;= n &lt;= 5 * 10<sup>4</sup></code></li>
	<li>每棵树中节点数目在范围 <code>[1, 3]</code> 内。</li>
	<li>输入数据的每个节点可能有子节点但不存在子节点的子节点</li>
	<li><code>trees</code> 中不存在两棵树根节点值相同的情况。</li>
	<li>输入中的所有树都是 <strong>有效的二叉树搜索树</strong> 。</li>
	<li><code>1 &lt;= TreeNode.val &lt;= 5 * 10<sup>4</sup></code>.</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 每棵树至多三个结点，合并只能把一棵树的根接到另一棵的叶子上。 $n\le 5\times 10^4$，不能反复模拟所有配对。
>
> 叶子值若与某棵树的根相同，则该根必须接到此叶；最终只能剩下一棵根（其值不出现在任何叶子上）。按此唯一方式拼接后，再中序验证是否为 BST 且无重复。
>
> 用哈希把根值映射到树，遍历叶子完成挂接；若根不唯一、挂接失败或中序不严格递增，则返回空。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Each tree has at most three nodes and a merge attaches a root to a leaf. Trying all pairings is impossible for $n\le 5\times 10^4$.
>
> A leaf whose value equals some other root must receive that tree. Exactly one root should remain (its value is never a leaf). After that unique assembly we inorder-check a valid BST.
>
> A hash maps roots; we attach at matching leaves and reject if the root is not unique, an attach fails, or the inorder sequence is not strictly increasing.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入多棵小二叉搜索树 trees"]) --> A["哈希映射根值到树，并集合统计所有叶结点值"]
    A --> B["寻找唯一不在叶集合中的树根作为总根 root"]
    B --> C{"总根是否唯一存在?"}
    C -->|"否"| D(["返回空 null"])
    C -->|"是"| E["从总根 DFS 遇叶结点则拼接同值根树并移除该根"]
    E --> F{"是否用完所有树且中序严格递增?"}
    F -->|"是"| Z(["返回合并后的单棵 BST"])
    F -->|"否"| D
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1932 Merge BSTs to Create Single BST.js](./1932%20Merge%20BSTs%20to%20Create%20Single%20BST.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/merge-bsts-to-create-single-bst/description/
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
 * @param {TreeNode[]} trees
 * @return {TreeNode}
 */
var canMerge = function(trees) {
  const valueToTree = new Map();
  const leafValues = new Set();
  const inDegree = new Map();

  for (const tree of trees) {
    valueToTree.set(tree.val, tree);
    if (tree.left) leafValues.add(tree.left.val);
    if (tree.right) leafValues.add(tree.right.val);
  }

  let root = null;
  for (const tree of trees) {
    if (!leafValues.has(tree.val)) {
      if (root) return null;
      root = tree;
    }
    if (tree.left) inDegree.set(tree.left.val, (inDegree.get(tree.left.val) || 0) + 1);
    if (tree.right) inDegree.set(tree.right.val, (inDegree.get(tree.right.val) || 0) + 1);
  }

  if (!root) return null;

  const merged = mergeTrees(root, valueToTree, inDegree);
  if (!merged || valueToTree.size > 1 || !isValidBST(merged, -Infinity, Infinity)) {
    return null;
  }

  return merged;

  function mergeTrees(node, valueToTree, inDegree) {
    if (!node) return node;

    if (!node.left && !node.right && valueToTree.has(node.val) && inDegree.get(node.val) === 1) {
      const tree = valueToTree.get(node.val);
      if (tree === node) return node;
      valueToTree.delete(node.val);
      return mergeTrees(tree, valueToTree, inDegree);
    }

    node.left = mergeTrees(node.left, valueToTree, inDegree);
    node.right = mergeTrees(node.right, valueToTree, inDegree);
    return node;
  }

  function isValidBST(node, min, max) {
    if (!node) return true;
    if (node.val <= min || node.val >= max) return false;
    return isValidBST(node.left, min, node.val) && isValidBST(node.right, node.val, max);
  }
};
```

### Go

> 源码：[1932 Merge BSTs to Create Single BST.go](./1932%20Merge%20BSTs%20to%20Create%20Single%20BST.go)

```go
// @desc see:https://leetcode.com/problems/merge-bsts-to-create-single-bst/description/

import "math"

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */

func canMerge(trees []*TreeNode) *TreeNode {
	valueToTree := make(map[int]*TreeNode, len(trees))
	leafValues := make(map[int]bool)
	inDegree := make(map[int]int)

	for _, tree := range trees {
		valueToTree[tree.Val] = tree
		if tree.Left != nil {
			leafValues[tree.Left.Val] = true
		}
		if tree.Right != nil {
			leafValues[tree.Right.Val] = true
		}
	}

	var root *TreeNode
	for _, tree := range trees {
		if !leafValues[tree.Val] {
			if root != nil {
				return nil
			}
			root = tree
		}
		if tree.Left != nil {
			inDegree[tree.Left.Val]++
		}
		if tree.Right != nil {
			inDegree[tree.Right.Val]++
		}
	}

	if root == nil {
		return nil
	}

	var mergeTrees func(node *TreeNode) *TreeNode
	mergeTrees = func(node *TreeNode) *TreeNode {
		if node == nil {
			return nil
		}
		if node.Left == nil && node.Right == nil && valueToTree[node.Val] != nil && inDegree[node.Val] == 1 {
			tree := valueToTree[node.Val]
			if tree == node {
				return node
			}
			delete(valueToTree, node.Val)
			return mergeTrees(tree)
		}
		node.Left = mergeTrees(node.Left)
		node.Right = mergeTrees(node.Right)
		return node
	}

	var isValidBST func(node *TreeNode, mn, mx int) bool
	isValidBST = func(node *TreeNode, mn, mx int) bool {
		if node == nil {
			return true
		}
		if node.Val <= mn || node.Val >= mx {
			return false
		}
		return isValidBST(node.Left, mn, node.Val) && isValidBST(node.Right, node.Val, mx)
	}

	merged := mergeTrees(root)
	if merged == nil || len(valueToTree) > 1 || !isValidBST(merged, math.MinInt, math.MaxInt) {
		return nil
	}
	return merged
}
```

### Rust

> 源码：[1932 Merge BSTs to Create Single BST.rs](./1932%20Merge%20BSTs%20to%20Create%20Single%20BST.rs)

```rust
// @desc see:https://leetcode.com/problems/merge-bsts-to-create-single-bst/description/

use std::cell::RefCell;
use std::collections::{HashMap, HashSet, VecDeque};
use std::mem;
use std::rc::Rc;

impl Solution {
    fn validate_binary_tree_option(prev: i32, node: Option<&RefCell<TreeNode>>) -> Option<i32> {
        node.map_or(Some(prev), |node| Self::validate_binary_tree(prev, node))
    }

    fn validate_binary_tree(mut prev: i32, node: &RefCell<TreeNode>) -> Option<i32> {
        let node = node.borrow();
        let node = &*node;

        prev = Self::validate_binary_tree_option(prev, node.left.as_deref())?;

        if prev < node.val {
            Self::validate_binary_tree_option(node.val, node.right.as_deref())
        } else {
            None
        }
    }

    pub fn can_merge(trees: Vec<Option<Rc<RefCell<TreeNode>>>>) -> Option<Rc<RefCell<TreeNode>>> {
        let trees = trees.into_iter().flatten().collect::<Vec<_>>();
        let mut nodes = HashMap::new();
        let mut non_roots = HashSet::new();

        for tree in &trees {
            let tree_holder = tree.borrow();
            let tree_ref = &*tree_holder;

            for child in [&tree_ref.left, &tree_ref.right].into_iter().flatten() {
                if !non_roots.insert(child.borrow().val) {
                    return None;
                }
            }

            let tree_val = tree_ref.val;

            drop(tree_holder);

            nodes.insert(tree_val, Rc::clone(tree));
        }

        nodes
            .keys()
            .copied()
            .find(|key| !non_roots.contains(key))
            .and_then(|root_val| {
                let root = nodes.remove(&root_val).unwrap();
                let mut queue = VecDeque::from([Rc::clone(&root)]);

                loop {
                    for _ in 0..queue.len() {
                        let node = queue.pop_front().unwrap();
                        let mut node = node.borrow_mut();
                        let node = &mut *node;

                        for child in [&mut node.left, &mut node.right].into_iter().flatten() {
                            let child_val = child.borrow().val;

                            if let Some(real_child) = nodes.remove(&child_val) {
                                drop(mem::replace(child, Rc::clone(&real_child)));
                                queue.push_back(real_child);
                            }
                        }
                    }

                    if queue.is_empty() {
                        break;
                    }
                }

                if !nodes.is_empty() {
                    return None;
                }

                Self::validate_binary_tree(i32::MIN, &root).map(|_| root)
            })
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1932](https://leetcode.cn/problems/merge-bsts-to-create-single-bst/description/) · [LeetCode #1932](https://leetcode.com/problems/merge-bsts-to-create-single-bst/description/)。
