# [971. 翻转二叉树以匹配先序遍历 (Flip Binary Tree To Match Preorder Traversal)](https://leetcode.cn/problems/flip-binary-tree-to-match-preorder-traversal/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`二叉树`
>
> [力扣中文题面](https://leetcode.cn/problems/flip-binary-tree-to-match-preorder-traversal/description/) · [LeetCode 英文题面](https://leetcode.com/problems/flip-binary-tree-to-match-preorder-traversal/description/) | 源码：[JavaScript](./971%20Flip%20Binary%20Tree%20To%20Match%20Preorder%20Traversal.js) · [Go](./971%20Flip%20Binary%20Tree%20To%20Match%20Preorder%20Traversal.go) · [Rust](./971%20Flip%20Binary%20Tree%20To%20Match%20Preorder%20Traversal.rs)

## 题目描述

<p>给你一棵二叉树的根节点 <code>root</code> ，树中有 <code>n</code> 个节点，每个节点都有一个不同于其他节点且处于 <code>1</code> 到 <code>n</code> 之间的值。</p>

<p>另给你一个由 <code>n</code> 个值组成的行程序列 <code>voyage</code> ，表示 <strong>预期</strong> 的二叉树 <a href="https://baike.baidu.com/item/%E5%85%88%E5%BA%8F%E9%81%8D%E5%8E%86/6442839?fr=aladdin" target="_blank"><strong>先序遍历</strong></a> 结果。</p>

<p>通过交换节点的左右子树，可以 <strong>翻转</strong> 该二叉树中的任意节点。例，翻转节点 1 的效果如下：</p>
<img alt="" src="./images/fliptree.jpg" style="width: 400px; height: 187px;" />
<p>请翻转 <strong>最少 </strong>的树中节点，使二叉树的 <strong>先序遍历</strong> 与预期的遍历行程 <code>voyage</code> <strong>相匹配</strong> 。 </p>

<p>如果可以，则返回 <strong>翻转的</strong> 所有节点的值的列表。你可以按任何顺序返回答案。如果不能，则返回列表 <code>[-1]</code>。</p>

<p> </p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/1219-01.png" style="width: 150px; height: 205px;" />
<pre>
<strong>输入：</strong>root = [1,2], voyage = [2,1]
<strong>输出：</strong>[-1]
<strong>解释：</strong>翻转节点无法令先序遍历匹配预期行程。
</pre>

<p><strong>示例 2：</strong></p>
<img alt="" src="./images/1219-02.png" style="width: 150px; height: 142px;" />
<pre>
<strong>输入：</strong>root = [1,2,3], voyage = [1,3,2]
<strong>输出：</strong>[1]
<strong>解释：</strong>交换节点 2 和 3 来翻转节点 1 ，先序遍历可以匹配预期行程。</pre>

<p><strong>示例 3：</strong></p>
<img alt="" src="./images/1219-02.png" style="width: 150px; height: 142px;" />
<pre>
<strong>输入：</strong>root = [1,2,3], voyage = [1,2,3]
<strong>输出：</strong>[]
<strong>解释：</strong>先序遍历已经匹配预期行程，所以不需要翻转节点。
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li>树中的节点数目为 <code>n</code></li>
	<li><code>n == voyage.length</code></li>
	<li><code>1 <= n <= 100</code></li>
	<li><code>1 <= Node.val, voyage[i] <= n</code></li>
	<li>树中的所有值 <strong>互不相同</strong></li>
	<li><code>voyage</code> 中的所有值 <strong>互不相同</strong></li>
</ul>

## 解题思路（中文）

### 方法一：DFS

> **思考**
>
> 若干次左右翻转后，先序是否能等于 $\textit{voyage}$。值互不相同，当前结点必须对上 $\textit{voyage}[i]$。若左孩子存在且不等于下一个期望值，则必须翻转并先走右子树。一次 DFS 同时推进下标，失败则返回 $[-1]$。

我们可以通过深度优先搜索的方式遍历整棵树，用一个下标 $i$ 记录当前遍历到的节点在数组 $\textit{voyage}$ 中的下标，如果当前遍历到的节点的值不等于 $\textit{voyage}[i]$，那么说明翻转后无法匹配，我们标记 $ok$ 为 `false`，并直接返回。否则，我们将 $i$ 的值加 $1$，然后判断当前节点是否有左子节点，如果没有，或者左子节点的值等于 $\textit{voyage}[i]$，那么我们递归遍历当前的左右子节点；否则，我们需要翻转当前节点，然后再递归遍历当前的右子节点和左子节点。

搜索结束后，如果 $ok$ 为 `true`，那么说明翻转后可以匹配，我们返回答案数组 $\textit{ans}$，否则返回 $[-1]$。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是树中的节点数目。

## Solution Explanation (English)

### Solution 1: DFS

> **Thinking**
>
> After some child flips, the preorder should equal $\textit{voyage}$. Values are unique, so the current node must match $\textit{voyage}[i]$. If a left child exists and is not the next expected value, we must flip and visit the right child first. One DFS advances the index; failure returns $[-1]$.

We can traverse the entire tree using depth-first search, using an index $i$ to record the current node's index in the $\textit{voyage}$ array. If the value of the current node does not equal $\textit{voyage}[i]$, it means that it is impossible to match after flipping, we mark $ok$ as `false` and return immediately. Otherwise, we increment $i$ by $1$, then check if the current node has a left child. If it does not, or if the value of the left child equals $\textit{voyage}[i]$, we recursively traverse the current left and right children; otherwise, we need to flip the current node and then recursively traverse the current right and left children.

After the search, if $ok$ is `true`, it means that it is possible to match after flipping, and we return the answer array $\textit{ans}$, otherwise, we return $[-1]$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the number of nodes in the tree.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 root 与目标先序 voyage"]) --> A["DFS 访问节点, 校验 node.val == voyage[i++]"]
    A --> B{"节点值匹配?"}
    B -->|"否"| F(["标记失败并直接返回 [-1]"])
    B -->|"是"| C{"左孩子存在且值 ≠ voyage[i]?"}
    C -->|"是"| D["记录翻转 node.val, 先递归右子树再左子树"]
    C -->|"否"| E["正常先递归左子树再右子树"]
    D --> Z(["无失败则返回翻转节点列表 ans"])
    E --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[971 Flip Binary Tree To Match Preorder Traversal.js](./971%20Flip%20Binary%20Tree%20To%20Match%20Preorder%20Traversal.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/flip-binary-tree-to-match-preorder-traversal/description/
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
 * @param {number[]} voyage
 * @return {number[]}
 */
function flipMatchVoyage(root, voyage) {
    let ok = true;
    let i = 0;
    const ans = [];
    const dfs = (root)=>{
        if (!root || !ok) {
            return;
        }
        if (root.val !== voyage[i++]) {
            ok = false;
            return;
        }
        if (!root.left || root.left.val === voyage[i]) {
            dfs(root.left);
            dfs(root.right);
        } else {
            ans.push(root.val);
            dfs(root.right);
            dfs(root.left);
        }
    };
    dfs(root);
    return ok ? ans : [
        -1
    ];
}
```

### Go

> 源码：[971 Flip Binary Tree To Match Preorder Traversal.go](./971%20Flip%20Binary%20Tree%20To%20Match%20Preorder%20Traversal.go)

```go
// @desc see:https://leetcode.com/problems/flip-binary-tree-to-match-preorder-traversal/description/

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */
func flipMatchVoyage(root *TreeNode, voyage []int) []int {
	i := 0
	ok := true
	ans := []int{}
	var dfs func(*TreeNode)
	dfs = func(root *TreeNode) {
		if root == nil || !ok {
			return
		}
		if root.Val != voyage[i] {
			ok = false
			return
		}
		i++
		if root.Left == nil || root.Left.Val == voyage[i] {
			dfs(root.Left)
			dfs(root.Right)
		} else {
			ans = append(ans, root.Val)
			dfs(root.Right)
			dfs(root.Left)
		}
	}
	dfs(root)
	if !ok {
		return []int{-1}
	}
	return ans
}
```

### Rust

> 源码：[971 Flip Binary Tree To Match Preorder Traversal.rs](./971%20Flip%20Binary%20Tree%20To%20Match%20Preorder%20Traversal.rs)

```rust
// @desc see:https://leetcode.com/problems/flip-binary-tree-to-match-preorder-traversal/description/

use std::cell::RefCell;
use std::rc::Rc;

enum State<'a> {
    Ok(&'a [i32]),
    Error,
    Fatal,
}

impl Solution {
    fn helper<'a>(node: Option<&RefCell<TreeNode>>, voyage: &'a [i32], result: &mut Vec<i32>) -> State<'a> {
        node.map_or(State::Ok(voyage), |node| {
            let node = node.borrow();
            let (&first, voyage) = voyage.split_first().unwrap();

            if node.val == first {
                match Self::helper(node.left.as_deref(), voyage, result) {
                    State::Ok(voyage) => match Self::helper(node.right.as_deref(), voyage, result) {
                        State::Ok(voyage) => State::Ok(voyage),
                        State::Error | State::Fatal => State::Fatal,
                    },
                    State::Error => match Self::helper(node.right.as_deref(), voyage, result) {
                        State::Ok(voyage) => match Self::helper(node.left.as_deref(), voyage, result) {
                            State::Ok(voyage) => {
                                result.push(first);

                                State::Ok(voyage)
                            }
                            State::Error | State::Fatal => State::Fatal,
                        },
                        State::Error | State::Fatal => State::Fatal,
                    },
                    State::Fatal => State::Fatal,
                }
            } else {
                State::Error
            }
        })
    }

    pub fn flip_match_voyage(root: Option<Rc<RefCell<TreeNode>>>, voyage: Vec<i32>) -> Vec<i32> {
        let mut result = Vec::new();

        match Self::helper(root.as_deref(), &voyage, &mut result) {
            State::Ok(_) => {}
            State::Error | State::Fatal => {
                result.clear();
                result.push(-1);
            }
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #971](https://leetcode.cn/problems/flip-binary-tree-to-match-preorder-traversal/description/) · [LeetCode #971](https://leetcode.com/problems/flip-binary-tree-to-match-preorder-traversal/description/)。
