# [1161. 最大层内元素和 (Maximum Level Sum of a Binary Tree)](https://leetcode.cn/problems/maximum-level-sum-of-a-binary-tree/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`广度优先搜索`、`二叉树`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-level-sum-of-a-binary-tree/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-level-sum-of-a-binary-tree/description/) | 源码：[JavaScript](./1161%20Maximum%20Level%20Sum%20of%20a%20Binary%20Tree.js) · [Go](./1161%20Maximum%20Level%20Sum%20of%20a%20Binary%20Tree.go) · [Rust](./1161%20Maximum%20Level%20Sum%20of%20a%20Binary%20Tree.rs)

## 题目描述

<p>给你一个二叉树的根节点&nbsp;<code>root</code>。设根节点位于二叉树的第 <code>1</code> 层，而根节点的子节点位于第 <code>2</code> 层，依此类推。</p>

<p>返回总和 <strong>最大</strong> 的那一层的层号 <code>x</code>。如果有多层的总和一样大，返回其中 <strong>最小</strong> 的层号 <code>x</code>。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><strong><img alt="" src="./images/capture.jpeg" style="height: 175px; width: 200px;" /></strong></p>

<pre>
<strong>输入：</strong>root = [1,7,0,7,-8,null,null]
<strong>输出：</strong>2
<strong>解释：</strong>
第 1 层各元素之和为 1，
第 2 层各元素之和为 7 + 0 = 7，
第 3 层各元素之和为 7 + -8 = -1，
所以我们返回第 2 层的层号，它的层内元素之和最大。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>root = [989,null,10250,98693,-89388,null,null,null,-32127]
<strong>输出：</strong>2
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>树中的节点数在<meta charset="UTF-8" />&nbsp;<code>[1, 10<sup>4</sup>]</code>范围内<meta charset="UTF-8" /></li>
	<li><code>-10<sup>5</sup>&nbsp;&lt;= Node.val &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：BFS

> **思考**
>
> 层号与层和天然对应层次遍历。BFS 按层取出当前队列中的全部结点并求和，同时记下更大层和对应的层号；和相等时不更新，从而保留较小层号。整棵树访问一次。

BFS 层次遍历，求每一层的节点和，找出节点和最大的层，若有多个层的节点和最大，则返回最小的层。

具体地，我们使用一个队列 $q$ 来存储当前层的节点。每次遍历时，我们记录当前层的节点和 $s$，然后将当前层的所有节点的子节点加入队列中，准备遍历下一层。我们使用变量 $mx$ 来记录当前最大的节点和，使用变量 $\textit{ans}$ 来记录对应的层号。每次计算完一层的节点和后，如果 $s$ 大于 $mx$，则更新 $mx$ 和 $\textit{ans}$。最后返回 $\textit{ans}$ 即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为二叉树的节点数。

## Solution Explanation (English)

### Solution 1: BFS

> **Thinking**
>
> Level index and level sum match a level-order scan. BFS sums every node in the current queue, records the level when the sum strictly improves, and leaves ties untouched so the smaller index remains. The tree is visited once.

We use BFS to traverse level by level, calculating the sum of nodes at each level, and find the level with the maximum sum. If there are multiple levels with the maximum sum, return the smallest level number.

Specifically, we use a queue $q$ to store the nodes of the current level. During each traversal, we record the sum of nodes at the current level as $s$, then add all child nodes of the current level to the queue to prepare for the next level. We use variable $mx$ to record the current maximum sum, and variable $\textit{ans}$ to record the corresponding level number. After calculating the sum of each level, if $s$ is greater than $mx$, we update $mx$ and $\textit{ans}$. Finally, we return $\textit{ans}$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the number of nodes in the binary tree.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二叉树根节点 root"]) --> A["队列初始入队 root, 设层号 level=0, 最大和 mx=-∞"]
    A --> B{"队列非空?"}
    B -->|"是"| C["层号加 1, 弹出本层全部节点求和 s"]
    C --> D["将本层非空左右子节点压入队列"]
    D --> E{"s 严格大于 mx?"}
    E -->|"是"| F["更新 mx = s 与最小最优层 ans = level"]
    E -->|"否"| B
    F --> B
    B -->|"否"| Z(["返回最小最大层号 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1161 Maximum Level Sum of a Binary Tree.js](./1161%20Maximum%20Level%20Sum%20of%20a%20Binary%20Tree.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-level-sum-of-a-binary-tree/description/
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
 * @return {number}
 */
function maxLevelSum(root) {
    let q = [
        root
    ];
    let i = 0;
    let mx = -Infinity;
    let ans = 0;
    while(q.length){
        ++i;
        const nq = [];
        let s = 0;
        for (const { val, left, right } of q){
            s += val;
            left && nq.push(left);
            right && nq.push(right);
        }
        if (mx < s) {
            mx = s;
            ans = i;
        }
        q = nq;
    }
    return ans;
}
```

### Go

> 源码：[1161 Maximum Level Sum of a Binary Tree.go](./1161%20Maximum%20Level%20Sum%20of%20a%20Binary%20Tree.go)

```go
// @desc see:https://leetcode.com/problems/maximum-level-sum-of-a-binary-tree/description/

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */
func maxLevelSum(root *TreeNode) int {
	q := []*TreeNode{root}
	mx := -0x3f3f3f3f
	i := 0
	ans := 0
	for len(q) > 0 {
		i++
		s := 0
		for n := len(q); n > 0; n-- {
			root = q[0]
			q = q[1:]
			s += root.Val
			if root.Left != nil {
				q = append(q, root.Left)
			}
			if root.Right != nil {
				q = append(q, root.Right)
			}
		}
		if mx < s {
			mx = s
			ans = i
		}
	}
	return ans
}
```

### Rust

> 源码：[1161 Maximum Level Sum of a Binary Tree.rs](./1161%20Maximum%20Level%20Sum%20of%20a%20Binary%20Tree.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-level-sum-of-a-binary-tree/description/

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
use std::collections::VecDeque;
use std::rc::Rc;
impl Solution {
    pub fn max_level_sum(root: Option<Rc<RefCell<TreeNode>>>) -> i32 {
        let mut q = VecDeque::new();
        if let Some(r) = root {
            q.push_back(r);
        }

        let mut i = 0;
        let mut mx = i32::MIN;
        let mut ans = 0;

        while !q.is_empty() {
            i += 1;
            let mut s = 0;
            let sz = q.len();

            for _ in 0..sz {
                let node = q.pop_front().unwrap();
                let node = node.borrow();

                s += node.val;

                if let Some(left) = node.left.clone() {
                    q.push_back(left);
                }
                if let Some(right) = node.right.clone() {
                    q.push_back(right);
                }
            }

            if s > mx {
                mx = s;
                ans = i;
            }
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1161](https://leetcode.cn/problems/maximum-level-sum-of-a-binary-tree/description/) · [LeetCode #1161](https://leetcode.com/problems/maximum-level-sum-of-a-binary-tree/description/)。
