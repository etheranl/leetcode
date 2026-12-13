# [663. 均匀树划分 (Equal Tree Partition) 🔒](https://leetcode.cn/problems/equal-tree-partition/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`二叉树`
>
> [力扣中文题面](https://leetcode.cn/problems/equal-tree-partition/description/) · [LeetCode 英文题面](https://leetcode.com/problems/equal-tree-partition/description/) | 源码：[JavaScript](./663%20Equal%20Tree%20Partition.js) · [Go](./663%20Equal%20Tree%20Partition.go) · [Rust](./663%20Equal%20Tree%20Partition.rs)

## 题目描述

<p>给你一棵二叉树的根节点 <code>root</code>，如果你可以通过去掉原始树上的一条边将树分成两棵节点值之和相等的子树，则返回 <code>true</code>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>
<img alt="" src="./images/split1-tree.jpg" style="width: 500px; height: 204px;" />
<pre>
<strong>输入：</strong>root = [5,10,10,null,null,2,3]
<strong>输出：</strong>true
</pre>

<p><strong class="example">示例 2：</strong></p>
<img alt="" src="./images/split2-tree.jpg" style="width: 277px; height: 302px;" />
<pre>
<strong>输入：</strong>root = [1,2,10,null,null,2,20]
<strong>输出：</strong>false
<strong>解释：</strong>在树上移除一条边无法将树分成两棵节点值之和相等的子树。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>树中节点数目在 <code>[1, 10<sup>4</sup>]</code> 范围内。</li>
	<li><code>-10<sup>5</sup> &lt;= Node.val &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 删一条边使两棵子树节点和相等。枚举每条边再分别求和是平方级。
>
> 一次后序得到整树和 $s$；若 $s$ 为奇数则不可能。记下除根以外的所有子树和，存在 $s/2$ 即说明可在该子树处切开。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Delete one edge so the two sides have equal sums. Re-summing for every edge is quadratic.
>
> One postorder pass yields the total $s$. If $s$ is odd it is impossible. Store every subtree sum except the whole tree; $s/2$ among them means that cut works.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二叉树根节点 root"]) --> A["后序遍历递归计算每个子树的节点和"]
    A --> B["将除根节点外的所有子树和存入列表 sums"]
    B --> C["记整棵树总和为 total"]
    C --> D{"total 为偶数且 sums 中包含 total / 2?"}
    D -->|"是"| T(["返回 true"])
    D -->|"否"| F(["返回 false"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[663 Equal Tree Partition.js](./663%20Equal%20Tree%20Partition.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/equal-tree-partition/description/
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
 * @return {boolean}
 */
var checkEqualTree = function(root) {
  const subtreeSums = new Set();
  const totalSum = calculateSum(root);

  return totalSum % 2 === 0 && subtreeSums.has(totalSum / 2);

  function calculateSum(node) {
    if (!node) return 0;

    const leftSum = calculateSum(node.left);
    const rightSum = calculateSum(node.right);
    const currentSum = node.val + leftSum + rightSum;

    if (node !== root) {
      subtreeSums.add(currentSum);
    }

    return currentSum;
  }
};
```

### Go

> 源码：[663 Equal Tree Partition.go](./663%20Equal%20Tree%20Partition.go)

```go
// @desc see:https://leetcode.com/problems/equal-tree-partition/description/

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */
func checkEqualTree(root *TreeNode) bool {
	var seen []int
	var sum func(root *TreeNode) int
	sum = func(root *TreeNode) int {
		if root == nil {
			return 0
		}
		l, r := sum(root.Left), sum(root.Right)
		s := l + r + root.Val
		seen = append(seen, s)
		return s
	}

	s := sum(root)
	if s%2 != 0 {
		return false
	}
	seen = seen[:len(seen)-1]
	for _, v := range seen {
		if v == s/2 {
			return true
		}
	}
	return false
}
```

### Rust

> 源码：[663 Equal Tree Partition.rs](./663%20Equal%20Tree%20Partition.rs)

```rust
// @desc see:https://leetcode.com/problems/equal-tree-partition/description/

use std::cell::RefCell;
use std::rc::Rc;

impl Solution {
    pub fn check_equal_tree(root: Option<Rc<RefCell<TreeNode>>>) -> bool {
        fn sum(node: &Option<Rc<RefCell<TreeNode>>>, seen: &mut Vec<i64>) -> i64 {
            let Some(rc) = node else {
                return 0;
            };
            let n = rc.borrow();
            let s = sum(&n.left, seen) + sum(&n.right, seen) + n.val as i64;
            seen.push(s);
            s
        }

        let mut seen = Vec::new();
        let total = sum(&root, &mut seen);
        if total % 2 != 0 {
            return false;
        }
        seen.pop();
        seen.contains(&(total / 2))
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #663](https://leetcode.cn/problems/equal-tree-partition/description/) · [LeetCode #663](https://leetcode.com/problems/equal-tree-partition/description/)。
