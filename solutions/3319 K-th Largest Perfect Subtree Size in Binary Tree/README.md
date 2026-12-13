# [3319. 第 K 大的完美二叉子树的大小 (K-th Largest Perfect Subtree Size in Binary Tree)](https://leetcode.cn/problems/k-th-largest-perfect-subtree-size-in-binary-tree/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`二叉树`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/k-th-largest-perfect-subtree-size-in-binary-tree/description/) · [LeetCode 英文题面](https://leetcode.com/problems/k-th-largest-perfect-subtree-size-in-binary-tree/description/) | 源码：[JavaScript](./3319%20K-th%20Largest%20Perfect%20Subtree%20Size%20in%20Binary%20Tree.js) · [Go](./3319%20K-th%20Largest%20Perfect%20Subtree%20Size%20in%20Binary%20Tree.go) · [Rust](./3319%20K-th%20Largest%20Perfect%20Subtree%20Size%20in%20Binary%20Tree.rs)

## 题目描述

<p>给你一棵 <strong>二叉树 </strong>的根节点 <code>root</code> 和一个整数<code>k</code>。</p>

<p>返回第 <code>k</code> 大的 <strong>完美二叉</strong><span data-keyword="subtree"><strong>子树</strong> </span>的大小，如果不存在则返回 <code>-1</code>。</p>

<p><strong>完美二叉树 </strong>是指所有叶子节点都在同一层级的树，且每个父节点恰有两个子节点。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">root = [5,3,6,5,2,5,7,1,8,null,null,6,8], k = 2</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<p><img alt="" src="./images/tmpresl95rp-1.png" style="width: 400px; height: 173px;" /></p>

<p>完美二叉子树的根节点在图中以黑色突出显示。它们的大小按非递增顺序排列为 <code>[3, 3, 1, 1, 1, 1, 1, 1]</code>。<br />
第 <code>2</code> 大的完美二叉子树的大小是 3。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">root = [1,2,3,4,5,6,7], k = 1</span></p>

<p><strong>输出：</strong> <span class="example-io">7</span></p>

<p><strong>解释：</strong></p>

<p><img alt="" src="./images/tmp_s508x9e-1.png" style="width: 300px; height: 189px;" /></p>

<p>完美二叉子树的大小按非递增顺序排列为 <code>[7, 3, 3, 1, 1, 1, 1]</code>。最大的完美二叉子树的大小是 7。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">root = [1,2,3,null,4], k = 3</span></p>

<p><strong>输出：</strong> <span class="example-io">-1</span></p>

<p><strong>解释：</strong></p>

<p><img alt="" src="./images/tmp74xnmpj4-1.png" style="width: 250px; height: 225px;" /></p>

<p>完美二叉子树的大小按非递增顺序排列为 <code>[1, 1]</code>。完美二叉子树的数量少于 3。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>树中的节点数目在 <code>[1, 2000]</code> 范围内。</li>
	<li><code>1 &lt;= Node.val &lt;= 2000</code></li>
	<li><code>1 &lt;= k &lt;= 1024</code></li>
</ul>

## 解题思路（中文）

### 方法一：DFS + 排序

> **思考**
>
> 完美二叉子树要求左右子树同为完美且大小相等。 $n \le 2000$，一次后序遍历即可收集全部合格大小。
>
> 空树视为大小 $0$ 的完美树。若左右返回值相等且非负，则当前子树也完美，记下 $l+r+1$；否则向上返回 $-1$。
>
> 收集后降序排列，不足 $k$ 个则返回 $-1$，否则取第 $k$ 大。

我们定义一个函数 $\textit{dfs}$，用于计算以当前节点为根节点的完美二叉子树的大小，用一个数组 $\textit{nums}$ 记录所有完美二叉子树的大小。如果以当前节点为根节点的子树不是完美二叉子树，则返回 $-1$。

函数 $\textit{dfs}$ 的执行过程如下：

1. 如果当前节点为空，则返回 $0$；
2. 递归计算左子树和右子树的完美二叉子树的大小，分别记为 $l$ 和 $r$；
3. 如果左子树和右子树的大小不相等，或者左子树和右子树的大小小于 $0$，则返回 $-1$；
4. 计算当前节点的完美二叉子树的大小 $\textit{cnt} = l + r + 1$，并将 $\textit{cnt}$ 添加到数组 $\textit{nums}$ 中；
5. 返回 $\textit{cnt}$。

我们调用 $\textit{dfs}$ 函数计算出所有完美二叉子树的大小，如果数组 $\textit{nums}$ 的长度小于 $k$，则返回 $-1$，否则对数组 $\textit{nums}$ 进行降序排序，返回第 $k$ 大的完美二叉子树的大小。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 是二叉树的节点数。

## Solution Explanation (English)

### Solution 1: DFS + Sorting

> **Thinking**
>
> A perfect binary subtree needs two perfect children of equal size. With $n \le 2000$, one post-order walk can collect every valid size.
>
> An empty tree has size $0$. If both children return the same non-negative size, the current tree is perfect and we record $l+r+1$; otherwise we return $-1$.
>
> After sorting the sizes descending, we return the $k$-th or $-1$ if fewer than $k$ exist.

