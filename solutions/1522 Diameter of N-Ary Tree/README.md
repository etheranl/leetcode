# [1522. N 叉树的直径 (Diameter of N-Ary Tree) 🔒](https://leetcode.cn/problems/diameter-of-n-ary-tree/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`树形 DP`
>
> [力扣中文题面](https://leetcode.cn/problems/diameter-of-n-ary-tree/description/) · [LeetCode 英文题面](https://leetcode.com/problems/diameter-of-n-ary-tree/description/) | 源码：[JavaScript](./1522%20Diameter%20of%20N-Ary%20Tree.js) · [Go](./1522%20Diameter%20of%20N-Ary%20Tree.go) · [Rust](./1522%20Diameter%20of%20N-Ary%20Tree.rs)

## 题目描述

<p>给定一棵 <code>N 叉树</code> 的根节点&nbsp;<code>root</code>&nbsp;，计算这棵树的直径长度。</p>

<p>N 叉树的直径指的是树中任意两个节点间路径中<strong> 最长 </strong>路径的长度。这条路径可能经过根节点，也可能不经过根节点。</p>

<p><em>（N 叉树的输入序列以层序遍历的形式给出，每组子节点用 null 分隔）</em></p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/sample_2_1897.png" style="height:173px; width:324px" /></p>

<pre>
<strong>输入：</strong>root = [1,null,3,2,4,null,5,6]
<strong>输出：</strong>3
<strong>解释：</strong>直径如图中红线所示。</pre>

<p><strong>示例 2：</strong></p>

<p><strong><img alt="" src="./images/sample_1_1897.png" style="height:246px; width:253px" /></strong></p>

<pre>
<strong>输入：</strong>root = [1,null,2,null,3,4,null,5,null,6]
<strong>输出：</strong>4
</pre>

<p><strong>示例 3：</strong></p>

<p><img alt="" src="./images/sample_3_1897.png" style="height:326px; width:369px" /></p>

<pre>
<strong>输入:</strong> root = [1,null,2,3,4,5,null,null,6,7,null,8,null,9,10,null,null,11,null,12,null,13,null,null,14]
<strong>输出:</strong> 7
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>N 叉树的深度小于或等于&nbsp;<code>1000</code>&nbsp;。</li>
	<li>节点的总个数在&nbsp;<code>[0,&nbsp;10^4]</code>&nbsp;间。</li>
</ul>

## 解题思路（中文）

### 方法一：DFS（后序求直径）

> **思考**
>
> 求 $N$ 叉树直径，即最远两点的距离。树的规模可达数千，两次任意遍历若实现不当会重复走边。直径必经过某节点的两条最深子树路径。
>
> 后序 DFS 对每个节点收集子节点高度，用最大的两个高度之和更新全局直径，并返回该节点高度。一次遍历同时得到所有候选，无需建额外图。

后序遍历每个节点，记录两棵最深子树的高度 $m_1$、 $m_2$，用 $m_1+m_2$ 更新直径。子树高度为最深孩子高度加 $1$。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为节点个数。

## Solution Explanation (English)

### Solution 1: DFS (Post-order Diameter)

> **Thinking**
>
> The diameter of an $N$-ary tree is the longest distance between two nodes. The tree can have thousands of nodes, so careless double walks waste work. The diameter through a node is the sum of its two deepest child heights.
>
> A post-order DFS gathers child heights, updates a global answer with the sum of the two largest, and returns the node's own height. One traversal examines every candidate without building another graph.

Traverse each node in post-order, record the two deepest child heights $m_1$ and $m_2$, and update the diameter with $m_1+m_2$. The height of a subtree is one plus the deepest child height.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the number of nodes.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 N 叉树根节点 root"]) --> A["后序遍历节点 node"]
    A --> B["遍历全部子节点收集最大与次大深度 m1, m2"]
    B --> C["用 m1 + m2 更新全局直径 maxDiameter"]
    C --> D["向上返回当前子树深度 m1 + 1"]
    D --> Z(["递归完成返回 maxDiameter"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1522 Diameter of N-Ary Tree.js](./1522%20Diameter%20of%20N-Ary%20Tree.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/diameter-of-n-ary-tree/description/
 */

/**
 * // Definition for a _Node.
 * function _Node(val, children) {
 *    this.val = val === undefined ? 0 : val;
 *    this.children = children === undefined ? [] : children;
 * };
 */

/**
 * @param {_Node} root
 * @return {number}
 */
var diameter = function(root) {
  let maxDiameter = 0;
  dfs(root);
  return maxDiameter;

  function dfs(node) {
    if (!node) return 0;

    const depths = node.children.map(child => dfs(child)).sort((a, b) => b - a);

    const currentDiameter = depths.length >= 2 ? depths[0] + depths[1] : depths[0] || 0;
    maxDiameter = Math.max(maxDiameter, currentDiameter);

    return (depths[0] || 0) + 1;
  }
};
```

### Go

> 源码：[1522 Diameter of N-Ary Tree.go](./1522%20Diameter%20of%20N-Ary%20Tree.go)

```go
// @desc see:https://leetcode.com/problems/diameter-of-n-ary-tree/description/

/**
 * Definition for a Node.
 * type Node struct {
 *     Val int
 *     Children []*Node
 * }
 */

func diameter(root *Node) int {
	ans := 0
	var dfs func(root *Node) int
	dfs = func(root *Node) int {
		if root == nil {
			return 0
		}
		m1, m2 := 0, 0
		for _, child := range root.Children {
			t := dfs(child)
			if t > m1 {
				m2, m1 = m1, t
			} else if t > m2 {
				m2 = t
			}
		}
		ans = max(ans, m1+m2)
		return 1 + m1
	}
	dfs(root)
	return ans
}
```

### Rust

> 源码：[1522 Diameter of N-Ary Tree.rs](./1522%20Diameter%20of%20N-Ary%20Tree.rs)

```rust
// @desc see:https://leetcode.com/problems/diameter-of-n-ary-tree/description/

use std::cell::RefCell;
use std::rc::Rc;

#[derive(Debug, PartialEq, Eq)]
pub struct Node {
    pub val: i32,
    pub children: Vec<Option<Rc<RefCell<Node>>>>,
}

impl Solution {
    pub fn diameter(root: Option<Rc<RefCell<Node>>>) -> i32 {
        fn dfs(node: &Option<Rc<RefCell<Node>>>, ans: &mut i32) -> i32 {
            let Some(rc) = node else { return 0; };
            let borrowed = rc.borrow();
            let (mut m1, mut m2) = (0, 0);
            for child in &borrowed.children {
                let d = dfs(child, ans);
                if d > m1 {
                    m2 = m1;
                    m1 = d;
                } else if d > m2 {
                    m2 = d;
                }
            }
            *ans = (*ans).max(m1 + m2);
            1 + m1
        }

        let mut ans = 0;
        dfs(&root, &mut ans);
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- 题目来源：[力扣中文 #1522](https://leetcode.cn/problems/diameter-of-n-ary-tree/description/) · [LeetCode #1522](https://leetcode.com/problems/diameter-of-n-ary-tree/description/)。
