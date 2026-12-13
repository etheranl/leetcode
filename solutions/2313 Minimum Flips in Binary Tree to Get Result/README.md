# [2313. 二叉树中得到结果所需的最少翻转次数 (Minimum Flips in Binary Tree to Get Result) 🔒](https://leetcode.cn/problems/minimum-flips-in-binary-tree-to-get-result/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`动态规划`、`二叉树`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-flips-in-binary-tree-to-get-result/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-flips-in-binary-tree-to-get-result/description/) | 源码：[JavaScript](./2313%20Minimum%20Flips%20in%20Binary%20Tree%20to%20Get%20Result.js) · [Go](./2313%20Minimum%20Flips%20in%20Binary%20Tree%20to%20Get%20Result.go) · [Rust](./2313%20Minimum%20Flips%20in%20Binary%20Tree%20to%20Get%20Result.rs)

## 题目描述

<p>给定<strong>二叉树</strong>的根 <code>root</code>，具有以下属性:</p>

<ul>
	<li><strong>叶节点&nbsp;</strong>的值为 <code>0</code> 或 <code>1</code>，分别表示 <code>false</code> 和 <code>true</code>。</li>
	<li><strong>非叶节点</strong>的值为 <code>2</code>、<code>3</code>、<code>4</code>、<code>5</code>，分别表示布尔运算&nbsp;<code>OR</code>,&nbsp;<code>AND</code>,&nbsp;<code>XOR</code>,&nbsp;<code>NOT</code>。</li>
</ul>

<p>您还将得到一个布尔型&nbsp;<code>result</code>，这是 <code>root</code>&nbsp;节点的期望&nbsp;<strong>评价</strong><strong>&nbsp;</strong>结果。</p>

<p data-group="1-1">对节点的评价计算如下:</p>

<ul>
	<li>如果节点是叶节点，则评价是节点的&nbsp;<strong>值</strong>，即 <code>true</code> 或&nbsp;<code>false</code>.</li>
	<li>否则, 将其值的布尔运算应用于子节点的&nbsp;<strong>评价</strong>，该节点的&nbsp;<strong>评价&nbsp;</strong>即为布尔运算后的结果。</li>
</ul>

<p>在一个操作中，您可以&nbsp;<strong>翻转&nbsp;</strong>一个叶节点，这将导致一个 <code>false</code>&nbsp;节点变为 <code>true</code>&nbsp;节点，一个 <code>true</code>&nbsp;节点变为 <code>false</code>&nbsp;节点。</p>

<p>返回<em>需要执行的最小操作数，以使 </em><code>root</code><em>&nbsp;的</em><em>评价得到&nbsp;</em><code>result</code>。可以证明，总有办法达到 <code>result</code>。</p>

<p data-group="1-1"><strong>叶节点&nbsp;</strong>是没有子节点的节点。</p>

<p>注意: <code>NOT</code> 节点只有左孩子或只有右孩子，但其他非叶节点同时拥有左孩子和右孩子。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1:</strong></p>
<img alt="" src="./images/operationstree.png" style="width: 500px; height: 179px;" />
<pre>
<strong>输入:</strong> root = [3,5,4,2,null,1,1,1,0], result = true
<strong>输出:</strong> 2
<strong>解释:</strong>
可以证明，至少需要翻转 2 个节点才能使树的 root 评价为 true。上面的图显示了实现这一目标的一种方法。
</pre>

<p><strong class="example">示例 2:</strong></p>

<pre>
<strong>输入:</strong> root = [0], result = false
<strong>输出:</strong> 0
<strong>解释:</strong>
树的 root 的评价已经为 false，所以 0 个节点必须翻转。
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li>树中的节点数在 <code>[1, 10<sup>5</sup>]</code>&nbsp;范围内。</li>
	<li><code>0 &lt;= Node.val &lt;= 5</code></li>
	<li><code>OR</code>, <code>AND</code>, <code>XOR</code>&nbsp;节点有&nbsp;<code>2</code> 个子节点。</li>
	<li><code>NOT</code> 只有一个&nbsp;<code>1</code> 子节点。</li>
	<li>叶节点的值为 <code>0</code> 或&nbsp;<code>1</code>.</li>
	<li>非叶节点的值为<code>2</code>, <code>3</code>, <code>4</code>,&nbsp;<code>5</code>.</li>
</ul>

## 解题思路（中文）

### 方法一：树形 DP + 分情况讨论

> **思考**
>
> 每个叶子可翻 $0/1$，内部结点是逻辑运算。对每个叶子尝试翻转再求值，状态数为指数级，树至多上千结点时不可行。
>
> 一棵子树对答案的贡献只体现为把它算成假或真的最少翻转。自底向上返回二元组：代价做成 $\textit{false}$ 与做成 $\textit{true}$。按结点类型（叶、 $\textit{OR}$、 $\textit{AND}$、 $\textit{XOR}$、 $\textit{NOT}$）组合左右儿子的四种或两种情形，根上取目标真值对应的那一维。