We define a function $\textit{dfs}$ to calculate the size of the perfect binary subtree rooted at the current node, using an array $\textit{nums}$ to record the sizes of all perfect binary subtrees. If the subtree rooted at the current node is not a perfect binary subtree, it returns $-1$.

The execution process of the function $\textit{dfs}$ is as follows:

1. If the current node is null, return $0$;
2. Recursively calculate the sizes of the perfect binary subtrees of the left and right subtrees, denoted as $l$ and $r$ respectively;
3. If the sizes of the left and right subtrees are not equal, or if the sizes of the left and right subtrees are less than $0$, return $-1$;
4. Calculate the size of the perfect binary subtree rooted at the current node $\textit{cnt} = l + r + 1$, and add $\textit{cnt}$ to the array $\textit{nums}$;
5. Return $\textit{cnt}$.

We call the $\textit{dfs}$ function to calculate the sizes of all perfect binary subtrees. If the length of the array $\textit{nums}$ is less than $k$, return $-1$. Otherwise, sort the array $\textit{nums}$ in descending order and return the $k$-th largest perfect binary subtree size.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the number of nodes in the binary tree.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二叉树 root 与整数 k"]) --> A["后序遍历 dfs(node)，空节点返回 0"]
    A --> B["递归获取左子树大小 l 与右子树大小 r"]
    B --> C{"l ≥ 0 且 l = r?"}
    C -->|"是"| D["记入完美子树大小 l + r + 1 并向上返回该值"]
    C -->|"否"| E["非完美子树，向上返回 -1"]
    D --> F["所有完美子树大小按降序排序"]
    E --> F
    F --> Z(["若数量 ≥ k 返回第 k 项，否则返回 -1"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3319 K-th Largest Perfect Subtree Size in Binary Tree.js](./3319%20K-th%20Largest%20Perfect%20Subtree%20Size%20in%20Binary%20Tree.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/k-th-largest-perfect-subtree-size-in-binary-tree/description/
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
 * @param {number} k
 * @return {number}
 */
function kthLargestPerfectSubtree(root, k) {
    const nums = [];
    const dfs = (root)=>{
        if (!root) {
            return 0;
        }
        const l = dfs(root.left);
        const r = dfs(root.right);
        if (l < 0 || l !== r) {
            return -1;
        }
        const cnt = l + r + 1;
        nums.push(cnt);
        return cnt;
    };
    dfs(root);
    if (nums.length < k) {
        return -1;
    }
    return nums.sort((a, b)=>b - a)[k - 1];
}
```

### Go

> 源码：[3319 K-th Largest Perfect Subtree Size in Binary Tree.go](./3319%20K-th%20Largest%20Perfect%20Subtree%20Size%20in%20Binary%20Tree.go)

```go
// @desc see:https://leetcode.com/problems/k-th-largest-perfect-subtree-size-in-binary-tree/description/

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */
func kthLargestPerfectSubtree(root *TreeNode, k int) int {
	nums := []int{}
	var dfs func(*TreeNode) int
	dfs = func(root *TreeNode) int {
		if root == nil {
			return 0
		}
		l, r := dfs(root.Left), dfs(root.Right)
		if l < 0 || l != r {
			return -1
		}
		cnt := l + r + 1
		nums = append(nums, cnt)
		return cnt
	}
	dfs(root)
	if len(nums) < k {
		return -1
	}
	sort.Sort(sort.Reverse(sort.IntSlice(nums)))
	return nums[k-1]
}
```

### Rust

> 源码：[3319 K-th Largest Perfect Subtree Size in Binary Tree.rs](./3319%20K-th%20Largest%20Perfect%20Subtree%20Size%20in%20Binary%20Tree.rs)

```rust
// @desc see:https://leetcode.com/problems/k-th-largest-perfect-subtree-size-in-binary-tree/description/

use std::cell::RefCell;
use std::cmp::Reverse;
use std::rc::Rc;

impl Solution {
    fn check(node: Option<&RefCell<TreeNode>>, depths: &mut Vec<u32>) -> u32 {
        node.map_or(0, |node| {
            let node = node.borrow();
            let left_depth = Self::check(node.left.as_deref(), depths);
            let right_depth = Self::check(node.right.as_deref(), depths);

            if left_depth == right_depth && left_depth != u32::MAX {
                let depth = left_depth + 1;

                depths.push(depth);

                depth
            } else {
                u32::MAX
            }
        })
    }

    pub fn kth_largest_perfect_subtree(root: Option<Rc<RefCell<TreeNode>>>, k: i32) -> i32 {
        let k = k.cast_unsigned() as usize;
        let mut sizes = Vec::new();

        Self::check(root.as_deref(), &mut sizes);

        let index = k - 1;

        if index < sizes.len() {
            (1 << *sizes.select_nth_unstable_by_key(index, |&depth| Reverse(depth)).1) - 1
        } else {
            -1
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3319](https://leetcode.cn/problems/k-th-largest-perfect-subtree-size-in-binary-tree/description/) · [LeetCode #3319](https://leetcode.com/problems/k-th-largest-perfect-subtree-size-in-binary-tree/description/)。
