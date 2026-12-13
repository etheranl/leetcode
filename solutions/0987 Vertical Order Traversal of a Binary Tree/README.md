# [987. 二叉树的垂序遍历 (Vertical Order Traversal of a Binary Tree)](https://leetcode.cn/problems/vertical-order-traversal-of-a-binary-tree/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`广度优先搜索`、`哈希表`、`二叉树`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/vertical-order-traversal-of-a-binary-tree/description/) · [LeetCode 英文题面](https://leetcode.com/problems/vertical-order-traversal-of-a-binary-tree/description/) | 源码：[JavaScript](./987%20Vertical%20Order%20Traversal%20of%20a%20Binary%20Tree.js) · [Go](./987%20Vertical%20Order%20Traversal%20of%20a%20Binary%20Tree.go) · [Rust](./987%20Vertical%20Order%20Traversal%20of%20a%20Binary%20Tree.rs)

## 题目描述

<p>给你二叉树的根结点 <code>root</code> ，请你设计算法计算二叉树的<em> </em><strong>垂序遍历</strong> 序列。</p>

<p>对位于&nbsp;<code>(row, col)</code>&nbsp;的每个结点而言，其左右子结点分别位于&nbsp;<code>(row + 1, col - 1)</code>&nbsp;和&nbsp;<code>(row + 1, col + 1)</code> 。树的根结点位于 <code>(0, 0)</code> 。</p>

<p>二叉树的 <strong>垂序遍历</strong> 从最左边的列开始直到最右边的列结束，按列索引每一列上的所有结点，形成一个按出现位置从上到下排序的有序列表。如果同行同列上有多个结点，则按结点的值从小到大进行排序。</p>

<p>返回二叉树的 <strong>垂序遍历</strong> 序列。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>
<img alt="" src="./images/vtree1.jpg" style="width: 431px; height: 304px;" />
<pre>
<strong>输入：</strong>root = [3,9,20,null,null,15,7]
<strong>输出：</strong>[[9],[3,15],[20],[7]]
<strong>解释：</strong>
列 -1 ：只有结点 9 在此列中。
列  0 ：只有结点 3 和 15 在此列中，按从上到下顺序。
列  1 ：只有结点 20 在此列中。
列  2 ：只有结点 7 在此列中。</pre>

<p><strong class="example">示例 2：</strong></p>
<img alt="" src="./images/vtree2.jpg" style="width: 512px; height: 304px;" />
<pre>
<strong>输入：</strong>root = [1,2,3,4,5,6,7]
<strong>输出：</strong>[[4],[2],[1,5,6],[3],[7]]
<strong>解释：</strong>
列 -2 ：只有结点 4 在此列中。
列 -1 ：只有结点 2 在此列中。
列  0 ：结点 1 、5 和 6 都在此列中。
          1 在上面，所以它出现在前面。
          5 和 6 位置都是 (2, 0) ，所以按值从小到大排序，5 在 6 的前面。
列  1 ：只有结点 3 在此列中。
列  2 ：只有结点 7 在此列中。
</pre>

<p><strong class="example">示例 3：</strong></p>
<img alt="" src="./images/vtree3.jpg" style="width: 512px; height: 304px;" />
<pre>
<strong>输入：</strong>root = [1,2,3,4,6,5,7]
<strong>输出：</strong>[[4],[2],[1,5,6],[3],[7]]
<strong>解释：</strong>
这个示例实际上与示例 2 完全相同，只是结点 5 和 6 在树中的位置发生了交换。
因为 5 和 6 的位置仍然相同，所以答案保持不变，仍然按值从小到大排序。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>树中结点数目总数在范围 <code>[1, 1000]</code> 内</li>
	<li><code>0 &lt;= Node.val &lt;= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一：DFS + 排序

> **思考**
>
> 按列从左到右输出结点，同列先按行、再按值排序。DFS 记下 $(\textit{col},\textit{row},\textit{val})$，一次排序即可按题目规定的三关键字分组输出。

我们设计一个函数 $\textit{dfs}(\textit{root}, i, j)$，其中 $i$ 和 $j$ 表示当前节点的行和列。我们可以通过深度优先搜索的方式，将节点的行和列信息记录下来，存储在一个数组或列表 $\textit{nodes}$ 中，然后对 $\textit{nodes}$ 按照列、行、值的顺序进行排序。

接着，我们遍历 $\textit{nodes}$，将相同列的节点值放到同一个列表中，最后返回这些列表。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 是二叉树的节点数。

## Solution Explanation (English)

### Solution 1: DFS + Sorting

> **Thinking**
>
> Report nodes left to right by column, and within a column by row then value. DFS records $(\textit{col},\textit{row},\textit{val})$; one sort groups them in the required order.

We design a function $\textit{dfs}(\textit{root}, i, j)$, where $i$ and $j$ represent the row and column of the current node. We can record the row and column information of the nodes through depth-first search, store it in an array or list $\textit{nodes}$, and then sort $\textit{nodes}$ in the order of column, row, and value.