我们定义一个函数 $\textit{dfs}(\textit{root})$，它的返回值是一个长度为 $2$ 的数组，其中第一个表示将 $\textit{root}$ 节点的值变成 `false` 所需要的最少翻转次数，第二个表示将 $\textit{root}$ 节点的值变成 `true` 所需要的最少翻转次数。那么答案为 $\textit{dfs}(\textit{root})[\textit{result}]$。

函数 $\textit{dfs}(\textit{root})$ 的实现如下：

如果 $\textit{root}$ 为空，那么返回 $[+\infty, +\infty]$。

否则，我们记 $\textit{root}$ 的值为 $x$，左子树的返回值为 $l$，右子树的返回值为 $r$，然后分情况讨论：

- 如果 $x \in \{0, 1\}$，那么返回 $[x, x \oplus 1]$。
- 如果 $x = 2$，即布尔运算符是 $\textit{OR}$，为了使 $\textit{root}$ 的值为 `false`，我们需要将左右子树的值都变成 `false`，因此返回值的第一个元素为 $l[0] + r[0]$；为了使 $\textit{root}$ 的值为 `true`，我们需要将左右子树的值中至少有一个变成 `true`，因此返回值的第二个元素为 $\min(l[0] + r[1], l[1] + r[0], l[1] + r[1])$。
- 如果 $x = 3$，即布尔运算符是 $\textit{AND}$，为了使 $\textit{root}$ 的值为 `false`，我们需要将左右子树的值中至少有一个变成 `false`，因此返回值的第一个元素为 $\min(l[0] + r[0], l[0] + r[1], l[1] + r[0])$；为了使 $\textit{root}$ 的值为 `true`，我们需要将左右子树的值都变成 `true`，因此返回值的第二个元素为 $l[1] + r[1]$。
- 如果 $x = 4$，即布尔运算符是 $\textit{XOR}$，为了使 $\textit{root}$ 的值为 `false`，我们需要将左右子树的值同为 `false` 或同为 `true`，因此返回值的第一个元素为 $\min(l[0] + r[0], l[1] + r[1])$；为了使 $\textit{root}$ 的值为 `true`，我们需要将左右子树的值不同，因此返回值的第二个元素为 $\min(l[0] + r[1], l[1] + r[0])$。
- 如果 $x = 5$，即布尔运算符是 $\textit{NOT}$，为了使 $\textit{root}$ 的值为 `false`，我们需要将左右子树的值中至少有一个变成 `true`，因此返回值的第一个元素为 $\min(l[1], r[1])$；为了使 $\textit{root}$ 的值为 `true`，我们需要将左右子树的值中至少有一个变成 `false`，因此返回值的第二个元素为 $\min(l[0], r[0])$。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是二叉树的节点数。

## Solution Explanation (English)

### Solution 1: Tree DP + Case Analysis

> **Thinking**
>
> Leaves may flip between $0$ and $1$; inner nodes are Boolean operators. Trying flips on every leaf is exponential and fails on trees with up to a thousand nodes.
>
> A subtree matters only through the min flips to make it false or true. Return that pair from the bottom up. Combine children according to the node type (leaf, $\textit{OR}$, $\textit{AND}$, $\textit{XOR}$, $\textit{NOT}$), then take the coordinate that matches the required root value.

We define a function $\textit{dfs}(\textit{root})$, which returns an array of length 2. The first element represents the minimum number of flips needed to change the value of the $\textit{root}$ node to `false`, and the second element represents the minimum number of flips needed to change the value of the $\textit{root}$ node to `true`. The answer is $\textit{dfs}(\textit{root})[\textit{result}]$.

The implementation of the function $\textit{dfs}(\textit{root})$ is as follows:

If $\textit{root}$ is null, return $[+\infty, +\infty]$.

Otherwise, let $x$ be the value of $\textit{root}$, $l$ be the return value of the left subtree, and $r$ be the return value of the right subtree. Then we discuss the following cases:

