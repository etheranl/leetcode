# [272. 最接近的二叉搜索树值 II (Closest Binary Search Tree Value II) 🔒](https://leetcode.cn/problems/closest-binary-search-tree-value-ii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`栈`、`树`、`深度优先搜索`、`二叉搜索树`、`双指针`、`二叉树`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/closest-binary-search-tree-value-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/closest-binary-search-tree-value-ii/description/) | 源码：[JavaScript](./272%20Closest%20Binary%20Search%20Tree%20Value%20II.js) · [Go](./272%20Closest%20Binary%20Search%20Tree%20Value%20II.go) · [Rust](./272%20Closest%20Binary%20Search%20Tree%20Value%20II.rs)

## 题目描述

<p>给定二叉搜索树的根&nbsp;<code>root</code>&nbsp;、一个目标值&nbsp;<code>target</code>&nbsp;和一个整数&nbsp;<code>k</code>&nbsp;，返回BST中最接近目标的 <code>k</code> 个值。你可以按 <strong>任意顺序</strong> 返回答案。</p>

<p>题目&nbsp;<strong>保证</strong>&nbsp;该二叉搜索树中只会存在一种&nbsp;k 个值集合最接近&nbsp;<code>target</code></p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img src="./images/closest1-1-tree.jpg" /></p>

<pre>
<strong>输入:</strong> root = [4,2,5,1,3]，目标值 = 3.714286，且 <em>k</em> = 2
<strong>输出:</strong> [4,3]</pre>

<p><strong>示例 2:</strong></p>

<pre>
<strong>输入:</strong> root = [1], target = 0.000000, k = 1
<strong>输出:</strong> [1]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>二叉树的节点总数为&nbsp;<code>n</code></li>
	<li><code>1 &lt;= k &lt;= n &lt;= 10<sup>4</sup></code></li>
	<li><code>0 &lt;= Node.val &lt;= 10<sup>9</sup></code></li>
	<li><code>-10<sup>9</sup>&nbsp;&lt;= target &lt;= 10<sup>9</sup></code></li>
</ul>

<p>&nbsp;</p>

<p><strong>进阶：</strong>假设该二叉搜索树是平衡的，请问您是否能在小于&nbsp;<code>O(n)</code>（&nbsp;<code>n = total nodes</code>&nbsp;）的时间复杂度内解决该问题呢？</p>

## 解题思路（中文）

### 方法一

> **思考**
>
> BST 中序为有序序列，与 $\textit{target}$ 最近的 $k$ 个数在该序列上构成一段窗口。维护长度为 $k$ 的队列，中序填入。
>
> 窗口已满且当前值不再更近时，右侧只会更远，可以剪枝返回。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> BST inorder is sorted, so the $k$ closest values form a window on that sequence. Fill a deque of size $k$ during inorder.
>
> Once the window is full and the current value is no closer, the right side only gets farther and we can stop.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 BST 根, target 与 k"]) --> A["初始化队列 q 维护最接近的 k 个值"]
    A --> B["中序遍历 BST 依次访问升序节点值 v"]
    B --> C{"队列长度 小于 k ?"}
    C -->|"是"| D["直接将 v 入队尾"]
    C -->|"否"| E{"v 比队首更接近 target ?"}
    E -->|"是"| F["弹出队首并将 v 入队尾"]
    E -->|"否"| Z(["后续值只会更远, 剪枝结束返回 q"])
    D --> B
    F --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[272 Closest Binary Search Tree Value II.js](./272%20Closest%20Binary%20Search%20Tree%20Value%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/closest-binary-search-tree-value-ii/description/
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
 * @param {number} k
 * @return {number[]}
 */
var closestKValues = function(root, target, k) {
  const values = [];

  inOrder(root);

  values.sort((a, b) => Math.abs(a - target) - Math.abs(b - target));
  return values.slice(0, k);

  function inOrder(node) {
    if (!node) return;
    inOrder(node.left);
    values.push(node.val);
    inOrder(node.right);
  }
};
```

### Go

> 源码：[272 Closest Binary Search Tree Value II.go](./272%20Closest%20Binary%20Search%20Tree%20Value%20II.go)

```go
// @desc see:https://leetcode.com/problems/closest-binary-search-tree-value-ii/description/

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */
func closestKValues(root *TreeNode, target float64, k int) []int {
	var ans []int
	var dfs func(root *TreeNode)
	dfs = func(root *TreeNode) {
		if root == nil {
			return
		}
		dfs(root.Left)
		if len(ans) < k {
			ans = append(ans, root.Val)
		} else {
			if math.Abs(float64(root.Val)-target) >= math.Abs(float64(ans[0])-target) {
				return
			}
			ans = ans[1:]
			ans = append(ans, root.Val)
		}
		dfs(root.Right)
	}
	dfs(root)
	return ans
}
```

### Rust

> 源码：[272 Closest Binary Search Tree Value II.rs](./272%20Closest%20Binary%20Search%20Tree%20Value%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/closest-binary-search-tree-value-ii/description/

use std::cell::RefCell;
use std::collections::VecDeque;
use std::rc::Rc;

impl Solution {
    pub fn closest_k_values(
        root: Option<Rc<RefCell<TreeNode>>>,
        target: f64,
        k: i32,
    ) -> Vec<i32> {
        fn dfs(
            node: &Option<Rc<RefCell<TreeNode>>>,
            target: f64,
            k: usize,
            ans: &mut VecDeque<i32>,
        ) {
            let Some(rc) = node else {
                return;
            };
            let n = rc.borrow();
            dfs(&n.left, target, k, ans);
            if ans.len() < k {
                ans.push_back(n.val);
            } else {
                if (n.val as f64 - target).abs() >= (ans[0] as f64 - target).abs() {
                    return;
                }
                ans.pop_front();
                ans.push_back(n.val);
            }
            dfs(&n.right, target, k, ans);
        }

        let mut ans = VecDeque::new();
        dfs(&root, target, k.max(0) as usize, &mut ans);
        ans.into()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #272](https://leetcode.cn/problems/closest-binary-search-tree-value-ii/description/) · [LeetCode #272](https://leetcode.com/problems/closest-binary-search-tree-value-ii/description/)。
