# [2265. 统计值等于子树平均值的节点数 (Count Nodes Equal to Average of Subtree)](https://leetcode.cn/problems/count-nodes-equal-to-average-of-subtree/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`二叉树`
>
> [力扣中文题面](https://leetcode.cn/problems/count-nodes-equal-to-average-of-subtree/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-nodes-equal-to-average-of-subtree/description/) | 源码：[JavaScript](./2265%20Count%20Nodes%20Equal%20to%20Average%20of%20Subtree.js) · [Go](./2265%20Count%20Nodes%20Equal%20to%20Average%20of%20Subtree.go) · [Rust](./2265%20Count%20Nodes%20Equal%20to%20Average%20of%20Subtree.rs)

## 题目描述

<p>给你一棵二叉树的根节点 <code>root</code> ，找出并返回满足要求的节点数，要求节点的值等于其 <strong>子树</strong> 中值的 <strong>平均值</strong> 。</p>

<p><strong>注意：</strong></p>

<ul>
	<li><code>n</code> 个元素的平均值可以由 <code>n</code> 个元素 <strong>求和</strong> 然后再除以 <code>n</code> ，并 <strong>向下舍入</strong> 到最近的整数。</li>
	<li><code>root</code> 的 <strong>子树</strong> 由 <code>root</code> 和它的所有后代组成。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>
<img src="./images/image-20220315203925-1.png" style="width: 300px; height: 212px;">
<pre><strong>输入：</strong>root = [4,8,5,0,1,null,6]
<strong>输出：</strong>5
<strong>解释：</strong>
对值为 4 的节点：子树的平均值 (4 + 8 + 5 + 0 + 1 + 6) / 6 = 24 / 6 = 4 。
对值为 5 的节点：子树的平均值 (5 + 6) / 2 = 11 / 2 = 5 。
对值为 0 的节点：子树的平均值 0 / 1 = 0 。
对值为 1 的节点：子树的平均值 1 / 1 = 1 。
对值为 6 的节点：子树的平均值 6 / 1 = 6 。
</pre>

<p><strong>示例 2：</strong></p>
<img src="./images/image-20220326133920-1.png" style="width: 80px; height: 76px;">
<pre><strong>输入：</strong>root = [1]
<strong>输出：</strong>1
<strong>解释：</strong>对值为 1 的节点：子树的平均值 1 / 1 = 1。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>树中节点数目在范围 <code>[1, 1000]</code> 内</li>
	<li><code>0 &lt;= Node.val &lt;= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一：DFS

> **思考**
>
> 统计子树平均值（向下取整）等于自身值的节点。 $n \le 10^3$，对每个节点再扫一遍子树会重复。一次后序遍历即可带回子树和与节点数。
>
> $\textit{dfs}$ 返回 $(s, n)$，当前节点的平均为 $\lfloor s/n \rfloor$，与 $\textit{root}.\textit{val}$ 比较后累加答案。空树返回 $(0,0)$。

我们设计一个函数 $\textit{dfs}$，它的作用是计算以当前节点为根的子树的和以及节点个数。

函数 $\textit{dfs}$ 的执行过程如下：

- 如果当前节点为空，返回 $(0, 0)$。
- 否则，我们递归计算左右子树的和以及节点个数，分别记为 $(ls, \ln)$ 和 $(rs, rn)$。那么，以当前节点为根的子树的和 $s$ 和节点个数 $n$ 分别为 $ls + rs + \textit{root}.\textit{val}$ 和 $\ln + rn + 1$。如果 $s / n = \textit{root}.\textit{val}$，则说明当前节点满足题目要求，我们将答案 $\textit{ans}$ 自增 $1$。
- 最后，函数 $\textit{dfs}$ 返回 $s$ 和 $n$。

我们初始化答案 $\textit{ans}$ 为 $0$，然后调用 $\textit{dfs}$ 函数，最后返回答案 $\textit{ans}$。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 表示二叉树的节点个数。

## Solution Explanation (English)

### Solution 1: DFS

> **Thinking**
>
> Count nodes whose value equals the floor average of their subtree. $n \le 10^3$ would allow a fresh scan per node, but that repeats work. One post-order walk can return the subtree sum and size.
>
> $\textit{dfs}$ returns $(s, n)$; compare $\lfloor s/n \rfloor$ with the node value and increment. A null tree returns $(0,0)$.

We design a function $\textit{dfs}$, which calculates the sum and the number of nodes of the subtree rooted at the current node.

The execution process of the function $\textit{dfs}$ is as follows:

- If the current node is null, return $(0, 0)$.
- Otherwise, we recursively calculate the sum and the number of nodes of the left and right subtrees, denoted as $(ls, \ln)$ and $(rs, rn)$, respectively. Then, the sum $s$ and the number of nodes $n$ of the subtree rooted at the current node are $ls + rs + \textit{root}.\textit{val}$ and $\ln + rn + 1$, respectively. If $s / n = \textit{root}.\textit{val}$, it means the current node meets the requirement of the problem, and we increment the answer $\textit{ans}$ by $1$.
- Finally, the function $\textit{dfs}$ returns $s$ and $n$.

We initialize the answer $\textit{ans}$ to $0$, then call the $\textit{dfs}$ function, and finally return the answer $\textit{ans}$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ represents the number of nodes in the binary tree.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二叉树根节点 root"]) --> A["后序遍历：空节点返回 (0, 0)"]
    A --> B["递归获取左右子树和与节点数"]
    B --> C["汇总当前子树和 s 与总点数 cnt"]
    C --> D{"floor(s / cnt) == root.val?"}
    D -->|"是"| E["答案计数加一"]
    D -->|"否"| F["向上层返回 (s, cnt)"]
    E --> F
    F --> Z(["遍历结束输出计数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2265 Count Nodes Equal to Average of Subtree.js](./2265%20Count%20Nodes%20Equal%20to%20Average%20of%20Subtree.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-nodes-equal-to-average-of-subtree/description/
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
function averageOfSubtree(root) {
    let ans = 0;
    const dfs = (root)=>{
        if (!root) {
            return [
                0,
                0
            ];
        }
        const [ls, ln] = dfs(root.left);
        const [rs, rn] = dfs(root.right);
        const s = ls + rs + root.val;
        const n = ln + rn + 1;
        if (Math.floor(s / n) === root.val) {
            ++ans;
        }
        return [
            s,
            n
        ];
    };
    dfs(root);
    return ans;
}
```

### Go

> 源码：[2265 Count Nodes Equal to Average of Subtree.go](./2265%20Count%20Nodes%20Equal%20to%20Average%20of%20Subtree.go)

```go
// @desc see:https://leetcode.com/problems/count-nodes-equal-to-average-of-subtree/description/

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */
func averageOfSubtree(root *TreeNode) (ans int) {
	var dfs func(root *TreeNode) (int, int)
	dfs = func(root *TreeNode) (int, int) {
		if root == nil {
			return 0, 0
		}
		ls, ln := dfs(root.Left)
		rs, rn := dfs(root.Right)
		s, n := ls+rs+root.Val, ln+rn+1
		if s/n == root.Val {
			ans++
		}
		return s, n
	}
	dfs(root)
	return
}
```

### Rust

> 源码：[2265 Count Nodes Equal to Average of Subtree.rs](./2265%20Count%20Nodes%20Equal%20to%20Average%20of%20Subtree.rs)

```rust
// @desc see:https://leetcode.com/problems/count-nodes-equal-to-average-of-subtree/description/

use std::cell::RefCell;
use std::rc::Rc;

impl Solution {
    fn helper(node: Option<&RefCell<TreeNode>>, result: &mut i32) -> (u32, u32) {
        node.map_or((0, 0), |node| {
            let node = node.borrow();
            let node = &*node;
            let value = node.val.cast_unsigned();
            let (left_count, left_sum) = Self::helper(node.left.as_deref(), result);
            let (right_count, right_sum) = Self::helper(node.right.as_deref(), result);
            let count = left_count + right_count + 1;
            let sum = left_sum + right_sum + value;

            *result += i32::from(value == sum / count);

            (count, sum)
        })
    }

    pub fn average_of_subtree(root: Option<Rc<RefCell<TreeNode>>>) -> i32 {
        let mut result = 0;

        Self::helper(root.as_deref(), &mut result);

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2265](https://leetcode.cn/problems/count-nodes-equal-to-average-of-subtree/description/) · [LeetCode #2265](https://leetcode.com/problems/count-nodes-equal-to-average-of-subtree/description/)。
