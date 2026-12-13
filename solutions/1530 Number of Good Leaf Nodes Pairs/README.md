# [1530. 好叶子节点对的数量 (Number of Good Leaf Nodes Pairs)](https://leetcode.cn/problems/number-of-good-leaf-nodes-pairs/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`二叉树`、`树形 DP`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-good-leaf-nodes-pairs/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-good-leaf-nodes-pairs/description/) | 源码：[JavaScript](./1530%20Number%20of%20Good%20Leaf%20Nodes%20Pairs.js) · [Go](./1530%20Number%20of%20Good%20Leaf%20Nodes%20Pairs.go) · [Rust](./1530%20Number%20of%20Good%20Leaf%20Nodes%20Pairs.rs)

## 题目描述

<p>给你二叉树的根节点 <code>root</code> 和一个整数 <code>distance</code> 。</p>

<p>如果二叉树中两个 <strong>叶</strong> 节点之间的 <strong>最短路径长度</strong> 小于或者等于 <code>distance</code> ，那它们就可以构成一组 <strong>好叶子节点对</strong> 。</p>

<p>返回树中 <strong>好叶子节点对的数量</strong> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p>&nbsp;</p>

<p><img alt="" src="./images/e1.jpg" style="height: 321px; width: 321px;"></p>

<pre><strong>输入：</strong>root = [1,2,3,null,4], distance = 3
<strong>输出：</strong>1
<strong>解释：</strong>树的叶节点是 3 和 4 ，它们之间的最短路径的长度是 3 。这是唯一的好叶子节点对。
</pre>

<p><strong>示例 2：</strong></p>

<p><img alt="" src="./images/e2.jpg" style="height: 321px; width: 441px;"></p>

<pre><strong>输入：</strong>root = [1,2,3,4,5,6,7], distance = 3
<strong>输出：</strong>2
<strong>解释：</strong>好叶子节点对为 [4,5] 和 [6,7] ，最短路径长度都是 2 。但是叶子节点对 [4,6] 不满足要求，因为它们之间的最短路径长度为 4 。
</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>root = [7,1,4,6,null,5,3,null,null,null,null,null,2], distance = 3
<strong>输出：</strong>1
<strong>解释：</strong>唯一的好叶子节点对是 [2,5] 。
</pre>

<p><strong>示例 4：</strong></p>

<pre><strong>输入：</strong>root = [100], distance = 1
<strong>输出：</strong>0
</pre>

<p><strong>示例 5：</strong></p>

<pre><strong>输入：</strong>root = [1,1,1], distance = 2
<strong>输出：</strong>1
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>tree</code> 的节点数在 <code>[1, 2^10]</code> 范围内。</li>
	<li>每个节点的值都在 <code>[1, 100]</code> 之间。</li>
	<li><code>1 &lt;= distance &lt;= 10</code></li>
</ul>

## 解题思路（中文）

### 方法一：递归

> **思考**
>
> 统计叶到叶距离不超过 $\textit{distance}$ 的对数。若对每对叶子求 LCA，叶子数平方再乘树高，在最坏链状树上偏大。一对好叶子要么同在一侧子树，要么分属左右子树。
>
> 答案拆成左子树内部、右子树内部、以及跨越根的三部分。跨越部分只需左右两侧「到当前根距离为 $d$」的叶子计数，对距离之和不超过限制的桶做乘积。 $\textit{distance}\le 10$，桶很小，递归统计即可。

题目求一个二叉树好叶子节点的对数，答案可以拆分为三部分之和：左子树好叶子节点的对数、右子树好叶子节点的对数，以及左子树叶子节点与右子树叶子节点组成的好叶子节点的对数。

递归求解即可。

时间复杂度 $O(nd^2h)$，空间复杂度 $O(h)$。其中 $n$ 是二叉树的节点数，而 $h$ 和 $d$ 分别是二叉树的高度和距离限制。

## Solution Explanation (English)

### Solution 1: Recursion

> **Thinking**
>
> Count leaf pairs whose distance is at most $\textit{distance}$. Pairwise LCA queries cost roughly (number of leaves)$^2$ times height, which is heavy on a chain. A good pair lies entirely in one subtree or straddles the current root.
>
> Split the answer into the left subtree, the right subtree, and pairs that cross the root. The crossing term only needs, on each side, a histogram of leaf distances to this root; buckets whose distances sum to at most the limit contribute a product. $\textit{distance}\le 10$, so the histograms stay tiny.

The problem asks for the number of good leaf node pairs in a binary tree. The answer can be divided into three parts: the number of good leaf node pairs in the left subtree, the number of good leaf node pairs in the right subtree, and the number of good leaf node pairs formed by leaf nodes from the left subtree and leaf nodes from the right subtree.

