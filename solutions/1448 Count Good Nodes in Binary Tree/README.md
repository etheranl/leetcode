# [1448. 统计二叉树中好节点的数目 (Count Good Nodes in Binary Tree)](https://leetcode.cn/problems/count-good-nodes-in-binary-tree/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`广度优先搜索`、`二叉树`
>
> [力扣中文题面](https://leetcode.cn/problems/count-good-nodes-in-binary-tree/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-good-nodes-in-binary-tree/description/) | 源码：[JavaScript](./1448%20Count%20Good%20Nodes%20in%20Binary%20Tree.js) · [Go](./1448%20Count%20Good%20Nodes%20in%20Binary%20Tree.go) · [Rust](./1448%20Count%20Good%20Nodes%20in%20Binary%20Tree.rs)

## 题目描述

<p>给你一棵根为&nbsp;<code>root</code>&nbsp;的二叉树，请你返回二叉树中好节点的数目。</p>

<p>「好节点」X 定义为：从根到该节点 X 所经过的节点中，没有任何节点的值大于 X 的值。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><strong><img alt="" src="./images/test_sample_1.png" style="height: 156px; width: 263px;"></strong></p>

<pre><strong>输入：</strong>root = [3,1,4,3,null,1,5]
<strong>输出：</strong>4
<strong>解释：</strong>图中蓝色节点为好节点。
根节点 (3) 永远是个好节点。
节点 4 -&gt; (3,4) 是路径中的最大值。
节点 5 -&gt; (3,4,5) 是路径中的最大值。
节点 3 -&gt; (3,1,3) 是路径中的最大值。</pre>

<p><strong>示例 2：</strong></p>

<p><strong><img alt="" src="./images/test_sample_2.png" style="height: 161px; width: 157px;"></strong></p>

<pre><strong>输入：</strong>root = [3,3,null,4,2]
<strong>输出：</strong>3
<strong>解释：</strong>节点 2 -&gt; (3, 3, 2) 不是好节点，因为 &quot;3&quot; 比它大。</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>root = [1]
<strong>输出：</strong>1
<strong>解释：</strong>根节点是好节点。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>二叉树中节点数目范围是&nbsp;<code>[1, 10^5]</code>&nbsp;。</li>
	<li>每个节点权值的范围是&nbsp;<code>[-10^4, 10^4]</code>&nbsp;。</li>
</ul>

## 解题思路（中文）

### 方法一：DFS

> **思考**
>
> 好节点要求根到该点路径上没有更大的值。 $n\le 10^5$，在 DFS 中下传路径最大值 $mx$，当前值不小于 $mx$ 则计数并更新 $mx$。

我们设计一个函数 $\textit{dfs}(\textit{root}, mx)$，表示从当前节点 $\textit{root}$ 开始搜索好节点，其中 $mx$ 表示从根节点到当前节点的路径（不包括当前节点）上的最大值。

函数 $\textit{dfs}(\textit{root}, mx)$ 的执行逻辑如下：

如果 $\textit{root}$ 为空，说明搜索结束，直接返回；

否则，我们判断 $\textit{root}.\textit{val}$ 与 $mx$ 的大小关系。如果 $mx \leq \textit{root}.\textit{val}$，说明 $\textit{root}$ 是好节点，答案加一，并且我们需要更新 $mx$ 的值为 $\textit{root}.\textit{val}$。

接下来，我们递归调用 $\textit{dfs}(\textit{root}.\textit{left}, mx)$ 和 $\textit{dfs}(\textit{root}.\textit{right}, mx)$。

在主函数中，我们调用 $\textit{dfs}(\textit{root}, -10^6)$，其中 $-10^6$ 表示负无穷，因为题目中说明了每个节点权值的范围是 $[-10^4, 10^4]$，所以 $-10^6$ 肯定是一个比所有节点权值都小的值，这样就能保证 $\textit{dfs}(\textit{root}, -10^6)$ 一定会把根节点 $\textit{root}$ 算作好节点。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是二叉树的节点数。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> A node is good if nothing larger appears on the path from the root. $n\le 10^5$. DFS carries the path maximum $mx$; count the node when its value is at least $mx$, then update $mx$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二叉树根节点 root"]) --> A["初始化好节点计数 ans = 0，调用 dfs(root, -∞)"]
    A --> B{"当前节点为空?"}
    B -->|"是"| C["直接回溯返回"]
    B -->|"否"| D{"node.val ≥ 路径最大值 mx?"}
    D -->|"是"| E["ans 加 1，更新 mx = node.val"]
    D -->|"否"| F["保持 mx 不变"]
    E --> G["递归搜索左子树与右子树"]
    F --> G
    G --> Z(["搜索结束返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1448 Count Good Nodes in Binary Tree.js](./1448%20Count%20Good%20Nodes%20in%20Binary%20Tree.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-good-nodes-in-binary-tree/description/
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
function goodNodes(root) {
    let ans = 0;
    const dfs = (root, mx)=>{
        if (!root) {
            return;
        }
        if (mx <= root.val) {
            ++ans;
            mx = root.val;
        }
        dfs(root.left, mx);
        dfs(root.right, mx);
    };
    dfs(root, -1e6);
    return ans;
}
```

### Go

> 源码：[1448 Count Good Nodes in Binary Tree.go](./1448%20Count%20Good%20Nodes%20in%20Binary%20Tree.go)

```go
// @desc see:https://leetcode.com/problems/count-good-nodes-in-binary-tree/description/

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */
func goodNodes(root *TreeNode) (ans int) {
	var dfs func(*TreeNode, int)
	dfs = func(root *TreeNode, mx int) {
		if root == nil {
			return
		}
		if mx <= root.Val {
			ans++
			mx = root.Val
		}
		dfs(root.Left, mx)
		dfs(root.Right, mx)
	}
	dfs(root, -10001)
	return
}
```

### Rust

> 源码：[1448 Count Good Nodes in Binary Tree.rs](./1448%20Count%20Good%20Nodes%20in%20Binary%20Tree.rs)

```rust
// @desc see:https://leetcode.com/problems/count-good-nodes-in-binary-tree/description/

use std::cell::RefCell;
use std::rc::Rc;

impl Solution {
    fn helper(node: Option<&RefCell<TreeNode>>, mut max: i32, good_count: &mut i32) {
        if let Some(node) = node.map(RefCell::borrow) {
            if max <= node.val {
                *good_count += 1;
                max = node.val;
            }

            Self::helper(node.left.as_deref(), max, good_count);
            Self::helper(node.right.as_deref(), max, good_count);
        }
    }

    pub fn good_nodes(root: Option<Rc<RefCell<TreeNode>>>) -> i32 {
        let mut result = 0;

        Self::helper(root.as_deref(), i32::MIN, &mut result);

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1448](https://leetcode.cn/problems/count-good-nodes-in-binary-tree/description/) · [LeetCode #1448](https://leetcode.com/problems/count-good-nodes-in-binary-tree/description/)。
