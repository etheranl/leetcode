# [270. 最接近的二叉搜索树值 (Closest Binary Search Tree Value) 🔒](https://leetcode.cn/problems/closest-binary-search-tree-value/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`二叉搜索树`、`二分查找`、`二叉树`
>
> [力扣中文题面](https://leetcode.cn/problems/closest-binary-search-tree-value/description/) · [LeetCode 英文题面](https://leetcode.com/problems/closest-binary-search-tree-value/description/) | 源码：[JavaScript](./270%20Closest%20Binary%20Search%20Tree%20Value.js) · [Go](./270%20Closest%20Binary%20Search%20Tree%20Value.go) · [Rust](./270%20Closest%20Binary%20Search%20Tree%20Value.rs)

## 题目描述

给你二叉搜索树的根节点 <code>root</code> 和一个目标值 <code>target</code> ，请在该二叉搜索树中找到最接近目标值 <code>target</code> 的数值。如果有多个答案，返回最小的那个。
<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>
<img alt="" src="./images/closest1-1-tree.jpg" style="width: 292px; height: 302px;" />
<pre>
<strong>输入：</strong>root = [4,2,5,1,3], target = 3.714286
<strong>输出：</strong>4
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>root = [1], target = 4.428571
<strong>输出：</strong>1
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>树中节点的数目在范围 <code>[1, 10<sup>4</sup>]</code> 内</li>
	<li><code>0 &lt;= Node.val &lt;= 10<sup>9</sup></code></li>
	<li><code>-10<sup>9</sup> &lt;= target &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：递归

> **思考**
>
> 不必遍历整棵 BST：与 $\textit{target}$ 比较后只走一侧。沿路更新与 $\textit{target}$ 更近（并列取较小）的答案。
>
> 递归沿左或右下行即可。

我们定义一个递归函数 $\textit{dfs}(\textit{node})$，表示从当前节点 $\textit{node}$ 开始，寻找最接近目标值 $\textit{target}$ 的节点。我们可以通过比较当前节点的值与目标值的差的绝对值，来更新答案，如果目标值小于当前节点的值，我们就递归地搜索左子树，否则我们递归地搜索右子树。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是二叉搜索树的节点数。

## Solution Explanation (English)

### Solution 1: Recursion

> **Thinking**
>
> We need not walk the whole BST: after comparing with $\textit{target}$ only one child can improve. Along the path we keep the closer value, breaking ties toward the smaller key.
>
> A recursion follows left or right accordingly.

We define a recursive function `dfs(node)`, which starts from the current node `node` and finds the node closest to the target value $\textit{target}$. We can update the answer by comparing the absolute difference between the current node's value and the target value. If the target value is less than the current node's value, we recursively search the left subtree; otherwise, we recursively search the right subtree.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the number of nodes in the binary search tree.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 BST 根与浮点数 target"]) --> A["初始化最优值 ans = root.val"]
    A --> B["对比当前节点与 ans 谁更接近 target 并更新"]
    B --> C{"target 小于 node.val ?"}
    C -->|"是"| D["递归或迭代走向左子节点"]
    C -->|"否"| E["递归或迭代走向右子节点"]
    D --> F{"下一节点非空?"}
    E --> F
    F -->|"是"| B
    F -->|"否"| Z(["返回最接近值 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[270 Closest Binary Search Tree Value.js](./270%20Closest%20Binary%20Search%20Tree%20Value.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/closest-binary-search-tree-value/description/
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
 * @param {number} target
 * @return {number}
 */
var closestValue = function (root, target) {
    let ans = 0;
    let diff = Infinity;

    const dfs = node => {
        if (!node) {
            return;
        }

        const nxt = Math.abs(target - node.val);
        if (nxt < diff || (nxt === diff && node.val < ans)) {
            diff = nxt;
            ans = node.val;
        }

        node = target < node.val ? node.left : node.right;
        dfs(node);
    };

    dfs(root);
    return ans;
};
```

### Go

> 源码：[270 Closest Binary Search Tree Value.go](./270%20Closest%20Binary%20Search%20Tree%20Value.go)

```go
// @desc see:https://leetcode.com/problems/closest-binary-search-tree-value/description/

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */
func closestValue(root *TreeNode, target float64) int {
	ans := root.Val
	diff := math.MaxFloat64
	var dfs func(*TreeNode)
	dfs = func(node *TreeNode) {
		if node == nil {
			return
		}
		nxt := math.Abs(float64(node.Val) - target)
		if nxt < diff || (nxt == diff && node.Val < ans) {
			diff = nxt
			ans = node.Val
		}
		if target < float64(node.Val) {
			dfs(node.Left)
		} else {
			dfs(node.Right)
		}
	}
	dfs(root)
	return ans
}
```

### Rust

> 源码：[270 Closest Binary Search Tree Value.rs](./270%20Closest%20Binary%20Search%20Tree%20Value.rs)

```rust
// @desc see:https://leetcode.com/problems/closest-binary-search-tree-value/description/

use std::cell::RefCell;
use std::rc::Rc;

impl Solution {
    pub fn closest_value(root: Option<Rc<RefCell<TreeNode>>>, target: f64) -> i32 {
        let mut ans = root.as_ref().map_or(0, |r| r.borrow().val);
        let mut diff = f64::MAX;
        let mut curr = root;
        while let Some(rc) = curr {
            let (val, next) = {
                let node = rc.borrow();
                let next = if target < node.val as f64 {
                    node.left.clone()
                } else {
                    node.right.clone()
                };
                (node.val, next)
            };
            let nxt = (val as f64 - target).abs();
            if nxt < diff || (nxt == diff && val < ans) {
                diff = nxt;
                ans = val;
            }
            curr = next;
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #270](https://leetcode.cn/problems/closest-binary-search-tree-value/description/) · [LeetCode #270](https://leetcode.com/problems/closest-binary-search-tree-value/description/)。