We can solve this recursively.

The time complexity is $O(nd^2h)$, and the space complexity is $O(h)$, where $n$ is the number of nodes in the binary tree, and $h$ and $d$ are the height of the binary tree and the distance limit, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 root 与 distance"]) --> A["后序递归收集左右子树各深度叶子计数"]
    A --> B["枚举满足 d1 + d2 ≤ distance 的深度对累加乘积到 ans"]
    B --> C["将左右子树深度各加 1（不超上限）合并返回给父节点"]
    C --> Z(["递归结束返回好叶子对总数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1530 Number of Good Leaf Nodes Pairs.js](./1530%20Number%20of%20Good%20Leaf%20Nodes%20Pairs.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-good-leaf-nodes-pairs/description/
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
 * @param {number} distance
 * @return {number}
 */
var countPairs = function (root, distance) {
    const pairs = [];

    const dfs = node => {
        if (!node) return [];
        if (!node.left && !node.right) return [[node.val, 1]];

        const left = dfs(node.left);
        const right = dfs(node.right);

        for (const [x, dx] of left) {
            for (const [y, dy] of right) {
                if (dx + dy <= distance) {
                    pairs.push([x, y]);
                }
            }
        }

        const res = [];
        for (const arr of [left, right]) {
            for (const x of arr) {
                if (++x[1] <= distance) res.push(x);
            }
        }

        return res;
    };

    dfs(root);

    return pairs.length;
};
```

### Go

> 源码：[1530 Number of Good Leaf Nodes Pairs.go](./1530%20Number%20of%20Good%20Leaf%20Nodes%20Pairs.go)

```go
// @desc see:https://leetcode.com/problems/number-of-good-leaf-nodes-pairs/description/

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */
func countPairs(root *TreeNode, distance int) int {
	if root == nil {
		return 0
	}
	ans := countPairs(root.Left, distance) + countPairs(root.Right, distance)
	cnt1 := make([]int, distance)
	cnt2 := make([]int, distance)
	dfs(root.Left, cnt1, 1)
	dfs(root.Right, cnt2, 1)
	for i, v1 := range cnt1 {
		for j, v2 := range cnt2 {
			if i+j <= distance {
				ans += v1 * v2
			}
		}
	}
	return ans
}

func dfs(root *TreeNode, cnt []int, i int) {
	if root == nil || i >= len(cnt) {
		return
	}
	if root.Left == nil && root.Right == nil {
		cnt[i]++
		return
	}
	dfs(root.Left, cnt, i+1)
	dfs(root.Right, cnt, i+1)
}
```

### Rust

> 源码：[1530 Number of Good Leaf Nodes Pairs.rs](./1530%20Number%20of%20Good%20Leaf%20Nodes%20Pairs.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-good-leaf-nodes-pairs/description/

use std::cell::RefCell;
use std::rc::Rc;

impl Solution {
    fn helper(node: &TreeNode, distance_minus_2: usize, result: &mut i32) -> [u16; 9] {
        assert!(distance_minus_2 < 9);

        let mut distances = match (
            node.left.as_deref().map(RefCell::borrow),
            node.right.as_deref().map(RefCell::borrow),
        ) {
            (None, None) => return [1, 0, 0, 0, 0, 0, 0, 0, 0],
            (None, Some(child)) | (Some(child), None) => {
                let mut distances = Self::helper(&child, distance_minus_2, result);

                for i in (0..distance_minus_2).rev() {
                    distances[i + 1] = distances[i];
                }

                distances
            }
            (Some(left), Some(right)) => {
                let mut left_distances = Self::helper(&left, distance_minus_2, result);
                let right_distances = Self::helper(&right, distance_minus_2, result);
                let mut total_left_count = 0;

                for i in 0..=distance_minus_2 {
                    total_left_count += left_distances[i];
                    *result += i32::from(total_left_count) * i32::from(right_distances[distance_minus_2 - i]);
                }

                for i in (0..distance_minus_2).rev() {
                    left_distances[i + 1] = left_distances[i] + right_distances[i];
                }

                left_distances
            }
        };

        distances[0] = 0;

        distances
    }

    pub fn count_pairs(root: Option<Rc<RefCell<TreeNode>>>, distance: i32) -> i32 {
        let distance = distance.cast_unsigned();
        let mut result = 0;

        if distance >= 2 {
            Self::helper(&root.unwrap().borrow(), distance as usize - 2, &mut result);
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1530](https://leetcode.cn/problems/number-of-good-leaf-nodes-pairs/description/) · [LeetCode #1530](https://leetcode.com/problems/number-of-good-leaf-nodes-pairs/description/)。
