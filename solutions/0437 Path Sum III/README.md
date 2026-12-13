# [437. 路径总和 III (Path Sum III)](https://leetcode.cn/problems/path-sum-iii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`二叉树`
>
> [力扣中文题面](https://leetcode.cn/problems/path-sum-iii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/path-sum-iii/description/) | 源码：[JavaScript](./437%20Path%20Sum%20III.js) · [Go](./437%20Path%20Sum%20III.go) · [Rust](./437%20Path%20Sum%20III.rs)

## 题目描述

<p>给定一个二叉树的根节点 <code>root</code> ，和一个整数 <code>targetSum</code> ，求该二叉树里节点值之和等于 <code>targetSum</code> 的 <strong>路径</strong> 的数目。</p>

<p><strong>路径</strong> 不需要从根节点开始，也不需要在叶子节点结束，但是路径方向必须是向下的（只能从父节点到子节点）。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<p><img src="./images/pathsum3-1-tree.jpg" style="width: 452px; " /></p>

<pre>
<strong>输入：</strong>root = [10,5,-3,3,2,null,11,3,-2,null,1], targetSum = 8
<strong>输出：</strong>3
<strong>解释：</strong>和等于 8 的路径有 3 条，如图所示。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>root = [5,4,8,11,null,13,4,7,2,null,null,5,1], targetSum = 22
<strong>输出：</strong>3
</pre>

<p> </p>

<p><strong>提示:</strong></p>

<ul>
	<li>二叉树的节点个数的范围是 <code>[0,1000]</code></li>
	<li><meta charset="UTF-8" /><code>-10<sup>9</sup> <= Node.val <= 10<sup>9</sup></code> </li>
	<li><code>-1000 <= targetSum <= 1000</code> </li>
</ul>

## 解题思路（中文）

### 方法一：哈希表 + 前缀和 + 递归

> **思考**
>
> 路径必须向下，枚举每个祖先再向下扫描是 $O(n^2)$。路径和等于 $\textit{targetSum}$ 可改写成「当前前缀和减去某个祖先前缀和」。
>
> 先序累加前缀和 $s$，用哈希表统计根到当前结点的前缀出现次数， $\textit{cnt}[s-\textit{targetSum}]$ 即以此为终点的合法路径数。回溯时撤销 $s$，避免把另一条分支算进来。
>
> 初始 $\textit{cnt}[0]=1$，对应从根出发整段刚好等于目标。先查询再插入，路径不含「当前结点用两次」。

我们可以运用前缀和的思想，对二叉树进行递归遍历，同时用哈希表 $\textit{cnt}$ 统计从根节点到当前节点的路径上各个前缀和出现的次数。

我们设计一个递归函数 $\textit{dfs}(\textit{node}, s)$，表示当前遍历到的节点为 $\textit{node}$，从根节点到当前节点的路径上的前缀和为 $s$。函数的返回值是统计以 $\textit{node}$ 节点及其子树节点作为路径终点且路径和为 $\textit{targetSum}$ 的路径数目。那么答案就是 $\textit{dfs}(\textit{root}, 0)$。

函数 $\textit{dfs}(\textit{node}, s)$ 的递归过程如下：

- 如果当前节点 $\textit{node}$ 为空，则返回 $0$。
- 计算从根节点到当前节点的路径上的前缀和 $s$。
- 用 $\textit{cnt}[s - \textit{targetSum}]$ 表示以当前节点为路径终点且路径和为 $\textit{targetSum}$ 的路径数目，其中 $\textit{cnt}[s - \textit{targetSum}]$ 即为 $\textit{cnt}$ 中前缀和为 $s - \textit{targetSum}$ 的个数。
- 将前缀和 $s$ 的计数值加 $1$，即 $\textit{cnt}[s] = \textit{cnt}[s] + 1$。
- 递归地遍历当前节点的左右子节点，即调用函数 $\textit{dfs}(\textit{node}.\textit{left}, s)$ 和 $\textit{dfs}(\textit{node}.\textit{right}, s)$，并将它们的返回值相加。
- 在返回值计算完成以后，需要将当前节点的前缀和 $s$ 的计数值减 $1$，即执行 $\textit{cnt}[s] = \textit{cnt}[s] - 1$。
- 最后返回答案。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是二叉树的节点个数。

## Solution Explanation (English)

### Solution 1: Hash Table + Prefix Sum + Recursion

> **Thinking**
>
> Paths must go downward. Trying every ancestor then walking down is $O(n^2)$. A path summing to $\textit{targetSum}$ is a current prefix minus some ancestor prefix.
>
> Accumulate the prefix $s$ in preorder and store prefix frequencies on the root-to-node path. $\textit{cnt}[s-\textit{targetSum}]$ counts valid paths ending here. Undo $s$ on the way back so another branch does not see it.
>
> $\textit{cnt}[0]=1$ accounts for a path that starts at the root. Lookup before insert so the current node is not used twice.

We can use the idea of prefix sums to recursively traverse the binary tree while using a hash table $\textit{cnt}$ to count the occurrences of each prefix sum along the path from the root to the current node.

We design a recursive function $\textit{dfs}(\textit{node}, s)$, where $\textit{node}$ represents the current node being traversed, and $s$ represents the prefix sum along the path from the root to the current node. The return value of the function is the number of paths ending at $\textit{node}$ or its subtree nodes with a sum equal to $\textit{targetSum}$. The final answer is $\textit{dfs}(\textit{root}, 0)$.

The recursive process of $\textit{dfs}(\textit{node}, s)$ is as follows:

- If the current node $\textit{node}$ is null, return $0$.
- Calculate the prefix sum $s$ along the path from the root to the current node.
- Use $\textit{cnt}[s - \textit{targetSum}]$ to represent the number of paths ending at the current node with a sum equal to $\textit{targetSum}$. Here, $\textit{cnt}[s - \textit{targetSum}]$ is the count of prefix sums equal to $s - \textit{targetSum}$ in $\textit{cnt}$.
- Increment the count of the prefix sum $s$ by $1$, i.e., $\textit{cnt}[s] = \textit{cnt}[s] + 1$.
- Recursively traverse the left and right child nodes of the current node by calling $\textit{dfs}(\textit{node}.\textit{left}, s)$ and $\textit{dfs}(\textit{node}.\textit{right}, s)$, and add their return values.
- After the return value is calculated, decrement the count of the prefix sum $s$ by $1$, i.e., $\textit{cnt}[s] = \textit{cnt}[s] - 1$.
- Finally, return the result.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the number of nodes in the binary tree.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二叉树 root 与目标值 targetSum"]) --> A["初始化前缀和计数表 cnt[0] = 1"]
    A --> B["DFS 累加当前路径前缀和 sum"]
    B --> C["将 cnt[sum - targetSum] 累加进答案"]
    C --> D["将当前 sum 次数加 1 存入 cnt"]
    D --> E["递归遍历左右子树"]
    E --> F["回溯时将 cnt[sum] 次数减 1 撤销分支影响"]
    F -->|"遍历完成"| Z(["返回合法路径总数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[437 Path Sum III.js](./437%20Path%20Sum%20III.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/path-sum-iii/description/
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
 * @param {number} targetSum
 * @return {number}
 */
var pathSum = function (root, targetSum) {
  const seen = new Map([[0, 1]]);
  const dfs = (node, sum) => {
    if (!node) return 0;
    sum += node.val;
    let count = seen.get(sum - targetSum) || 0;
    seen.set(sum, (seen.get(sum) || 0) + 1);
    count += dfs(node.left, sum) + dfs(node.right, sum);
    seen.set(sum, seen.get(sum) - 1);
    return count;
  };
  return dfs(root, 0);
};
```

### Go

> 源码：[437 Path Sum III.go](./437%20Path%20Sum%20III.go)

```go
// @desc see:https://leetcode.com/problems/path-sum-iii/description/

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */
func pathSum(root *TreeNode, targetSum int) int {
	cnt := map[int]int{0: 1}
	var dfs func(*TreeNode, int) int
	dfs = func(node *TreeNode, s int) int {
		if node == nil {
			return 0
		}
		s += node.Val
		ans := cnt[s-targetSum]
		cnt[s]++
		ans += dfs(node.Left, s) + dfs(node.Right, s)
		cnt[s]--
		return ans
	}
	return dfs(root, 0)
}
```

### Rust

> 源码：[437 Path Sum III.rs](./437%20Path%20Sum%20III.rs)

```rust
// @desc see:https://leetcode.com/problems/path-sum-iii/description/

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
use std::collections::HashMap;
use std::rc::Rc;

impl Solution {
    pub fn path_sum(root: Option<Rc<RefCell<TreeNode>>>, target_sum: i32) -> i32 {
        let mut cnt = HashMap::new();
        cnt.insert(0, 1);

        fn dfs(
            node: Option<Rc<RefCell<TreeNode>>>,
            s: i64,
            target: i64,
            cnt: &mut HashMap<i64, i32>,
        ) -> i32 {
            if let Some(n) = node {
                let n = n.borrow();
                let s = s + n.val as i64;
                let ans = cnt.get(&(s - target)).copied().unwrap_or(0);
                *cnt.entry(s).or_insert(0) += 1;
                let ans = ans
                    + dfs(n.left.clone(), s, target, cnt)
                    + dfs(n.right.clone(), s, target, cnt);
                *cnt.get_mut(&s).unwrap() -= 1;
                ans
            } else {
                0
            }
        }

        dfs(root, 0, target_sum as i64, &mut cnt)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #437](https://leetcode.cn/problems/path-sum-iii/description/) · [LeetCode #437](https://leetcode.com/problems/path-sum-iii/description/)。
