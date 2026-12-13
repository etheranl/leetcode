# [2458. 移除子树后的二叉树高度 (Height of Binary Tree After Subtree Removal Queries)](https://leetcode.cn/problems/height-of-binary-tree-after-subtree-removal-queries/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`广度优先搜索`、`数组`、`二叉树`
>
> [力扣中文题面](https://leetcode.cn/problems/height-of-binary-tree-after-subtree-removal-queries/description/) · [LeetCode 英文题面](https://leetcode.com/problems/height-of-binary-tree-after-subtree-removal-queries/description/) | 源码：[JavaScript](./2458%20Height%20of%20Binary%20Tree%20After%20Subtree%20Removal%20Queries.js) · [Go](./2458%20Height%20of%20Binary%20Tree%20After%20Subtree%20Removal%20Queries.go) · [Rust](./2458%20Height%20of%20Binary%20Tree%20After%20Subtree%20Removal%20Queries.rs)

## 题目描述

<p>给你一棵 <strong>二叉树</strong> 的根节点 <code>root</code> ，树中有 <code>n</code> 个节点。每个节点都可以被分配一个从 <code>1</code> 到 <code>n</code> 且互不相同的值。另给你一个长度为 <code>m</code> 的数组 <code>queries</code> 。</p>

<p>你必须在树上执行 <code>m</code> 个 <strong>独立</strong> 的查询，其中第 <code>i</code> 个查询你需要执行以下操作：</p>

<ul>
	<li>从树中 <strong>移除</strong> 以 <code>queries[i]</code> 的值作为根节点的子树。题目所用测试用例保证 <code>queries[i]</code> <strong>不</strong> 等于根节点的值。</li>
</ul>

<p>返回一个长度为 <code>m</code> 的数组<em> </em><code>answer</code><em> </em>，其中<em> </em><code>answer[i]</code><em> </em>是执行第 <code>i</code> 个查询后树的高度。</p>

<p><strong>注意：</strong></p>

<ul>
	<li>查询之间是独立的，所以在每个查询执行后，树会回到其 <strong>初始</strong> 状态。</li>
	<li>树的高度是从根到树中某个节点的 <strong>最长简单路径中的边数</strong> 。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/binaryytreeedrawio-1.png" style="width: 495px; height: 281px;" /></p>

<pre>
<strong>输入：</strong>root = [1,3,4,2,null,6,5,null,null,null,null,null,7], queries = [4]
<strong>输出：</strong>[2]
<strong>解释：</strong>上图展示了从树中移除以 4 为根节点的子树。
树的高度是 2（路径为 1 -&gt; 3 -&gt; 2）。
</pre>

<p><strong>示例 2：</strong></p>

<p><img alt="" src="./images/binaryytreeedrawio-2.png" style="width: 301px; height: 284px;" /></p>

<pre>
<strong>输入：</strong>root = [5,8,9,2,1,3,7,4,6], queries = [3,2,4,8]
<strong>输出：</strong>[3,2,3,2]
<strong>解释：</strong>执行下述查询：
- 移除以 3 为根节点的子树。树的高度变为 3（路径为 5 -&gt; 8 -&gt; 2 -&gt; 4）。
- 移除以 2 为根节点的子树。树的高度变为 2（路径为 5 -&gt; 8 -&gt; 1）。
- 移除以 4 为根节点的子树。树的高度变为 3（路径为 5 -&gt; 8 -&gt; 2 -&gt; 6）。
- 移除以 8 为根节点的子树。树的高度变为 2（路径为 5 -&gt; 9 -&gt; 3）。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>树中节点的数目是 <code>n</code></li>
	<li><code>2 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= Node.val &lt;= n</code></li>
	<li>树中的所有值 <strong>互不相同</strong></li>
	<li><code>m == queries.length</code></li>
	<li><code>1 &lt;= m &lt;= min(n, 10<sup>4</sup>)</code></li>
	<li><code>1 &lt;= queries[i] &lt;= n</code></li>
	<li><code>queries[i] != root.val</code></li>
</ul>

## 解题思路（中文）

### 方法一：两次 DFS

> **思考**
>
> 每次删除一个非根子树后问树高， $n \le 10^5$、 $q \le 10^4$，不能每次重算。删去 $x$ 后的高度，是根到其他叶子的最长链，等于「经过 $x$ 的兄弟侧」与「祖先上其他分叉」的较大者。
>
> 第一次 DFS 记下每棵子树高度 $d$。第二次带着「删除当前点后的高度 $\textit{rest}$」下行：进入左子时， $\textit{rest}$ 与「当前深度 $+$ 右子高度」取大；右子对称。结果写入 $\textit{res}[\textit{val}]$。

我们先通过一次 DFS 遍历的深度，存放在哈希表 $d$ 中，其中 $d[x]$ 表示节点 $x$ 的深度。

然后我们设计一个函数 $\textit{dfs}(\textit{root}, \textit{depth}, \textit{rest})$，其中：

- $\textit{root}$ 表示当前节点；
- $\textit{depth}$ 表示当前节点的深度；
- $\textit{rest}$ 表示删除当前节点后，树的高度。

函数的计算逻辑如下：

如果节点为空，直接返回。否则，我们将 $\textit{depth}$ 加 $1$，然后将 $\textit{rest}$ 保存在 $\textit{res}$ 中。

接着递归遍历左右子树。

递归左子树前，我们计算从根节点到当前节点右子树最深节点的就，即 $\textit{depth}+d[\textit{root}.\textit{right}]$，然后将其与 $\textit{rest}$ 比较，取较大值作为左子树的 $\textit{rest}$。

递归右子树前，我们计算从根节点到当前节点左子树最深节点的就，即 $\textit{depth}+d[\textit{root}.\textit{left}]$，然后将其与 $\textit{rest}$ 比较，取较大值作为右子树的 $\textit{rest}$。

最后返回每个查询节点对应的结果值即可。

时间复杂度 $O(n+m)$，空间复杂度 $O(n)$。其中 $n$ 和 $m$ 分别是树的节点数和查询数。

## Solution Explanation (English)

### Solution 1: Two DFS Traversals

> **Thinking**
>
> Each query deletes a non-root subtree; $n\le 10^5$ and $q\le 10^4$ forbid recomputing the height. After removing $x$, the height is the longest root-to-leaf path that avoids $x$, i.e. the better of sibling-side depths and forks higher up.
>
> A first DFS stores subtree heights $d$. A second DFS carries $\textit{rest}$, the height if the current node is deleted: going left, $\textit{rest}$ competes with $\textit{depth}$ plus the right height (and symmetrically). Store the value in $\textit{res}[\textit{val}]$.

First, we perform a DFS traversal to determine the depth of each node, which we store in a hash table $d$, where $d[x]$ represents the depth of node $x$.

Then we design a function $\textit{dfs}(\textit{root}, \textit{depth}, \textit{rest})$, where:

- $\textit{root}$ represents the current node;
- $\textit{depth}$ represents the depth of the current node;
- $\textit{rest}$ represents the height of the tree after deleting the current node.

The function's computation logic is as follows:

If the node is null, return directly. Otherwise, we increment $\textit{depth}$ by $1$, and then store $\textit{rest}$ in $\textit{res}$.

Next, we recursively traverse the left and right subtrees.

Before recursing into the left subtree, we calculate the depth from the root node to the deepest node in the current node's right subtree, i.e., $\textit{depth}+d[\textit{root}.\textit{right}]$, and then compare it with $\textit{rest}$, taking the larger value as the $\textit{rest}$ for the left subtree.

Before recursing into the right subtree, we calculate the depth from the root node to the deepest node in the current node's left subtree, i.e., $\textit{depth}+d[\textit{root}.\textit{left}]$, and then compare it with $\textit{rest}$, taking the larger value as the $\textit{rest}$ for the right subtree.

Finally, we return the result values corresponding to each query node.

The time complexity is $O(n+m)$, and the space complexity is $O(n)$, where $n$ and $m$ are the number of nodes in the tree and the number of queries, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二叉树 root 与查询 queries"]) --> A["首次 DFS 自底向上计算各子树高度 d"]
    A --> B["二次 DFS 携带删去当前点后的树高 rest 下行"]
    B --> C["写入 res[node.val] = rest"]
    C --> D["进入左子时结合深度与右子高度更新 rest"]
    D --> E["进入右子时对称结合左子高度更新 rest"]
    E --> F["按 queries 查询 res 数组取值"]
    F --> Z(["返回每次查询后的树高数组"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2458 Height of Binary Tree After Subtree Removal Queries.js](./2458%20Height%20of%20Binary%20Tree%20After%20Subtree%20Removal%20Queries.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/height-of-binary-tree-after-subtree-removal-queries/description/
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
 * @param {number[]} queries
 * @return {number[]}
 */
function treeQueries(root, queries) {
    const ans = [];
    const levels = new Map();
    const valToLevel = new Map();

    const dfs = (node, level = 0) => {
        if (!node) return level - 1;

        const max = Math.max(dfs(node.left, level + 1), dfs(node.right, level + 1));

        if (!levels.has(level)) {
            levels.set(level, []);
        }
        levels.get(level)?.push([max, node.val]);
        valToLevel.set(node.val, level);

        return max;
    };

    dfs(root, 0);

    for (const [_, l] of levels) {
        l.sort(([a], [b]) => b - a);
    }

    for (const q of queries) {
        const level = valToLevel.get(q);
        const maxes = levels.get(level);

        if (maxes.length === 1) {
            ans.push(level - 1);
        } else {
            const [val0, max0, max1] = [maxes[0][1], maxes[0][0], maxes[1][0]];
            const max = val0 === q ? max1 : max0;
            ans.push(max);
        }
    }

    return ans;
}
```

### Go

> 源码：[2458 Height of Binary Tree After Subtree Removal Queries.go](./2458%20Height%20of%20Binary%20Tree%20After%20Subtree%20Removal%20Queries.go)

```go
// @desc see:https://leetcode.com/problems/height-of-binary-tree-after-subtree-removal-queries/description/

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */
func treeQueries(root *TreeNode, queries []int) (ans []int) {
	d := map[*TreeNode]int{}
	var f func(*TreeNode) int
	f = func(root *TreeNode) int {
		if root == nil {
			return 0
		}
		l, r := f(root.Left), f(root.Right)
		d[root] = 1 + max(l, r)
		return d[root]
	}
	f(root)
	res := make([]int, len(d)+1)
	var dfs func(*TreeNode, int, int)
	dfs = func(root *TreeNode, depth, rest int) {
		if root == nil {
			return
		}
		depth++
		res[root.Val] = rest
		dfs(root.Left, depth, max(rest, depth+d[root.Right]))
		dfs(root.Right, depth, max(rest, depth+d[root.Left]))
	}
	dfs(root, -1, 0)
	for _, v := range queries {
		ans = append(ans, res[v])
	}
	return
}
```

### Rust

> 源码：[2458 Height of Binary Tree After Subtree Removal Queries.rs](./2458%20Height%20of%20Binary%20Tree%20After%20Subtree%20Removal%20Queries.rs)

```rust
// @desc see:https://leetcode.com/problems/height-of-binary-tree-after-subtree-removal-queries/description/

// Definition for a binary tree node.
// #[derive(Debug, PartialEq, Eq)]
// pub struct TreeNode {
//   pub val: i32,
//   pub left: Option<Rc<RefCell<TreeNode>>>,
//   pub right: Option<Rc<RefCell<TreeNode>>>,
// }
//
// impl TreeNode {
//   #[inline]
//   pub fn new(val: i32) -> Self {
//     TreeNode {
//       val,
//       left: None,
//       right: None
//     }
//   }
// }
use std::cell::RefCell;
use std::rc::Rc;
impl Solution {
    pub fn tree_queries(root: Option<Rc<RefCell<TreeNode>>>, queries: Vec<i32>) -> Vec<i32> {
        vec![]
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [tan-wei/leetcode-rust](https://github.com/tan-wei/leetcode-rust)。
- 题目来源：[力扣中文 #2458](https://leetcode.cn/problems/height-of-binary-tree-after-subtree-removal-queries/description/) · [LeetCode #2458](https://leetcode.com/problems/height-of-binary-tree-after-subtree-removal-queries/description/)。