Next, we traverse $\textit{nodes}$, putting the values of nodes in the same column into the same list, and finally return these lists.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the number of nodes in the binary tree.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二叉树 root"]) --> A["DFS 遍历并记录三元组 (col, row, val)"]
    A --> B["按 col 升序, row 升序, val 升序排序"]
    B --> C["初始化结果 res 与上一列标记 prevCol"]
    C --> D{"遍历排序后节点: col ≠ prevCol?"}
    D -->|"是"| E["新建列分组并更新 prevCol"]
    D -->|"否"| F["加入当前列分组"]
    E --> F
    F --> Z(["遍历结束返回 res"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[987 Vertical Order Traversal of a Binary Tree.js](./987%20Vertical%20Order%20Traversal%20of%20a%20Binary%20Tree.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/vertical-order-traversal-of-a-binary-tree/description/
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
function verticalTraversal(root) {
    const nodes = [];
    const dfs = (root, i, j)=>{
        if (!root) {
            return;
        }
        nodes.push([
            j,
            i,
            root.val
        ]);
        dfs(root.left, i + 1, j - 1);
        dfs(root.right, i + 1, j + 1);
    };
    dfs(root, 0, 0);
    nodes.sort((a, b)=>a[0] - b[0] || a[1] - b[1] || a[2] - b[2]);
    const ans = [];
    let prev = -2000;
    for (const [j, _, val] of nodes){
        if (j !== prev) {
            prev = j;
            ans.push([]);
        }
        ans.at(-1).push(val);
    }
    return ans;
}
```

### Go

> 源码：[987 Vertical Order Traversal of a Binary Tree.go](./987%20Vertical%20Order%20Traversal%20of%20a%20Binary%20Tree.go)

```go
// @desc see:https://leetcode.com/problems/vertical-order-traversal-of-a-binary-tree/description/

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */
func verticalTraversal(root *TreeNode) (ans [][]int) {
	nodes := [][3]int{}
	var dfs func(*TreeNode, int, int)
	dfs = func(root *TreeNode, i, j int) {
		if root == nil {
			return
		}
		nodes = append(nodes, [3]int{j, i, root.Val})
		dfs(root.Left, i+1, j-1)
		dfs(root.Right, i+1, j+1)
	}
	dfs(root, 0, 0)
	sort.Slice(nodes, func(i, j int) bool {
		a, b := nodes[i], nodes[j]
		return a[0] < b[0] || a[0] == b[0] && (a[1] < b[1] || a[1] == b[1] && a[2] < b[2])
	})
	prev := -2000
	for _, node := range nodes {
		j, val := node[0], node[2]
		if j != prev {
			ans = append(ans, nil)
			prev = j
		}
		ans[len(ans)-1] = append(ans[len(ans)-1], val)
	}
	return
}
```

### Rust

> 源码：[987 Vertical Order Traversal of a Binary Tree.rs](./987%20Vertical%20Order%20Traversal%20of%20a%20Binary%20Tree.rs)

```rust
// @desc see:https://leetcode.com/problems/vertical-order-traversal-of-a-binary-tree/description/

use std::cell::RefCell;
use std::collections::{HashMap, VecDeque};
use std::rc::Rc;

impl Solution {
    fn new_cell(row: u16, value: i32) -> HashMap<u16, Vec<i32>> {
        HashMap::from([(row, vec![value])])
    }

    fn helper(
        node: Option<&RefCell<TreeNode>>,
        row: u16,
        column: i16,
        cells: &mut VecDeque<HashMap<u16, Vec<i32>>>,
        start_column: &mut i16,
    ) {
        if let Some(node) = node.map(RefCell::borrow) {
            let index = (column - *start_column) as usize;

            if let Some(column) = cells.get_mut(index) {
                column
                    .entry(row)
                    .and_modify(|values| values.push(node.val))
                    .or_insert_with(|| vec![node.val]);
            } else if index == cells.len() {
                cells.push_back(Self::new_cell(row, node.val));
            } else {
                cells.push_front(Self::new_cell(row, node.val));

                *start_column -= 1;
            }

            Self::helper(node.left.as_deref(), row + 1, column - 1, cells, start_column);
            Self::helper(node.right.as_deref(), row + 1, column + 1, cells, start_column);
        }
    }

    pub fn vertical_traversal(root: Option<Rc<RefCell<TreeNode>>>) -> Vec<Vec<i32>> {
        let mut cells = VecDeque::new();

        Self::helper(root.as_deref(), 0, 0, &mut cells, &mut 0);

        cells
            .into_iter()
            .map(|column| {
                let mut rows = column.into_iter().collect::<Vec<_>>();

                rows.sort_unstable_by_key(|&(row, _)| row);

                rows.into_iter()
                    .flat_map(|(_, mut cells)| {
                        cells.sort_unstable();

                        cells
                    })
                    .collect()
            })
            .collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #987](https://leetcode.cn/problems/vertical-order-traversal-of-a-binary-tree/description/) · [LeetCode #987](https://leetcode.com/problems/vertical-order-traversal-of-a-binary-tree/description/)。
