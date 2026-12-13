# [3831. 二叉搜索树某一层的中位数 (Median of a Binary Search Tree Level) 🔒](https://leetcode.cn/problems/median-of-a-binary-search-tree-level/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`广度优先搜索`、`二叉搜索树`、`二叉树`
>
> [力扣中文题面](https://leetcode.cn/problems/median-of-a-binary-search-tree-level/description/) · [LeetCode 英文题面](https://leetcode.com/problems/median-of-a-binary-search-tree-level/description/) | 源码：[JavaScript](./3831%20Median%20of%20a%20Binary%20Search%20Tree%20Level.js) · [Go](./3831%20Median%20of%20a%20Binary%20Search%20Tree%20Level.go) · [Rust](./3831%20Median%20of%20a%20Binary%20Search%20Tree%20Level.rs)

## 题目描述

<p>给定一棵 <strong>二叉搜索树（BST）</strong>的根结点&nbsp;<code>root</code>&nbsp;和一个整数&nbsp;<code>level</code>。</p>

<p>根节点位于第 0 层。每一层代表与根节点的距离。</p>

<p>返回给定&nbsp;<code>level</code>&nbsp;中所有节点值的中位数。如果该层不存在或没有节点，则返回 -1。</p>

<p><strong>中位数</strong> 定义为将该层的值按 <strong>非降序</strong> 排序后中间的元素。如果该层的值的数量为偶数，则返回 <b>向上</b>&nbsp;中位数（排序后两个中间元素中较大的那个）。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<p><img src="./images/screenshot-2026-01-27-at-20801pm.png" style="width: 180px; height: 182px;" /></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>root = [4,null,5,null,7], level = 2</span></p>

<p><span class="example-io"><b>输出：</b>7</span></p>

<p><b>解释：</b></p>

<p>位于&nbsp;<code>level = 2</code>&nbsp;的节点是&nbsp;<code>[7]</code>。中位数是 7。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<p><img src="./images/screenshot-2026-01-27-at-20926pm.png" style="width: 200px; height: 169px;" /></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>root = [6,3,8], level = 1</span></p>

<p><span class="example-io"><b>输出：</b>8</span></p>

<p><strong>解释：</strong></p>

<p>位于&nbsp;<code>level = 1</code>&nbsp;的节点是&nbsp;<code>[3, 8]</code>。有两个可能的中位数，因此较大的那个 8 是答案。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<p><strong class="example">​​​​​​​</strong><img src="./images/screenshot-2026-01-27-at-21001pm.png" style="width: 150px; height: 193px;" /></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>root = [2,1], level = 2</span></p>

<p><span class="example-io"><b>输出：</b>-1</span></p>

<p><b>解释：</b></p>

<p>在&nbsp;<code>level = 2</code>​​​​​​​ 没有节点，所以答案是 -1。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>树中节点的数量在 <code>[1, 2 * 10<sup>5</sup>]</code>&nbsp;范围内。</li>
	<li><code>1 &lt;= Node.val &lt;= 10<sup>6</sup></code></li>
	<li><code>0 &lt;= level &lt;= 2 * 10<sup>​​​​​​​5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：DFS

> **思考**
>
> 求 BST 指定层节点值的中位数；偶数个取较大的中间元。层上节点可达 $O(n)$， $n \le 2 \times 10^5$。
>
> 若先收集再排序，BST 的中序遍历已按值有序，指定层在中序中的出现次序即该层有序序列。
>
> 中序 DFS，仅当深度等于 $\textit{level}$ 时写入列表，得到的已是非降序。
>
> 中位数为 $\textit{nums}[\lfloor |\textit{nums}|/2 \rfloor]$；该层为空则返回 $-1$。

我们注意到，题目要求我们找到二叉搜索树中某一层的节点值的中位数。由于中位数的定义是将节点值排序后取中间的值，而二叉搜索树的中序遍历本身就是有序的，因此我们可以通过中序遍历来收集指定层级的节点值。

我们定义一个辅助函数 $\textit{dfs}(\textit{root}, i)$，其中 $\textit{root}$ 是当前节点，而 $i$ 是当前节点的层级。在函数中，如果当前节点为空，则直接返回。否则，我们递归地遍历左子树，检查当前节点的层级是否等于目标层级，如果是，则将当前节点的值加入结果列表中，最后递归地遍历右子树。

我们初始化一个空列表 $\textit{nums}$ 来存储指定层级的节点值，并调用 $\textit{dfs}(\textit{root}, 0)$ 来开始遍历。最后，我们检查 $\textit{nums}$ 是否为空，如果为空则返回 -1，否则返回 $\textit{nums}$ 中间位置的值。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是树中节点的数量。

## Solution Explanation (English)

### Solution 1: DFS

> **Thinking**
>
> We need the median of a given BST level, taking the upper middle on even counts. A level may hold $O(n)$ nodes with $n \le 2 \times 10^5$.
>
> Collecting then sorting is unnecessary: inorder of a BST is sorted, so the inorder subsequence of that level is already ordered.
>
> An inorder DFS appends a value only when the depth equals $\textit{level}$.
>
> The median is $\textit{nums}[\lfloor |\textit{nums}|/2 \rfloor]$; an empty level yields $-1$.

We notice that the problem requires us to find the median of node values at a certain level in a binary search tree. Since the definition of median is to sort the node values and take the middle value, and the in-order traversal of a binary search tree is inherently sorted, we can collect the node values at the specified level through in-order traversal.

We define a helper function $\textit{dfs}(\textit{root}, i)$, where $\textit{root}$ is the current node and $i$ is the level of the current node. In the function, if the current node is empty, we return directly. Otherwise, we recursively traverse the left subtree, check if the level of the current node equals the target level, and if so, add the value of the current node to the result list, and finally recursively traverse the right subtree.

We initialize an empty list $\textit{nums}$ to store the node values at the specified level, and call $\textit{dfs}(\textit{root}, 0)$ to start the traversal. Finally, we check if $\textit{nums}$ is empty, and if so, return -1, otherwise return the value at the middle position of $\textit{nums}$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the number of nodes in the tree.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二叉搜索树 root 与目标层 level"]) --> A["从根深度 0 开始执行中序遍历 DFS"]
    A --> B["先递归左子树 (深度 + 1)"]
    B --> C{"当前深度等于 level?"}
    C -->|"是"| D["将节点值按序追加至有序数组 nums"]
    C -->|"否"| E["继续递归右子树 (深度 + 1)"]
    D --> E
    E -->|"遍历结束"| Z(["若 nums 为空返回 -1 否则返回 nums[len/2]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3831 Median of a Binary Search Tree Level.js](./3831%20Median%20of%20a%20Binary%20Search%20Tree%20Level.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/median-of-a-binary-search-tree-level/description/
 */

function levelMedian(root, level) {
    const nums = [];
    const dfs = (node, i)=>{
        if (node === null) {
            return;
        }
        dfs(node.left, i + 1);
        if (i === level) {
            nums.push(node.val);
        }
        dfs(node.right, i + 1);
    };
    dfs(root, 0);
    if (nums.length === 0) {
        return -1;
    }
    return nums[nums.length >> 1];
}
```

### Go

> 源码：[3831 Median of a Binary Search Tree Level.go](./3831%20Median%20of%20a%20Binary%20Search%20Tree%20Level.go)

```go
// @desc see:https://leetcode.com/problems/median-of-a-binary-search-tree-level/description/

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */
func levelMedian(root *TreeNode, level int) int {
	nums := make([]int, 0)

	var dfs func(*TreeNode, int)
	dfs = func(node *TreeNode, i int) {
		if node == nil {
			return
		}
		dfs(node.Left, i+1)
		if i == level {
			nums = append(nums, node.Val)
		}
		dfs(node.Right, i+1)
	}

	dfs(root, 0)
	if len(nums) == 0 {
		return -1
	}
	return nums[len(nums)/2]
}
```

### Rust

> 源码：[3831 Median of a Binary Search Tree Level.rs](./3831%20Median%20of%20a%20Binary%20Search%20Tree%20Level.rs)

```rust
// @desc see:https://leetcode.com/problems/median-of-a-binary-search-tree-level/description/

use std::cell::RefCell;
use std::rc::Rc;

impl Solution {
    pub fn level_median(root: Option<Rc<RefCell<TreeNode>>>, level: i32) -> i32 {
        fn dfs(node: Option<&Rc<RefCell<TreeNode>>>, depth: i32, level: i32, nums: &mut Vec<i32>) {
            let Some(rc) = node else { return };
            let n = rc.borrow();
            dfs(n.left.as_ref(), depth + 1, level, nums);
            if depth == level {
                nums.push(n.val);
            }
            dfs(n.right.as_ref(), depth + 1, level, nums);
        }

        let mut nums = Vec::new();
        dfs(root.as_ref(), 0, level, &mut nums);
        if nums.is_empty() {
            -1
        } else {
            nums[nums.len() / 2]
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3831](https://leetcode.cn/problems/median-of-a-binary-search-tree-level/description/) · [LeetCode #3831](https://leetcode.com/problems/median-of-a-binary-search-tree-level/description/)。
