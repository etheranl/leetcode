# [1120. 子树的最大平均值 (Maximum Average Subtree) 🔒](https://leetcode.cn/problems/maximum-average-subtree/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`二叉树`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-average-subtree/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-average-subtree/description/) | 源码：[JavaScript](./1120%20Maximum%20Average%20Subtree.js) · [Go](./1120%20Maximum%20Average%20Subtree.go) · [Rust](./1120%20Maximum%20Average%20Subtree.rs)

## 题目描述

<p>给你一棵二叉树的根节点&nbsp;<code>root</code>，找出这棵树的 <strong>每一棵</strong> 子树的 <strong>平均值</strong> 中的 <strong>最大</strong> 值。</p>

<p>子树是树中的任意节点和它的所有后代构成的集合。</p>

<p>树的平均值是树中节点值的总和除以节点数。</p>

<p>&nbsp;</p>

<p><strong>示例：</strong></p>

<p><img alt="" src="./images/1308_example_1.png" style="height: 123px; width: 132px;"></p>

<pre><strong>输入：</strong>[5,6,1]
<strong>输出：</strong>6.00000
<strong>解释： </strong>
以 value = 5 的节点作为子树的根节点，得到的平均值为 (5 + 6 + 1) / 3 = 4。
以 value = 6 的节点作为子树的根节点，得到的平均值为 6 / 1 = 6。
以 value = 1 的节点作为子树的根节点，得到的平均值为 1 / 1 = 1。
所以答案取最大值 6。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ol>
	<li>树中的节点数介于&nbsp;<code>1</code> 到&nbsp;<code>5000</code>之间。</li>
	<li>每个节点的值介于&nbsp;<code>0</code> 到&nbsp;<code>100000</code>&nbsp;之间。</li>
	<li>如果结果与标准答案的误差不超过&nbsp;<code>10^-5</code>，那么该结果将被视为正确答案。</li>
</ol>

## 解题思路（中文）

### 方法一：递归

> **思考**
>
> 子树平均值依赖该子树的结点之和与结点数，二者都需自底向上汇总。若对每个结点再扫一遍子树，总时间达平方级。
>
> 一次后序 DFS 返回 $(\text{和}, \text{个数})$，当前结点的平均值即可当场更新全局答案，再把二者交给父结点。整棵树只遍历一次。

我们可以使用递归的方法，对于每个节点，计算以该节点为根的子树的节点和以及节点个数，然后计算平均值，与当前最大值比较，更新最大值。

因此，我们设计一个函数 $\textit{dfs}(\textit{root})$，表示以 $\textit{root}$ 为根的子树的节点和以及节点个数，返回值为一个长度为 $2$ 的数组，其中第一个元素表示节点和，第二个元素表示节点个数。

函数 $\textit{dfs}(\textit{root})$ 的递归过程如下：

- 如果 $\textit{root}$ 为空，返回 $[0, 0]$；
- 否则，计算 $\textit{root}$ 的左子树的节点和以及节点个数，记为 $[ls, \ln]$；计算 $\textit{root}$ 的右子树的节点和以及节点个数，记为 $[rs, rn]$。那么以 $\textit{root}$ 为根的子树的节点和为 $\textit{root}.\textit{val} + ls + rs$，节点个数为 $1 + \ln + rn$，计算平均值，与当前最大值比较，更新最大值；
- 返回 $[\textit{root}.\textit{val} + ls + rs, 1 + \ln + rn]$。

最后，返回最大值即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为二叉树的节点个数。

## Solution Explanation (English)

### Solution 1: Recursion

> **Thinking**
>
> A subtree average needs that subtree's sum and size, both aggregated bottom-up. Rescanning every subtree from each node would be quadratic.
>
> One post-order DFS returns $(\textit{sum},\textit{count})$. The current average updates a global answer, and both values are passed to the parent. The tree is visited once.

We can use a recursive method. For each node, we calculate the sum and count of the nodes in the subtree rooted at that node, then calculate the average, compare it with the current maximum, and update the maximum if necessary.

