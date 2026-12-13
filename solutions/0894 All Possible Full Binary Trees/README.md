# [894. 所有可能的真二叉树 (All Possible Full Binary Trees)](https://leetcode.cn/problems/all-possible-full-binary-trees/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`递归`、`记忆化`、`动态规划`、`二叉树`
>
> [力扣中文题面](https://leetcode.cn/problems/all-possible-full-binary-trees/description/) · [LeetCode 英文题面](https://leetcode.com/problems/all-possible-full-binary-trees/description/) | 源码：[JavaScript](./894%20All%20Possible%20Full%20Binary%20Trees.js) · [Go](./894%20All%20Possible%20Full%20Binary%20Trees.go) · [Rust](./894%20All%20Possible%20Full%20Binary%20Trees.rs)

## 题目描述

<p>给你一个整数 <code>n</code> ，请你找出所有可能含 <code>n</code> 个节点的 <strong>真二叉树</strong> ，并以列表形式返回。答案中每棵树的每个节点都必须符合 <code>Node.val == 0</code> 。</p>

<p>答案的每个元素都是一棵真二叉树的根节点。你可以按 <strong>任意顺序</strong> 返回最终的真二叉树列表<strong>。</strong></p>

<p><strong>真二叉树</strong> 是一类二叉树，树中每个节点恰好有 <code>0</code> 或 <code>2</code> 个子节点。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/fivetrees.png" style="width: 700px; height: 400px;" />
<pre>
<strong>输入：</strong>n = 7
<strong>输出：</strong>[[0,0,0,null,null,0,0,null,null,0,0],[0,0,0,null,null,0,0,0,0],[0,0,0,0,0,0,0],[0,0,0,0,0,null,null,null,null,0,0],[0,0,0,0,0,null,null,0,0]]
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>n = 3
<strong>输出：</strong>[[0,0,0]]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 20</code></li>
</ul>

## 解题思路（中文）

### 方法一：记忆化搜索

> **思考**
>
> 满二叉树每个结点有 $0$ 或 $2$ 个孩子，结点数 $n\le 20$。偶数个结点无法构成，奇数时可枚举左子结点个数。
>
> 记忆化 $\textit{dfs}(n)$：根占一个，剩余 $n-1$ 分给左右。对每对左右子树的笛卡尔积挂到新根上。 $n=1$ 只有单结点。

如果 $n=1$，直接返回单个节点的列表。

如果 $n \gt 1$，我们可以枚举左子树的节点数量 $i$，那么右子树的节点数量为 $n-1-i$。对于每种情况，我们递归地构造左子树和右子树的所有可能的真二叉树。然后将左子树和右子树两两组合，得到所有可能的真二叉树。

此过程可以用记忆化搜索，避免重复计算。

时间复杂度 $O(\frac{2^n}{\sqrt{n}})$，空间复杂度 $O(\frac{2^n}{\sqrt{n}})$。其中 $n$ 是节点数量。

## Solution Explanation (English)

### Solution 1: Memoization Search

> **Thinking**
>
> A full binary tree has $0$ or $2$ children per node, and $n\le 20$. Even $n$ is impossible; for odd $n$ we enumerate the left subtree’s size.
>
> Memoize $\textit{dfs}(n)$: the root takes one node, the rest split between left and right. Every Cartesian pair of subtrees hangs under a new root. $n=1$ is a single node.

If $n=1$, return a list with a single node directly.

If $n > 1$, we can enumerate the number of nodes $i$ in the left subtree, then the number of nodes in the right subtree is $n-1-i$. For each case, we recursively construct all possible genuine binary trees for the left and right subtrees. Then we combine the left and right subtrees in pairs to get all possible genuine binary trees.

This process can be optimized with memoization search to avoid repeated calculations.

The time complexity is $O(\frac{2^n}{\sqrt{n}})$, and the space complexity is $O(\frac{2^n}{\sqrt{n}})$, where $n$ is the number of nodes.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入节点总数 n"]) --> A["记忆化 dfs(n) 构造所有真二叉树"]
    A --> B{"n == 1?"}
    B -->|"是"| C["返回单节点列表 [TreeNode(0)]"]
    B -->|"否"| D["枚举左子树奇数节点数 i，右子树为 n - 1 - i"]
    D --> E["递归求左右子树列表，两两组合挂到新根节点"]
    E --> F["缓存并返回当前规模所有方案"]
    F --> Z(["返回 dfs(n) 结果列表"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[894 All Possible Full Binary Trees.js](./894%20All%20Possible%20Full%20Binary%20Trees.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/all-possible-full-binary-trees/description/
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
 * @param {number} n
 * @return {TreeNode[]}
 */
function allPossibleFBT(n) {
    const f = new Array(n + 1).fill(0).map(()=>[]);
    const dfs = (n)=>{
        if (f[n].length) {
            return f[n];
        }
        if (n === 1) {
            f[n].push(new TreeNode(0));
            return f[n];
        }
        const ans = [];
        for(let i = 0; i < n - 1; ++i){
            const j = n - 1 - i;
            for (const left of dfs(i)){
                for (const right of dfs(j)){
                    ans.push(new TreeNode(0, left, right));
                }
            }
        }
        return f[n] = ans;
    };
    return dfs(n);
}
```

### Go

> 源码：[894 All Possible Full Binary Trees.go](./894%20All%20Possible%20Full%20Binary%20Trees.go)

```go
// @desc see:https://leetcode.com/problems/all-possible-full-binary-trees/description/

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */
func allPossibleFBT(n int) []*TreeNode {
	f := make([][]*TreeNode, n+1)
	var dfs func(int) []*TreeNode
	dfs = func(n int) []*TreeNode {
		if len(f[n]) > 0 {
			return f[n]
		}
		if n == 1 {
			return []*TreeNode{&TreeNode{Val: 0}}
		}
		ans := []*TreeNode{}
		for i := 0; i < n-1; i++ {
			j := n - 1 - i
			for _, left := range dfs(i) {
				for _, right := range dfs(j) {
					ans = append(ans, &TreeNode{0, left, right})
				}
			}
		}
		f[n] = ans
		return ans
	}
	return dfs(n)
}
```

### Rust

> 源码：[894 All Possible Full Binary Trees.rs](./894%20All%20Possible%20Full%20Binary%20Trees.rs)

```rust
// @desc see:https://leetcode.com/problems/all-possible-full-binary-trees/description/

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
    pub fn all_possible_fbt(n: i32) -> Vec<Option<Rc<RefCell<TreeNode>>>> {
        let mut f: Vec<Option<Vec<Option<Rc<RefCell<TreeNode>>>>>> = vec![None; (n + 1) as usize];
        Self::dfs(n, &mut f)
    }

    fn dfs(
        n: i32,
        f: &mut Vec<Option<Vec<Option<Rc<RefCell<TreeNode>>>>>>,
    ) -> Vec<Option<Rc<RefCell<TreeNode>>>> {
        if let Some(ref result) = f[n as usize] {
            return result.clone();
        }

        let mut ans = Vec::new();
        if n == 1 {
            ans.push(Some(Rc::new(RefCell::new(TreeNode::new(0)))));
            return ans;
        }

        for i in 0..n - 1 {
            let j = n - 1 - i;
            for left in Self::dfs(i, f).iter() {
                for right in Self::dfs(j, f).iter() {
                    let new_node = Some(Rc::new(RefCell::new(TreeNode {
                        val: 0,
                        left: left.clone(),
                        right: right.clone(),
                    })));
                    ans.push(new_node);
                }
            }
        }
        f[n as usize] = Some(ans.clone());
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #894](https://leetcode.cn/problems/all-possible-full-binary-trees/description/) · [LeetCode #894](https://leetcode.com/problems/all-possible-full-binary-trees/description/)。
