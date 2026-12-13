# [314. 二叉树的垂直遍历 (Binary Tree Vertical Order Traversal) 🔒](https://leetcode.cn/problems/binary-tree-vertical-order-traversal/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`广度优先搜索`、`哈希表`、`二叉树`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/binary-tree-vertical-order-traversal/description/) · [LeetCode 英文题面](https://leetcode.com/problems/binary-tree-vertical-order-traversal/description/) | 源码：[JavaScript](./314%20Binary%20Tree%20Vertical%20Order%20Traversal.js) · [Go](./314%20Binary%20Tree%20Vertical%20Order%20Traversal.go) · [Rust](./314%20Binary%20Tree%20Vertical%20Order%20Traversal.rs)

## 题目描述

<p>给你一个二叉树的根结点，返回其结点按 <strong>垂直方向</strong>（从上到下，逐列）遍历的结果。</p>

<p>如果两个结点在同一行和列，那么顺序则为&nbsp;<strong>从左到右</strong>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>
<img alt="" src="./images/1727276130-UOKFsu-image.png" style="width: 400px; height: 273px;" />
<pre>
<strong>输入：</strong>root = [3,9,20,null,null,15,7]
<strong>输出：</strong>[[9],[3,15],[20],[7]]
</pre>

<p><strong class="example">示例 2：</strong></p>
<img alt="" src="./images/1727276212-bzuKab-image.png" style="width: 400px; height: 253px;" />
<pre>
<strong>输入：</strong>root = [3,9,8,4,0,1,7]
<strong>输出：</strong>[[4],[9],[3,0,1],[8],[7]]
</pre>

<p><strong class="example">示例 3：</strong></p>
<img alt="" src="./images/1727276242-EGdtNz-image.png" style="width: 400px; height: 391px;" />
<pre>
<strong>输入：</strong>root = [1,2,3,4,10,9,11,null,5,null,null,null,null,null,null,null,6]
<strong>输出：</strong>[[4],[2,5],[1,10,9,6],[3],[11]]</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>树中结点的数目在范围 <code>[0, 100]</code> 内</li>
	<li><code>-100 &lt;= Node.val &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：DFS

> **思考**
>
> 竖直遍历按列从左到右、列内从上到下输出。DFS 访问顺序并非层序，同一列可能先深后浅。
>
> 为此在递归中记录深度与横向偏移，按列分桶后再按深度排序。列键排序保证从左到右。

DFS 遍历二叉树，记录每个节点的值、深度，以及横向的偏移量。然后对所有节点按照横向偏移量从小到大排序，再按照深度从小到大排序，最后按照横向偏移量分组。

时间复杂度 $O(n \log \log n)$，空间复杂度 $O(n)$。其中 $n$ 为二叉树的节点个数。

## Solution Explanation (English)

### Solution 1: DFS

> **Thinking**
>
> Vertical order lists columns left to right and, within a column, top to bottom. DFS is not level order, so a column may see a deep node first.
>
> Record depth and horizontal offset, bucket by column, then sort each bucket by depth. Sorting column keys yields left-to-right order.

DFS traverses the binary tree, recording the value, depth, and horizontal offset of each node. Then sort all nodes by horizontal offset from small to large, then by depth from small to large, and finally group by horizontal offset.

The time complexity is $O(n \log \log n)$, and the space complexity is $O(n)$, where $n$ is the number of nodes in the binary tree.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二叉树 root"]) --> A["DFS 遍历树记录每个节点 (col, depth, val)"]
    A --> B["对所有节点按列号 col 升序排序"]
    B --> C["同列内按深度 depth 升序排序 (保持同层从左到右)"]
    C --> D["按相同 col 分桶收集节点值"]
    D --> Z(["返回二维垂直遍历结果"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[314 Binary Tree Vertical Order Traversal.js](./314%20Binary%20Tree%20Vertical%20Order%20Traversal.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/binary-tree-vertical-order-traversal/description/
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
 * @return {number[][]}
 */
var verticalOrder = function(root) {
  if (!root) return [];

  const columns = new Map();
  const queue = [[root, 0]];
  let minCol = 0;
  let maxCol = 0;

  while (queue.length) {
    const [node, col] = queue.shift();
    if (!columns.has(col)) columns.set(col, []);
    columns.get(col).push(node.val);

    if (node.left) {
      queue.push([node.left, col - 1]);
      minCol = Math.min(minCol, col - 1);
    }
    if (node.right) {
      queue.push([node.right, col + 1]);
      maxCol = Math.max(maxCol, col + 1);
    }
  }

  const result = [];
  for (let col = minCol; col <= maxCol; col++) {
    if (columns.has(col)) result.push(columns.get(col));
  }

  return result;
};
```

### Go

> 源码：[314 Binary Tree Vertical Order Traversal.go](./314%20Binary%20Tree%20Vertical%20Order%20Traversal.go)

```go
// @desc see:https://leetcode.com/problems/binary-tree-vertical-order-traversal/description/

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */
func verticalOrder(root *TreeNode) [][]int {
	d := map[int][][]int{}
	var dfs func(*TreeNode, int, int)
	dfs = func(root *TreeNode, depth, offset int) {
		if root == nil {
			return
		}
		d[offset] = append(d[offset], []int{depth, root.Val})
		dfs(root.Left, depth+1, offset-1)
		dfs(root.Right, depth+1, offset+1)
	}
	dfs(root, 0, 0)
	idx := []int{}
	for i := range d {
		idx = append(idx, i)
	}
	sort.Ints(idx)
	ans := [][]int{}
	for _, i := range idx {
		v := d[i]
		sort.SliceStable(v, func(i, j int) bool { return v[i][0] < v[j][0] })
		t := []int{}
		for _, x := range v {
			t = append(t, x[1])
		}
		ans = append(ans, t)
	}
	return ans
}
```

### Rust

> 源码：[314 Binary Tree Vertical Order Traversal.rs](./314%20Binary%20Tree%20Vertical%20Order%20Traversal.rs)

```rust
// @desc see:https://leetcode.com/problems/binary-tree-vertical-order-traversal/description/

use std::cell::RefCell;
use std::collections::{BTreeMap, VecDeque};
use std::rc::Rc;

impl Solution {
    pub fn vertical_order(root: Option<Rc<RefCell<TreeNode>>>) -> Vec<Vec<i32>> {
        let Some(root_rc) = root else {
            return Vec::new();
        };
        let mut cols: BTreeMap<i32, Vec<i32>> = BTreeMap::new();
        let mut q = VecDeque::new();
        q.push_back((root_rc, 0));
        while let Some((rc, offset)) = q.pop_front() {
            let n = rc.borrow();
            cols.entry(offset).or_default().push(n.val);
            if let Some(left) = &n.left {
                q.push_back((left.clone(), offset - 1));
            }
            if let Some(right) = &n.right {
                q.push_back((right.clone(), offset + 1));
            }
        }
        cols.into_values().collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #314](https://leetcode.cn/problems/binary-tree-vertical-order-traversal/description/) · [LeetCode #314](https://leetcode.com/problems/binary-tree-vertical-order-traversal/description/)。
