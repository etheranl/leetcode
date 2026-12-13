# [366. 寻找二叉树的叶子节点 (Find Leaves of Binary Tree) 🔒](https://leetcode.cn/problems/find-leaves-of-binary-tree/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`二叉树`、`树形 DP`
>
> [力扣中文题面](https://leetcode.cn/problems/find-leaves-of-binary-tree/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-leaves-of-binary-tree/description/) | 源码：[JavaScript](./366%20Find%20Leaves%20of%20Binary%20Tree.js) · [Go](./366%20Find%20Leaves%20of%20Binary%20Tree.go) · [Rust](./366%20Find%20Leaves%20of%20Binary%20Tree.rs)

## 题目描述

<p>给你一棵二叉树的 <code>root</code> 节点，请按照以下方式收集树的节点：</p>

<ul>
	<li>收集所有的叶子节点。</li>
	<li>移除所有的叶子节点。</li>
	<li>重复以上步骤，直到树为空。</li>
</ul>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>
<img alt="" src="./images/remleaves-tree.jpg" style="width: 500px; height: 215px;" />
<pre>
<strong>输入：</strong>root = [1,2,3,4,5]
<strong>输出：</strong>[[4,5,3],[2],[1]]
<strong>解释：</strong>
[[3,5,4],[2],[1]] 和 [[3,4,5],[2],[1]] 也被视作正确答案，因为每一层返回元素的顺序不影响结果。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>root = [1]
<strong>输出：</strong>[[1]]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>树中节点的数量在<code>[1, 100]</code>范围内。</li>
	<li><code>-100 &lt;= Node.val &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：DFS

> **思考**
>
> 反复摘掉当前叶子，按摘取轮次分组。模拟删除需多次遍历。结点被摘的轮次等于它到叶子的高度。
>
> 后序求高度 $h=\max(\text{左},\text{右})$，把结点放入 $\textit{ans}[h]$，返回 $h+1$。同一高度在同一轮被摘。

我们可以使用深度优先搜索的方法，递归遍历二叉树，将每个节点的高度作为索引，将节点的值添加到对应索引的数组中。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为二叉树的节点个数。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Repeatedly strip current leaves and group by round. Simulating deletions walks the tree many times. A node’s round is its height from a leaf.
>
> Postorder height $h=\max(\textit{left},\textit{right})$ places the node in $\textit{ans}[h]$ and returns $h+1$. Equal heights fall in the same round.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二叉树根节点 root"]) --> A["调用后序 DFS 遍历树节点"]
    A --> B{"当前节点为空?"}
    B -->|"是"| C["向上返回高度 0"]
    B -->|"否"| D["递归获取左、右子树高度 l 与 r"]
    D --> E["计算当前节点高度 h = max(l, r)"]
    E --> F["将节点值存入 ans[h] 并返回 h + 1"]
    F --> Z(["遍历结束返回分层结果 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[366 Find Leaves of Binary Tree.js](./366%20Find%20Leaves%20of%20Binary%20Tree.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-leaves-of-binary-tree/description/
 */

function findLeaves(root) {
    const ans = [];
    const dfs = (root)=>{
        if (root === null) {
            return 0;
        }
        const l = dfs(root.left);
        const r = dfs(root.right);
        const h = Math.max(l, r);
        if (ans.length === h) {
            ans.push([]);
        }
        ans[h].push(root.val);
        return h + 1;
    };
    dfs(root);
    return ans;
}
```

### Go

> 源码：[366 Find Leaves of Binary Tree.go](./366%20Find%20Leaves%20of%20Binary%20Tree.go)

```go
// @desc see:https://leetcode.com/problems/find-leaves-of-binary-tree/description/

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */
func findLeaves(root *TreeNode) (ans [][]int) {
	var dfs func(*TreeNode) int
	dfs = func(root *TreeNode) int {
		if root == nil {
			return 0
		}
		l, r := dfs(root.Left), dfs(root.Right)
		h := max(l, r)
		if len(ans) == h {
			ans = append(ans, []int{})
		}
		ans[h] = append(ans[h], root.Val)
		return h + 1
	}
	dfs(root)
	return
}
```

### Rust

> 源码：[366 Find Leaves of Binary Tree.rs](./366%20Find%20Leaves%20of%20Binary%20Tree.rs)

```rust
// @desc see:https://leetcode.com/problems/find-leaves-of-binary-tree/description/

use std::cell::RefCell;
use std::rc::Rc;

impl Solution {
    pub fn find_leaves(root: Option<Rc<RefCell<TreeNode>>>) -> Vec<Vec<i32>> {
        fn dfs(node: &Option<Rc<RefCell<TreeNode>>>, ans: &mut Vec<Vec<i32>>) -> usize {
            let Some(rc) = node else {
                return 0;
            };
            let n = rc.borrow();
            let l = dfs(&n.left, ans);
            let r = dfs(&n.right, ans);
            let h = l.max(r);
            if ans.len() == h {
                ans.push(Vec::new());
            }
            ans[h].push(n.val);
            h + 1
        }

        let mut ans = Vec::new();
        dfs(&root, &mut ans);
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #366](https://leetcode.cn/problems/find-leaves-of-binary-tree/description/) · [LeetCode #366](https://leetcode.com/problems/find-leaves-of-binary-tree/description/)。