Therefore, we design a function `dfs(root)` that represents the sum and count of nodes in the subtree rooted at `root`. The return value is an array of length 2, where the first element represents the sum of nodes, and the second element represents the count of nodes.

The recursive process of the function `dfs(root)` is as follows:

- If `root` is null, return `[0, 0]`;
- Otherwise, calculate the sum and count of nodes in the left subtree of `root`, denoted as `[ls, ln]`; calculate the sum and count of nodes in the right subtree of `root`, denoted as `[rs, rn]`. The sum of nodes in the subtree rooted at `root` is `root.val + ls + rs`, and the count of nodes is `1 + ln + rn`. Calculate the average, compare it with the current maximum, and update the maximum if necessary;
- Return `[root.val + ls + rs, 1 + ln + rn]`.

Finally, return the maximum value.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the number of nodes in the binary tree.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二叉树 root"]) --> A["初始化全局最大平均值 ans = 0"]
    A --> B["后序递归 dfs(node)"]
    B --> C{"node 为空?"}
    C -->|"是"| D["返回和与个数均为 (0, 0)"]
    C -->|"否"| E["分别递归获取左、右子树的 (和, 个数)"]
    E --> F["汇总当前子树 sum 与 cnt，更新 ans = max(ans, sum / cnt)"]
    F --> G["向上返回当前子树的 (sum, cnt)"]
    G --> Z(["遍历结束后返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1120 Maximum Average Subtree.js](./1120%20Maximum%20Average%20Subtree.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-average-subtree/description/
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
var maximumAverageSubtree = function(root) {
  let maxAverage = 0;
  calculateSubtree(root);
  return maxAverage;

  function calculateSubtree(node) {
    if (!node) return [0, 0];

    const [leftSum, leftCount] = calculateSubtree(node.left);
    const [rightSum, rightCount] = calculateSubtree(node.right);
    const totalSum = leftSum + rightSum + node.val;
    const totalCount = leftCount + rightCount + 1;
    const currentAverage = totalSum / totalCount;

    maxAverage = Math.max(maxAverage, currentAverage);

    return [totalSum, totalCount];
  }
};
```

### Go

> 源码：[1120 Maximum Average Subtree.go](./1120%20Maximum%20Average%20Subtree.go)

```go
// @desc see:https://leetcode.com/problems/maximum-average-subtree/description/

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */
func maximumAverageSubtree(root *TreeNode) (ans float64) {
	var dfs func(*TreeNode) [2]int
	dfs = func(root *TreeNode) [2]int {
		if root == nil {
			return [2]int{}
		}
		l, r := dfs(root.Left), dfs(root.Right)
		s := root.Val + l[0] + r[0]
		n := 1 + l[1] + r[1]
		ans = math.Max(ans, float64(s)/float64(n))
		return [2]int{s, n}
	}
	dfs(root)
	return
}
```

### Rust

> 源码：[1120 Maximum Average Subtree.rs](./1120%20Maximum%20Average%20Subtree.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-average-subtree/description/

use std::cell::RefCell;
use std::rc::Rc;

impl Solution {
    pub fn maximum_average_subtree(root: Option<Rc<RefCell<TreeNode>>>) -> f64 {
        fn dfs(node: &Option<Rc<RefCell<TreeNode>>>, ans: &mut f64) -> (i64, i64) {
            let Some(rc) = node else { return (0, 0); };
            let n = rc.borrow();
            let (ls, ln) = dfs(&n.left, ans);
            let (rs, rn) = dfs(&n.right, ans);
            let sum = n.val as i64 + ls + rs;
            let cnt = 1 + ln + rn;
            *ans = ans.max(sum as f64 / cnt as f64);
            (sum, cnt)
        }

        let mut ans = 0.0f64;
        dfs(&root, &mut ans);
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #1120](https://leetcode.cn/problems/maximum-average-subtree/description/) · [LeetCode #1120](https://leetcode.com/problems/maximum-average-subtree/description/)。
