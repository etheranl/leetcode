# [1609. 奇偶树 (Even Odd Tree)](https://leetcode.cn/problems/even-odd-tree/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`广度优先搜索`、`二叉树`
>
> [力扣中文题面](https://leetcode.cn/problems/even-odd-tree/description/) · [LeetCode 英文题面](https://leetcode.com/problems/even-odd-tree/description/) | 源码：[JavaScript](./1609%20Even%20Odd%20Tree.js) · [Go](./1609%20Even%20Odd%20Tree.go) · [Rust](./1609%20Even%20Odd%20Tree.rs)

## 题目描述

<p>如果一棵二叉树满足下述几个条件，则可以称为 <strong>奇偶树</strong> ：</p>

<ul>
	<li>二叉树根节点所在层下标为 <code>0</code> ，根的子节点所在层下标为 <code>1</code> ，根的孙节点所在层下标为 <code>2</code> ，依此类推。</li>
	<li><strong>偶数下标</strong> 层上的所有节点的值都是 <strong>奇</strong> 整数，从左到右按顺序 <strong>严格递增</strong></li>
	<li><strong>奇数下标</strong> 层上的所有节点的值都是 <strong>偶</strong> 整数，从左到右按顺序 <strong>严格递减</strong></li>
</ul>

<p>给你二叉树的根节点，如果二叉树为 <strong>奇偶树 </strong>，则返回 <code>true</code> ，否则返回 <code>false</code> 。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<p><strong><img alt="" src="./images/sample_1_1966.png" style="height: 229px; width: 362px;" /></strong></p>

<pre>
<strong>输入：</strong>root = [1,10,4,3,null,7,9,12,8,6,null,null,2]
<strong>输出：</strong>true
<strong>解释：</strong>每一层的节点值分别是：
0 层：[1]
1 层：[10,4]
2 层：[3,7,9]
3 层：[12,8,6,2]
由于 0 层和 2 层上的节点值都是奇数且严格递增，而 1 层和 3 层上的节点值都是偶数且严格递减，因此这是一棵奇偶树。
</pre>

<p><strong>示例 2：</strong></p>

<p><strong><img alt="" src="./images/sample_2_1966.png" style="height: 167px; width: 363px;" /></strong></p>

<pre>
<strong>输入：</strong>root = [5,4,2,3,3,7]
<strong>输出：</strong>false
<strong>解释：</strong>每一层的节点值分别是：
0 层：[5]
1 层：[4,2]
2 层：[3,3,7]
2 层上的节点值不满足严格递增的条件，所以这不是一棵奇偶树。
</pre>

<p><strong>示例 3：</strong></p>

<p><img alt="" src="./images/sample_1_333_1966.png" style="height: 167px; width: 363px;" /></p>

<pre>
<strong>输入：</strong>root = [5,9,1,3,5,7]
<strong>输出：</strong>false
<strong>解释：</strong>1 层上的节点值应为偶数。
</pre>

<p><strong>示例 4：</strong></p>

<pre>
<strong>输入：</strong>root = [1]
<strong>输出：</strong>true
</pre>

<p><strong>示例 5：</strong></p>

<pre>
<strong>输入：</strong>root = [11,8,6,1,3,9,11,30,20,18,16,12,10,4,2,17]
<strong>输出：</strong>true
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li>树中节点数在范围 <code>[1, 10<sup>5</sup>]</code> 内</li>
	<li><code>1 <= Node.val <= 10<sup>6</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：BFS

> **思考**
>
> 偶数层须为严格递增的奇数，奇数层须为严格递减的偶数，判断依赖「同一层从左到右的相邻值」。层序遍历恰好按层提供这一顺序。
>
> 结点可达 $10^5$，一次 BFS 即可，不必按层物化数组。
>
> 用队列分层，层内维护前驱 $\textit{prev}$ 与奇偶标志 $\textit{even}$，不满足奇偶或单调性则立即返回。

BFS 逐层遍历，每层按照奇偶性判断，每层的节点值都是偶数或奇数，且严格递增或递减。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是二叉树的节点数。

## Solution Explanation (English)

### Solution 1: BFS

> **Thinking**
>
> Even levels must be strictly increasing odds, odd levels strictly decreasing evens. That check needs left-to-right neighbors on one level, which BFS supplies.
>
> With up to $10^5$ nodes, a single BFS suffices; we need not materialize each level as an array.
>
> Process the queue by levels, keep the previous value $\textit{prev}$ and a parity flag $\textit{even}$, and reject as soon as parity or monotonicity fails.

BFS traverses level by level. Each level is judged by its parity. The node values at each level are either all even or all odd, and they are strictly increasing or decreasing.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the number of nodes in the binary tree.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二叉树根 root"]) --> A["根节点入队，初始化偶数层标志 even = true"]
    A --> B["按层遍历：设本层前驱 prev 初值，依次出队节点值 v"]
    B --> C{"满足本层奇偶性且严格单调（偶层递增奇/奇层递减偶）?"}
    C -->|"否"| D(["不满足奇偶树性质，返回 false"])
    C -->|"是"| E["更新 prev = v，将非空左右孩子入队"]
    E -->|"本层结束翻转 even"| A
    A -->|"队列为空"| Z(["全部层校验通过，返回 true"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1609 Even Odd Tree.js](./1609%20Even%20Odd%20Tree.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/even-odd-tree/description/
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
 * @return {boolean}
 */
var isEvenOddTree = function(root) {
  let queue = [root];
  let level = 0;

  while (queue.length) {
    const levelSize = queue.length;
    let prevValue = level % 2 === 0 ? -Infinity : Infinity;
    const newQueue = [];

    for (let i = 0; i < levelSize; i++) {
      const node = queue[i];
      const isEvenLevel = level % 2 === 0;
      const isOddValue = node.val % 2 === 1;

      if (isEvenLevel && (!isOddValue || node.val <= prevValue)) return false;
      if (!isEvenLevel && (isOddValue || node.val >= prevValue)) return false;

      prevValue = node.val;
      if (node.left) newQueue.push(node.left);
      if (node.right) newQueue.push(node.right);
    }

    queue = newQueue;
    level++;
  }

  return true;
};
```

### Go

> 源码：[1609 Even Odd Tree.go](./1609%20Even%20Odd%20Tree.go)

```go
// @desc see:https://leetcode.com/problems/even-odd-tree/description/

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */
func isEvenOddTree(root *TreeNode) bool {
	even := true
	q := []*TreeNode{root}
	for len(q) > 0 {
		var prev int = 1e7
		if even {
			prev = 0
		}
		for n := len(q); n > 0; n-- {
			root = q[0]
			q = q[1:]
			if even && (root.Val%2 == 0 || prev >= root.Val) {
				return false
			}
			if !even && (root.Val%2 == 1 || prev <= root.Val) {
				return false
			}
			prev = root.Val
			if root.Left != nil {
				q = append(q, root.Left)
			}
			if root.Right != nil {
				q = append(q, root.Right)
			}
		}
		even = !even
	}
	return true
}
```

### Rust

> 源码：[1609 Even Odd Tree.rs](./1609%20Even%20Odd%20Tree.rs)

```rust
// @desc see:https://leetcode.com/problems/even-odd-tree/description/

use std::cell::RefCell;
use std::collections::VecDeque;
use std::ops::ControlFlow;
use std::rc::Rc;

impl Solution {
    fn check(
        queue: &mut VecDeque<Rc<RefCell<TreeNode>>>,
        mut prev: i32,
        mut check: impl FnMut(i32, i32) -> bool,
    ) -> ControlFlow<bool> {
        for _ in 0..queue.len() {
            let parent = queue.pop_front().unwrap();
            let parent = parent.borrow();

            for child in [&parent.left, &parent.right].iter().copied().flatten() {
                let val = child.borrow().val;

                if check(prev, val) {
                    queue.push_back(Rc::clone(child));

                    prev = val;
                } else {
                    return ControlFlow::Break(false);
                }
            }
        }

        if queue.is_empty() {
            ControlFlow::Break(true)
        } else {
            ControlFlow::Continue(())
        }
    }

    pub fn is_even_odd_tree(root: Option<Rc<RefCell<TreeNode>>>) -> bool {
        let root = root.unwrap();

        if root.borrow().val & 1 == 0 {
            false
        } else {
            let mut queue = VecDeque::from([root]);

            loop {
                match Self::check(&mut queue, i32::MAX, |lhs, rhs| rhs & 1 == 0 && lhs > rhs) {
                    ControlFlow::Continue(()) => (),
                    ControlFlow::Break(result) => return result,
                }

                match Self::check(&mut queue, i32::MIN, |lhs, rhs| rhs & 1 != 0 && lhs < rhs) {
                    ControlFlow::Continue(()) => (),
                    ControlFlow::Break(result) => return result,
                }
            }
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1609](https://leetcode.cn/problems/even-odd-tree/description/) · [LeetCode #1609](https://leetcode.com/problems/even-odd-tree/description/)。