- If $x \in \{0, 1\}$, return $[x, x \oplus 1]$.
- If $x = 2$, which means the boolean operator is $\textit{OR}$, to make the value of $\textit{root}$ `false`, we need to make both the left and right subtrees `false`. Therefore, the first element of the return value is $l[0] + r[0]$. To make the value of $\textit{root}$ `true`, we need at least one of the left or right subtrees to be `true`. Therefore, the second element of the return value is $\min(l[0] + r[1], l[1] + r[0], l[1] + r[1])$.
- If $x = 3$, which means the boolean operator is $\textit{AND}$, to make the value of $\textit{root}$ `false`, we need at least one of the left or right subtrees to be `false`. Therefore, the first element of the return value is $\min(l[0] + r[0], l[0] + r[1], l[1] + r[0])$. To make the value of $\textit{root}$ `true`, we need both the left and right subtrees to be `true`. Therefore, the second element of the return value is $l[1] + r[1]$.
- If $x = 4$, which means the boolean operator is $\textit{XOR}$, to make the value of $\textit{root}$ `false`, we need both the left and right subtrees to be either `false` or `true`. Therefore, the first element of the return value is $\min(l[0] + r[0], l[1] + r[1])$. To make the value of $\textit{root}$ `true`, we need the left and right subtrees to be different. Therefore, the second element of the return value is $\min(l[0] + r[1], l[1] + r[0])$.
- If $x = 5$, which means the boolean operator is $\textit{NOT}$, to make the value of $\textit{root}$ `false`, we need at least one of the left or right subtrees to be `true`. Therefore, the first element of the return value is $\min(l[1], r[1])$. To make the value of $\textit{root}$ `true`, we need at least one of the left or right subtrees to be `false`. Therefore, the second element of the return value is $\min(l[0], r[0])$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the number of nodes in the binary tree.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入根节点 root 与目标 result"]) --> A["后序遍历 dfs(node) 返回二元组 [c0, c1]"]
    A --> B{"node 为叶子 (val 小于 2)?"}
    B -->|"是"| C["返回 [val, val 异或 1]"]
    B -->|"否"| D["递归求左右子树 [l0, l1] 与 [r0, r1]"]
    D --> E["按 OR, AND, XOR, NOT 规则组合最小翻转代价"]
    E --> F["根节点按 result 取 c0 或 c1"]
    F --> Z(["返回最少翻转次数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2313 Minimum Flips in Binary Tree to Get Result.js](./2313%20Minimum%20Flips%20in%20Binary%20Tree%20to%20Get%20Result.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-flips-in-binary-tree-to-get-result/description/
 */

function minimumFlips(root, result) {
    const dfs = (root)=>{
        if (!root) {
            return [
                1 << 30,
                1 << 30
            ];
        }
        const x = root.val;
        if (x < 2) {
            return [
                x,
                x ^ 1
            ];
        }
        const [l0, l1] = dfs(root.left);
        const [r0, r1] = dfs(root.right);
        if (x === 2) {
            return [
                l0 + r0,
                Math.min(l0 + r1, l1 + r0, l1 + r1)
            ];
        }
        if (x === 3) {
            return [
                Math.min(l0 + r0, l0 + r1, l1 + r0),
                l1 + r1
            ];
        }
        if (x === 4) {
            return [
                Math.min(l0 + r0, l1 + r1),
                Math.min(l0 + r1, l1 + r0)
            ];
        }
        return [
            Math.min(l1, r1),
            Math.min(l0, r0)
        ];
    };
    return dfs(root)[result ? 1 : 0];
}
```

### Go

> 源码：[2313 Minimum Flips in Binary Tree to Get Result.go](./2313%20Minimum%20Flips%20in%20Binary%20Tree%20to%20Get%20Result.go)

```go
// @desc see:https://leetcode.com/problems/minimum-flips-in-binary-tree-to-get-result/description/

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */
func minimumFlips(root *TreeNode, result bool) int {
	var dfs func(*TreeNode) (int, int)
	dfs = func(root *TreeNode) (int, int) {
		if root == nil {
			return 1 << 30, 1 << 30
		}
		x := root.Val
		if x < 2 {
			return x, x ^ 1
		}
		l0, l1 := dfs(root.Left)
		r0, r1 := dfs(root.Right)
		var a, b int
		if x == 2 {
			a = l0 + r0
			b = min(l0+r1, min(l1+r0, l1+r1))
		} else if x == 3 {
			a = min(l0+r0, min(l0+r1, l1+r0))
			b = l1 + r1
		} else if x == 4 {
			a = min(l0+r0, l1+r1)
			b = min(l0+r1, l1+r0)
		} else {
			a = min(l1, r1)
			b = min(l0, r0)
		}
		return a, b
	}
	a, b := dfs(root)
	if result {
		return b
	}
	return a
}
```

### Rust

> 源码：[2313 Minimum Flips in Binary Tree to Get Result.rs](./2313%20Minimum%20Flips%20in%20Binary%20Tree%20to%20Get%20Result.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-flips-in-binary-tree-to-get-result/description/

use std::cell::RefCell;
use std::rc::Rc;

impl Solution {
    pub fn minimum_flips(root: Option<Rc<RefCell<TreeNode>>>, result: bool) -> i32 {
        const INF: i32 = 1_000_000_000;

        fn dfs(node: &Option<Rc<RefCell<TreeNode>>>) -> (i32, i32) {
            let Some(rc) = node else {
                return (INF, INF);
            };
            let n = rc.borrow();
            let x = n.val;
            if x < 2 {
                return (x, x ^ 1);
            }
            let (l0, l1) = dfs(&n.left);
            let (r0, r1) = dfs(&n.right);
            match x {
                2 => (l0 + r0, (l0 + r1).min(l1 + r0).min(l1 + r1)),
                3 => ((l0 + r0).min(l0 + r1).min(l1 + r0), l1 + r1),
                4 => ((l0 + r0).min(l1 + r1), (l0 + r1).min(l1 + r0)),
                _ => (l1.min(r1), l0.min(r0)),
            }
        }

        let (a, b) = dfs(&root);
        if result { b } else { a }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2313](https://leetcode.cn/problems/minimum-flips-in-binary-tree-to-get-result/description/) · [LeetCode #2313](https://leetcode.com/problems/minimum-flips-in-binary-tree-to-get-result/description/)。
