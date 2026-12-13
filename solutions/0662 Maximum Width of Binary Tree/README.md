# [662. 二叉树最大宽度 (Maximum Width of Binary Tree)](https://leetcode.cn/problems/maximum-width-of-binary-tree/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`广度优先搜索`、`二叉树`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-width-of-binary-tree/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-width-of-binary-tree/description/) | 源码：[JavaScript](./662%20Maximum%20Width%20of%20Binary%20Tree.js) · [Go](./662%20Maximum%20Width%20of%20Binary%20Tree.go) · [Rust](./662%20Maximum%20Width%20of%20Binary%20Tree.rs)

## 题目描述

<p>给你一棵二叉树的根节点 <code>root</code> ，返回树的 <strong>最大宽度</strong> 。</p>

<p>树的 <strong>最大宽度</strong> 是所有层中最大的 <strong>宽度</strong> 。</p>

<div class="original__bRMd">
<div>
<p>每一层的 <strong>宽度</strong> 被定义为该层最左和最右的非空节点（即，两个端点）之间的长度。将这个二叉树视作与满二叉树结构相同，两端点间会出现一些延伸到这一层的 <code>null</code> 节点，这些 <code>null</code> 节点也计入长度。</p>

<p>题目数据保证答案将会在&nbsp; <strong>32 位</strong> 带符号整数范围内。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/width1-tree.jpg" style="width: 359px; height: 302px;" />
<pre>
<strong>输入：</strong>root = [1,3,2,5,3,null,9]
<strong>输出：</strong>4
<strong>解释：</strong>最大宽度出现在树的第 3 层，宽度为 4 (5,3,null,9) 。
</pre>

<p><strong>示例 2：</strong></p>
<img alt="" src="./images/maximum-width-of-binary-tree-v3.jpg" style="width: 442px; height: 422px;" />
<pre>
<strong>输入：</strong>root = [1,3,2,5,null,null,9,6,null,7]
<strong>输出：</strong>7
<strong>解释：</strong>最大宽度出现在树的第 4 层，宽度为 7 (6,null,null,null,null,null,7) 。
</pre>

<p><strong>示例 3：</strong></p>
<img alt="" src="./images/width3-tree.jpg" style="width: 289px; height: 299px;" />
<pre>
<strong>输入：</strong>root = [1,3,2,5]
<strong>输出：</strong>2
<strong>解释：</strong>最大宽度出现在树的第 2 层，宽度为 2 (3,2) 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>树中节点的数目范围是 <code>[1, 3000]</code></li>
	<li><code>-100 &lt;= Node.val &lt;= 100</code></li>
</ul>
</div>
</div>

## 解题思路（中文）

### 方法一：BFS

> **思考**
>
> 层宽定义为该层最左到最右编号之差加一，中间空位也算。只存节点无法看到空洞。
>
> 给根编号 $1$，左孩子 $i\ll 1$、右孩子 $i\ll 1|1$。BFS 一层内队尾编号减队首再加一，取全局最大。

对节点进行编号，初始根节点编号为 $1$。

对于一个编号为 `i` 的节点，它的左节点编号为 `i<<1`，右节点编号为 `i<<1|1`。

采用 BFS 进行层序遍历，求每层的宽度时，用该层的最大节点编号减去最小节点编号再加一即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是二叉树的节点数。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Width is the span between the leftmost and rightmost positions on a level, counting holes. Storing nodes alone hides those holes.
>
> Number the root $1$, left $i\ll 1$, right $i\ll 1|1$. In BFS the width is last index minus first plus one; keep the maximum.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二叉树根节点 root"]) --> A["将 (root, 1) 入队，初始化 ans = 0"]
    A --> B{"队列非空?"}
    B -->|"否"| Z(["返回最大宽度 ans"])
    B -->|"是"| C["取队首编号 L 与队尾编号 R，更新 ans = max(ans, R - L + 1)"]
    C --> D["遍历本层节点，将非空左右子以 (idx×2) 与 (idx×2+1) 入队"]
    D --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[662 Maximum Width of Binary Tree.js](./662%20Maximum%20Width%20of%20Binary%20Tree.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-width-of-binary-tree/description/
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
 * @return {number}
 */
var widthOfBinaryTree = function(root) {
  const queue = [[root, 0n]];
  let result = 0n;

  while (queue.length) {
    const total = queue.length;
    const levelStart = queue[0][1];
    let levelEnd;

    for (let i = 0; i < total; i++) {
      const [node, index] = queue.shift();
      levelEnd = index;
      if (node.left) queue.push([node.left, index * 2n]);
      if (node.right) queue.push([node.right, index * 2n + 1n]);
    }

    result = result > (levelEnd - levelStart + 1n)
      ? result
      : (levelEnd - levelStart + 1n);
  }

  return Number(result);
};
```

### Go

> 源码：[662 Maximum Width of Binary Tree.go](./662%20Maximum%20Width%20of%20Binary%20Tree.go)

```go
// @desc see:https://leetcode.com/problems/maximum-width-of-binary-tree/description/

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */
func widthOfBinaryTree(root *TreeNode) int {
	q := []pair{{root, 1}}
	ans := 0
	for len(q) > 0 {
		ans = max(ans, q[len(q)-1].i-q[0].i+1)
		for n := len(q); n > 0; n-- {
			p := q[0]
			q = q[1:]
			root = p.node
			if root.Left != nil {
				q = append(q, pair{root.Left, p.i << 1})
			}
			if root.Right != nil {
				q = append(q, pair{root.Right, p.i<<1 | 1})
			}
		}
	}
	return ans
}

type pair struct {
	node *TreeNode
	i    int
}
```

### Rust

> 源码：[662 Maximum Width of Binary Tree.rs](./662%20Maximum%20Width%20of%20Binary%20Tree.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-width-of-binary-tree/description/

use std::cell::RefCell;
use std::collections::VecDeque;
use std::rc::Rc;

impl Solution {
    pub fn width_of_binary_tree(root: Option<Rc<RefCell<TreeNode>>>) -> i32 {
        let mut queue = VecDeque::from([(0, root.unwrap())]);
        let mut result = 0;

        loop {
            result = result.max(queue.back().unwrap().0 - queue.front().unwrap().0);

            for _ in 0..queue.len() {
                let (position, node) = queue.pop_front().unwrap();
                let node = node.borrow();

                if let Some(left) = node.left.clone() {
                    queue.push_back((position << 1, left));
                }

                if let Some(right) = node.right.clone() {
                    queue.push_back(((position << 1) + 1, right));
                }
            }

            if queue.is_empty() {
                break;
            }
        }

        result + 1
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #662](https://leetcode.cn/problems/maximum-width-of-binary-tree/description/) · [LeetCode #662](https://leetcode.com/problems/maximum-width-of-binary-tree/description/)。
