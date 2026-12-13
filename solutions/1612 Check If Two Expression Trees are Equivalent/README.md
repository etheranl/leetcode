# [1612. 检查两棵二叉表达式树是否等价 (Check If Two Expression Trees are Equivalent) 🔒](https://leetcode.cn/problems/check-if-two-expression-trees-are-equivalent/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`哈希表`、`二叉树`、`计数`
>
> [力扣中文题面](https://leetcode.cn/problems/check-if-two-expression-trees-are-equivalent/description/) · [LeetCode 英文题面](https://leetcode.com/problems/check-if-two-expression-trees-are-equivalent/description/) | 源码：[JavaScript](./1612%20Check%20If%20Two%20Expression%20Trees%20are%20Equivalent.js) · [Go](./1612%20Check%20If%20Two%20Expression%20Trees%20are%20Equivalent.go) · [Rust](./1612%20Check%20If%20Two%20Expression%20Trees%20are%20Equivalent.rs)

## 题目描述

<p><strong><a href="https://en.wikipedia.org/wiki/Binary_expression_tree" target="_blank">二叉表达式树</a></strong>是一种表达算术表达式的二叉树。二叉表达式树中的每一个节点都有零个或两个子节点。&nbsp;叶节点（有 0 个子节点的节点）表示操作数，非叶节点（有 2 个子节点的节点）表示运算符。在本题中，我们只考虑 <code>'+'</code> 运算符（即加法）。</p>

<p>给定两棵二叉表达式树的根节点&nbsp;<code>root1</code>&nbsp;和&nbsp;<code>root2</code>&nbsp;。<em>如果两棵二叉表达式树等价</em>，返回&nbsp;<code>true</code>&nbsp;，否则返回&nbsp;<code>false</code>&nbsp;。</p>

<p>当两棵二叉搜索树中的变量取任意值，<strong>分别求得的值都相等</strong>时，我们称这两棵二叉表达式树是等价的。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<b>输入：</b> root1 = [x], root2 = [x]
<b>输出：</b> true
</pre>

<p><strong>示例 2:</strong></p>

<p><strong><img alt="" src="./images/tree1.png" style="width: 211px; height: 131px;" /></strong></p>

<pre>
<b>输入：</b>root1 = [+,a,+,null,null,b,c], root2 = [+,+,a,b,c]
<b>输出：</b>true
<code><span style=""><b>解释：</b></span>a + (b + c) == (b + c) + a</code></pre>

<p><strong>示例 3:</strong></p>

<p><strong><img alt="" src="./images/tree2.png" style="width: 211px; height: 131px;" /></strong></p>

<pre>
<b>输入：</b> root1 = [+,a,+,null,null,b,c], root2 = [+,+,a,b,d]
<b>输出：</b> false
<b>解释：</b> <code>a + (b + c) != (b + d) + a</code>
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>两棵树中的节点个数相等，且节点个数为范围&nbsp;<code>[1, 4999]</code>&nbsp;内的奇数。</li>
	<li><code>Node.val</code>&nbsp;是&nbsp;<code>'+'</code>&nbsp;或小写英文字母。</li>
	<li>给定的树<strong>保证</strong>是有效的二叉表达式树。</li>
</ul>

<p>&nbsp;</p>

<p><b>进阶：</b>当你的答案需同时支持&nbsp;<code>'-'</code>&nbsp;运算符（减法）时，你该如何修改你的答案</p>

## 解题思路（中文）

### 方法一：递归

> **思考**
>
> 树中只有加法与字母叶结点，加法满足交换律与结合律，表达式等价当且仅当两侧字母的出现次数相同。结点可达约 $5000$，一次遍历即可统计。
>
> 对第一棵树把字母计数加一，对第二棵减一，最后所有计数为零则等价。
>
> DFS 忽略 `+` 结点，只在叶子上更新计数器 $\textit{cnt}$。

我们定义一个计数器 $\textit{cnt}$，用于统计每个字母出现的次数。

然后我们分别对两棵二叉表达式树进行深度优先搜索，如果字母出现在左子树，则 $\textit{cnt}$ 中对应的字母的值加 $1$，如果出现在右子树，则 $\textit{cnt}$ 中对应的字母的值减 $1$。

最后，我们遍历 $\textit{cnt}$，如果所有字母的值都为 $0$，则返回 `true`，否则返回 `false`。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是二叉表达式树的节点个数。

## Solution Explanation (English)

### Solution 1: Recursion

> **Thinking**
>
> The trees contain only addition and letter leaves. Addition is commutative and associative, so two expressions are equivalent iff they use each letter the same number of times. About $5000$ nodes makes one traversal enough.
>
> Add one for each letter in the first tree and subtract one in the second; all zeros means equivalence.
>
> DFS skips `+` nodes and updates a counter $\textit{cnt}$ only at leaves.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入两棵表达式树 root1, root2"]) --> A["初始化长度 26 的计数数组 cnt"]
    A --> B["DFS 遍历 root1, 遇字母叶子 cnt 加 1"]
    B --> C["DFS 遍历 root2, 遇字母叶子 cnt 减 1"]
    C --> D{"cnt 中所有计数均等于 0?"}
    D -->|"是"| E(["返回 true"])
    D -->|"否"| Z(["返回 false"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1612 Check If Two Expression Trees are Equivalent.js](./1612%20Check%20If%20Two%20Expression%20Trees%20are%20Equivalent.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/check-if-two-expression-trees-are-equivalent/description/
 */

/**
 * Definition for a binary tree node.
 * function Node(val, left, right) {
 *     this.val = (val===undefined ? " " : val)
 *     this.left = (left===undefined ? null : left)
 *     this.right = (right===undefined ? null : right)
 * }
 */
/**
 * @param {Node} root1
 * @param {Node} root2
 * @return {boolean}
 */
var checkEquivalence = function (root1, root2) {
    const cnt = new Array(26).fill(0);
    const dfs = (root, v) => {
        if (!root) {
            return;
        }
        if (root.val !== '+') {
            cnt[root.val.charCodeAt(0) - 'a'.charCodeAt(0)] += v;
        }
        dfs(root.left, v);
        dfs(root.right, v);
    };
    dfs(root1, 1);
    dfs(root2, -1);
    for (const x of cnt) {
        if (x) {
            return false;
        }
    }
    return true;
};
```

### Go

> 源码：[1612 Check If Two Expression Trees are Equivalent.go](./1612%20Check%20If%20Two%20Expression%20Trees%20are%20Equivalent.go)

```go
// @desc see:https://leetcode.com/problems/check-if-two-expression-trees-are-equivalent/description/

/**
 * Definition for a binary tree node.
 * type Node struct {
 *     Val byte
 *     Left *Node
 *     Right *Node
 * }
 */

func checkEquivalence(root1 *Node, root2 *Node) bool {
	var cnt [26]int
	var dfs func(root *Node, v int)
	dfs = func(root *Node, v int) {
		if root == nil {
			return
		}
		if root.Val != '+' {
			cnt[root.Val-'a'] += v
		}
		dfs(root.Left, v)
		dfs(root.Right, v)
	}
	dfs(root1, 1)
	dfs(root2, -1)
	for _, x := range cnt {
		if x != 0 {
			return false
		}
	}
	return true
}
```

### Rust

> 源码：[1612 Check If Two Expression Trees are Equivalent.rs](./1612%20Check%20If%20Two%20Expression%20Trees%20are%20Equivalent.rs)

```rust
// @desc see:https://leetcode.com/problems/check-if-two-expression-trees-are-equivalent/description/

use std::cell::RefCell;
use std::rc::Rc;

#[derive(Debug, PartialEq, Eq)]
pub struct Node {
    pub val: char,
    pub left: Option<Rc<RefCell<Node>>>,
    pub right: Option<Rc<RefCell<Node>>>,
}

impl Solution {
    pub fn check_equivalence(
        root1: Option<Rc<RefCell<Node>>>,
        root2: Option<Rc<RefCell<Node>>>,
    ) -> bool {
        fn dfs(node: &Option<Rc<RefCell<Node>>>, delta: i32, cnt: &mut [i32; 26]) {
            let Some(rc) = node else { return; };
            let n = rc.borrow();
            if n.val != '+' {
                cnt[(n.val as u8 - b'a') as usize] += delta;
            }
            dfs(&n.left, delta, cnt);
            dfs(&n.right, delta, cnt);
        }

        let mut cnt = [0i32; 26];
        dfs(&root1, 1, &mut cnt);
        dfs(&root2, -1, &mut cnt);
        cnt.iter().all(|&x| x == 0)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1612](https://leetcode.cn/problems/check-if-two-expression-trees-are-equivalent/description/) · [LeetCode #1612](https://leetcode.com/problems/check-if-two-expression-trees-are-equivalent/description/)。
