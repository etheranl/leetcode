# [2096. 从二叉树一个节点到另一个节点每一步的方向 (Step-By-Step Directions From a Binary Tree Node to Another)](https://leetcode.cn/problems/step-by-step-directions-from-a-binary-tree-node-to-another/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`字符串`、`二叉树`、`最近公共祖先`
>
> [力扣中文题面](https://leetcode.cn/problems/step-by-step-directions-from-a-binary-tree-node-to-another/description/) · [LeetCode 英文题面](https://leetcode.com/problems/step-by-step-directions-from-a-binary-tree-node-to-another/description/) | 源码：[JavaScript](./2096%20Step-By-Step%20Directions%20From%20a%20Binary%20Tree%20Node%20to%20Another.js) · [Go](./2096%20Step-By-Step%20Directions%20From%20a%20Binary%20Tree%20Node%20to%20Another.go) · [Rust](./2096%20Step-By-Step%20Directions%20From%20a%20Binary%20Tree%20Node%20to%20Another.rs)

## 题目描述

<p>给你一棵 <strong>二叉树</strong>&nbsp;的根节点&nbsp;<code>root</code>&nbsp;，这棵二叉树总共有&nbsp;<code>n</code>&nbsp;个节点。每个节点的值为&nbsp;<code>1</code>&nbsp;到&nbsp;<code>n</code>&nbsp;中的一个整数，且互不相同。给你一个整数&nbsp;<code>startValue</code>&nbsp;，表示起点节点 <code>s</code>&nbsp;的值，和另一个不同的整数&nbsp;<code>destValue</code>&nbsp;，表示终点节点&nbsp;<code>t</code>&nbsp;的值。</p>

<p>请找到从节点&nbsp;<code>s</code>&nbsp;到节点 <code>t</code>&nbsp;的 <strong>最短路径</strong>&nbsp;，并以字符串的形式返回每一步的方向。每一步用 <strong>大写</strong>&nbsp;字母&nbsp;<code>'L'</code>&nbsp;，<code>'R'</code>&nbsp;和&nbsp;<code>'U'</code>&nbsp;分别表示一种方向：</p>

<ul>
	<li><code>'L'</code>&nbsp;表示从一个节点前往它的 <strong>左孩子</strong>&nbsp;节点。</li>
	<li><code>'R'</code>&nbsp;表示从一个节点前往它的 <strong>右孩子</strong>&nbsp;节点。</li>
	<li><code>'U'</code>&nbsp;表示从一个节点前往它的 <strong>父</strong>&nbsp;节点。</li>
</ul>

<p>请你返回从 <code>s</code>&nbsp;到 <code>t</code>&nbsp;<strong>最短路径</strong>&nbsp;每一步的方向。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/eg1.png" style="width: 214px; height: 163px;"></p>

<pre><b>输入：</b>root = [5,1,2,3,null,6,4], startValue = 3, destValue = 6
<b>输出：</b>"UURL"
<b>解释：</b>最短路径为：3 → 1 → 5 → 2 → 6 。
</pre>

<p><strong>示例 2：</strong></p>

<p><img alt="" src="./images/eg2.png" style="width: 74px; height: 102px;"></p>

<pre><b>输入：</b>root = [2,1], startValue = 2, destValue = 1
<b>输出：</b>"L"
<b>解释：</b>最短路径为：2 → 1 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>树中节点数目为&nbsp;<code>n</code>&nbsp;。</li>
	<li><code>2 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= Node.val &lt;= n</code></li>
	<li>树中所有节点的值 <strong>互不相同</strong>&nbsp;。</li>
	<li><code>1 &lt;= startValue, destValue &lt;= n</code></li>
	<li><code>startValue != destValue</code></li>
</ul>

## 解题思路（中文）

### 方法一：最近公共祖先 + DFS

> **思考**
>
> 从起点到终点的路径必经过 LCA。向上一律走 `U`，再沿 LCA 到终点的左右孩子走 `L`/`R`。 $n \le 10^5$，三次遍历可接受。
>
> 先求 LCA，再两次 DFS 记录从 LCA 到两端的方向串，把去程改成等长的 `U` 后拼接。

我们可以先找到节点 $\textit{startValue}$ 和 $\textit{destValue}$ 的最近公共祖先，记为 $\textit{node}$，然后分别从 $\textit{node}$ 出发，找到 $\textit{startValue}$ 和 $\textit{destValue}$ 的路径。那么从 $\textit{startValue}$ 到 $\textit{node}$ 的路径就是 $U$ 的个数，从 $\textit{node}$ 到 $\textit{destValue}$ 的路径就是 $\textit{path}$ 的路径，最后将这两个路径拼接起来即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为二叉树的节点数。

## Solution Explanation (English)

### Solution 1: Lowest Common Ancestor + DFS

> **Thinking**
>
> The unique path goes through the LCA. Upward edges become `U`; the descent uses `L`/`R`. Three tree walks are fine for $n \le 10^5$.
>
> Find the LCA, DFS both directions from it, replace the start path by `U`s, and concatenate.

We can first find the lowest common ancestor of nodes $\textit{startValue}$ and $\textit{destValue}$, denoted as $\textit{node}$. Then, starting from $\textit{node}$, we find the paths to $\textit{startValue}$ and $\textit{destValue}$ respectively. The path from $\textit{startValue}$ to $\textit{node}$ will consist of a number of $U$s, and the path from $\textit{node}$ to $\textit{destValue}$ will be the $\textit{path}$. Finally, we concatenate these two paths.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the number of nodes in the binary tree.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二叉树 root, startValue 与 destValue"]) --> A["递归求两目标节点的最近公共祖先 lca"]
    A --> B["从 lca 出发 DFS 记录到起点的路径长度 len1"]
    B --> C["从 lca 出发 DFS 记录到终点的 L/R 方向串 path2"]
    C --> D["生成 len1 个 U 字符并拼接 path2"]
    D --> Z(["返回完整方向字符串"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2096 Step-By-Step Directions From a Binary Tree Node to Another.js](./2096%20Step-By-Step%20Directions%20From%20a%20Binary%20Tree%20Node%20to%20Another.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/step-by-step-directions-from-a-binary-tree-node-to-another/description/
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
 * @param {number} startValue
 * @param {number} destValue
 * @return {string}
 */
var getDirections = function (root, startValue, destValue) {
    const lca = (node, p, q) => {
        if (node === null || [p, q].includes(node.val)) {
            return node;
        }
        const left = lca(node.left, p, q);
        const right = lca(node.right, p, q);

        return left && right ? node : (left ?? right);
    };

    const dfs = (node, x, path) => {
        if (node === null) {
            return false;
        }
        if (node.val === x) {
            return true;
        }
        path.push('L');
        if (dfs(node.left, x, path)) {
            return true;
        }
        path[path.length - 1] = 'R';
        if (dfs(node.right, x, path)) {
            return true;
        }
        path.pop();
        return false;
    };

    const node = lca(root, startValue, destValue);
    const pathToStart = [];
    const pathToDest = [];
    dfs(node, startValue, pathToStart);
    dfs(node, destValue, pathToDest);
    return 'U'.repeat(pathToStart.length) + pathToDest.join('');
};
```

### Go

> 源码：[2096 Step-By-Step Directions From a Binary Tree Node to Another.go](./2096%20Step-By-Step%20Directions%20From%20a%20Binary%20Tree%20Node%20to%20Another.go)

```go
// @desc see:https://leetcode.com/problems/step-by-step-directions-from-a-binary-tree-node-to-another/description/

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */
func getDirections(root *TreeNode, startValue int, destValue int) string {
	var lca func(node *TreeNode, p, q int) *TreeNode
	lca = func(node *TreeNode, p, q int) *TreeNode {
		if node == nil || node.Val == p || node.Val == q {
			return node
		}
		left := lca(node.Left, p, q)
		right := lca(node.Right, p, q)
		if left != nil && right != nil {
			return node
		}
		if left != nil {
			return left
		}
		return right
	}
	var dfs func(node *TreeNode, x int, path *[]byte) bool
	dfs = func(node *TreeNode, x int, path *[]byte) bool {
		if node == nil {
			return false
		}
		if node.Val == x {
			return true
		}
		*path = append(*path, 'L')
		if dfs(node.Left, x, path) {
			return true
		}
		(*path)[len(*path)-1] = 'R'
		if dfs(node.Right, x, path) {
			return true
		}
		*path = (*path)[:len(*path)-1]
		return false
	}

	node := lca(root, startValue, destValue)
	pathToStart := []byte{}
	pathToDest := []byte{}
	dfs(node, startValue, &pathToStart)
	dfs(node, destValue, &pathToDest)
	return string(bytes.Repeat([]byte{'U'}, len(pathToStart))) + string(pathToDest)
}
```

### Rust

> 源码：[2096 Step-By-Step Directions From a Binary Tree Node to Another.rs](./2096%20Step-By-Step%20Directions%20From%20a%20Binary%20Tree%20Node%20to%20Another.rs)

```rust
// @desc see:https://leetcode.com/problems/step-by-step-directions-from-a-binary-tree-node-to-another/description/

use std::cell::RefCell;
use std::ops::ControlFlow;
use std::rc::Rc;
use std::{iter, mem};

impl Solution {
    fn find_1(
        node: Option<&RefCell<TreeNode>>,
        path: &mut Vec<u8>,
        value: i32,
        target: &mut Vec<u8>,
    ) -> ControlFlow<()> {
        if let Some(node) = node {
            let node = node.borrow();
            let node = &*node;

            if node.val == value {
                mem::swap(path, target);

                return ControlFlow::Break(());
            }

            Self::find_1_children(node, path, value, target)?;
        }

        ControlFlow::Continue(())
    }

    fn find_1_children(node: &TreeNode, path: &mut Vec<u8>, value: i32, target: &mut Vec<u8>) -> ControlFlow<()> {
        path.push(b'L');
        Self::find_1(node.left.as_deref(), path, value, target)?;
        path.pop();

        path.push(b'R');
        Self::find_1(node.right.as_deref(), path, value, target)?;
        path.pop();

        ControlFlow::Continue(())
    }

    fn find_2(
        node: Option<&RefCell<TreeNode>>,
        path: &mut Vec<u8>,
        value_1: i32,
        target_1: &mut Vec<u8>,
        value_2: i32,
        target_2: &mut Vec<u8>,
    ) -> ControlFlow<()> {
        if let Some(node) = node {
            let node = node.borrow();
            let node = &*node;

            let (found, value, target) = if node.val == value_1 {
                (target_1, value_2, target_2)
            } else if node.val == value_2 {
                (target_2, value_1, target_1)
            } else {
                path.push(b'L');
                Self::find_2(node.left.as_deref(), path, value_1, target_1, value_2, target_2)?;
                path.pop();

                path.push(b'R');
                Self::find_2(node.right.as_deref(), path, value_1, target_1, value_2, target_2)?;
                path.pop();

                return ControlFlow::Continue(());
            };

            drop(mem::replace(found, path.clone()));

            Self::find_1_children(node, path, value, target)?;
        }

        ControlFlow::Continue(())
    }

    pub fn get_directions(root: Option<Rc<RefCell<TreeNode>>>, start_value: i32, dest_value: i32) -> String {
        let mut start_path = Vec::new();
        let mut dest_path = Vec::new();

        _ = Self::find_2(
            root.as_deref(),
            &mut Vec::new(),
            start_value,
            &mut start_path,
            dest_value,
            &mut dest_path,
        );

        let mut common_length = 0_usize;

        for (lhs, rhs) in start_path.iter().zip(&dest_path) {
            if lhs == rhs {
                common_length += 1;
            } else {
                break;
            }
        }

        dest_path.splice(..common_length, iter::repeat_n(b'U', start_path.len() - common_length));

        String::from_utf8(dest_path).unwrap()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2096](https://leetcode.cn/problems/step-by-step-directions-from-a-binary-tree-node-to-another/description/) · [LeetCode #2096](https://leetcode.com/problems/step-by-step-directions-from-a-binary-tree-node-to-another/description/)。
