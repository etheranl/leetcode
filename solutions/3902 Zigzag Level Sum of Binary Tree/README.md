# [3902. 二叉树的 Z 字形层级和 (Zigzag Level Sum of Binary Tree) 🔒](https://leetcode.cn/problems/zigzag-level-sum-of-binary-tree/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`广度优先搜索`、`二叉树`
>
> [力扣中文题面](https://leetcode.cn/problems/zigzag-level-sum-of-binary-tree/description/) · [LeetCode 英文题面](https://leetcode.com/problems/zigzag-level-sum-of-binary-tree/description/) | 源码：[JavaScript](./3902%20Zigzag%20Level%20Sum%20of%20Binary%20Tree.js) · [Go](./3902%20Zigzag%20Level%20Sum%20of%20Binary%20Tree.go) · [Rust](./3902%20Zigzag%20Level%20Sum%20of%20Binary%20Tree.rs)

## 题目描述

<p>给定一棵 <strong>二叉树</strong> 的根节点&nbsp;<code>root</code>。</p>

<p>按 Z 字形模式逐层遍历树：</p>

<ul>
	<li>在 <strong>奇数</strong> 层（下标从 1 开始）中，<strong>从左到右</strong> 遍历节点。</li>
	<li>在 <strong>偶数</strong> 层，<strong>从右到左</strong> 遍历节点。</li>
</ul>

<p>在指定方向遍历某一层时，按顺序处理节点，并立即在第一个违反条件的节点前 <strong>停止</strong>：</p>

<ul>
	<li>在 <strong>奇数</strong> 层：该节点没有 <strong>左</strong> 子节点。</li>
	<li>在 <strong>偶数</strong> 层：该节点没有 <strong>右</strong> 子节点。</li>
</ul>

<p>只有在此停止条件之前的节点对层级和有贡献。</p>

<p>返回一个整数数组 <code>ans</code>，其中 <code>ans[i]</code> 是在第 <code>i + 1</code> 层处理的节点值之 <strong>和</strong>。</p>

<p>&nbsp;</p>

<p><b>示例 1：</b></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>root = [5,2,8,1,null,9,6]</span></p>

<p><span class="example-io"><b>输出：</b>[5,8,0]</span></p>

<p><strong>解释：</strong></p>

<p><img src="./images/screenshot-2026-04-13-at-22054am.png" style="height: 240px; width: 300px;" />​​​​​​​</p>

<ul>
	<li>在第 1 层，从左往右处理节点。节点 5 被包含，因此&nbsp;<code>ans[0] = 5</code>。</li>
	<li>在第 2&nbsp;层，从右往左处理节点。节点 8 被包含，但节点 2 缺少一个右儿子，所以处理中断，因此&nbsp;<code>ans[1] = 8</code>。</li>
	<li>在第 3&nbsp;层，从左往右处理节点。第一个节点 1 缺少一个左儿子，因此没有节点被包含，因此&nbsp;<code>ans[2] = 0</code>。</li>
	<li>因此，<code>ans = [5, 8, 0]</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>root = [1,2,3,4,5,null,7]</span></p>

<p><span class="example-io"><b>输出：</b>[1,5,0]</span></p>

<p><b>解释：</b></p>

<p><img src="./images/screenshot-2026-04-13-at-22232am.png" style="height: 254px; width: 300px;" /></p>

<ul>
	<li>在第 1 层，从左往右处理节点。节点 1 被包含，因此&nbsp;<code>ans[0] = 1</code>。</li>
	<li>在第 2 层，从右往左处理节点。节点 3 和 2 被包含，因为它们都有右儿子，因此&nbsp;<code>ans[1] = 3 + 2 = 5</code>。</li>
	<li>在第 3 层，从左到右进行处理节点。第一个节点 4 没有左子节点，因此不包含任何节点，因此&nbsp;<code>ans[2] = 0</code>。</li>
	<li>因此，<code>ans = [1, 5, 0]</code>.</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>树中的节点数范围为 <code>[1, 10<sup>5</sup>]</code>。</li>
	<li><code>-10<sup>5</sup> &lt;= Node.val &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：BFS

> **思考**
>
> 树高可达 $n$，递归按层收集后再按之字形取和，空间与实现都偏重。题目要求的是每一层按方向截取到「缺少对应子结点」为止的结点值之和，而非整层之和。
>
> 层序遍历自然按层给出结点。用布尔量 $\textit{left}$ 标记当前方向，先把下一层入队，再按该方向扫描本层：取 $q[i]$ 或 $q[m-i-1]$，并检查其左/右孩子是否存在；一旦缺失则停止累加。
>
> 方向在层间翻转，队列替换为下一层，即可在一次 BFS 中得到全部答案。

我们使用一个队列 $q$ 来进行层序遍历，定义一个布尔变量 $\textit{left}$ 来表示当前层的遍历方向。对于每一层，我们先将下一层的节点加入队列 $nq$ 中，然后根据 $\textit{left}$ 的值来计算当前层的节点值之和 $s$，并将 $s$ 添加到答案数组中。最后，更新 $\textit{left}$ 的值，并将 $nq$ 赋值给 $q$ 以继续下一层的遍历。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是二叉树中节点的数量。

## Solution Explanation (English)

### Solution 1: BFS

> **Thinking**
>
> Recursively gathering each level and then summing a zigzag prefix is heavier than necessary. The required sum stops at the first node that lacks the child implied by the current direction; it is not the sum of the whole level.
>
> BFS already yields nodes level by level. A flag $\textit{left}$ records the direction: enqueue the next level first, then scan this level from the left or the right, adding a node only while its corresponding child exists.
>
> Flip the flag and replace the queue after each level so a single BFS produces the entire answer.

We use a queue $q$ to perform a level-order traversal, and define a boolean variable $\textit{left}$ to indicate the traversal direction of the current level. For each level, we first add the nodes of the next level to the queue $nq$, and then compute the sum of the node values of the current level, denoted by $s$, according to the value of $\textit{left}$, and append $s$ to the answer array. Finally, we update the value of $\textit{left}$ and assign $nq$ to $q$ to continue traversing the next level.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the number of nodes in the binary tree.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二叉树根节点 root"]) --> A["队列 q 初始为 [root]，方向标记 left = true"]
    A --> B{"队列 q 非空?"}
    B -->|"是"| C["先收集本层所有非空子节点存入下一层队列 nq"]
    C --> D["按方向 left 从左或从右扫描 q 累加节点值"]
    D --> E{"当前节点缺少对应方向子节点 (left/right)?"}
    E -->|"是"| F["停止本层累加，将和存入 ans 并翻转 left，q = nq"]
    F --> B
    B -->|"否"| Z(["返回每层截断和列表 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3902 Zigzag Level Sum of Binary Tree.js](./3902%20Zigzag%20Level%20Sum%20of%20Binary%20Tree.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/zigzag-level-sum-of-binary-tree/description/
 */

function zigzagLevelSum(root) {
    let q = [
        root
    ];
    const ans = [];
    let left = true;
    while(q.length > 0){
        const nq = [];
        for (const { left, right } of q){
            if (left !== null) {
                nq.push(left);
            }
            if (right !== null) {
                nq.push(right);
            }
        }
        const m = q.length;
        let s = 0;
        for(let i = 0; i < m; i++){
            const node = left ? q[i] : q[m - i - 1];
            const child = left ? node.left : node.right;
            if (child === null) {
                break;
            }
            s += node.val;
        }
        ans.push(s);
        left = !left;
        q = nq;
    }
    return ans;
}
```

### Go

> 源码：[3902 Zigzag Level Sum of Binary Tree.go](./3902%20Zigzag%20Level%20Sum%20of%20Binary%20Tree.go)

```go
// @desc see:https://leetcode.com/problems/zigzag-level-sum-of-binary-tree/description/

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */
func zigzagLevelSum(root *TreeNode) []int64 {
	ans := []int64{}
	q := []*TreeNode{root}
	left := true
	for len(q) > 0 {
		nq := []*TreeNode{}
		for _, node := range q {
			if node.Left != nil {
				nq = append(nq, node.Left)
			}
			if node.Right != nil {
				nq = append(nq, node.Right)
			}
		}
		m := len(q)
		var s int64 = 0
		for i := 0; i < m; i++ {
			var node *TreeNode
			if left {
				node = q[i]
			} else {
				node = q[m-i-1]
			}
			var child *TreeNode
			if left {
				child = node.Left
			} else {
				child = node.Right
			}
			if child == nil {
				break
			}
			s += int64(node.Val)
		}
		ans = append(ans, s)
		left = !left
		q = nq
	}
	return ans
}
```

### Rust

> 源码：[3902 Zigzag Level Sum of Binary Tree.rs](./3902%20Zigzag%20Level%20Sum%20of%20Binary%20Tree.rs)

```rust
// @desc see:https://leetcode.com/problems/zigzag-level-sum-of-binary-tree/description/

use std::cell::RefCell;
use std::rc::Rc;

impl Solution {
    pub fn zigzag_level_sum(root: Option<Rc<RefCell<TreeNode>>>) -> Vec<i64> {
        let Some(root) = root else {
            return Vec::new();
        };
        let mut ans = Vec::new();
        let mut q = vec![root];
        let mut left = true;

        while !q.is_empty() {
            let mut nq = Vec::new();
            for node_rc in &q {
                let node = node_rc.borrow();
                if let Some(ref l) = node.left {
                    nq.push(Rc::clone(l));
                }
                if let Some(ref r) = node.right {
                    nq.push(Rc::clone(r));
                }
            }

            let m = q.len();
            let mut s = 0_i64;
            for i in 0..m {
                let node_rc = if left { &q[i] } else { &q[m - i - 1] };
                let node = node_rc.borrow();
                let has_child = if left {
                    node.left.is_some()
                } else {
                    node.right.is_some()
                };
                if !has_child {
                    break;
                }
                s += node.val as i64;
            }
            ans.push(s);
            left = !left;
            q = nq;
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3902](https://leetcode.cn/problems/zigzag-level-sum-of-binary-tree/description/) · [LeetCode #3902](https://leetcode.com/problems/zigzag-level-sum-of-binary-tree/description/)。
