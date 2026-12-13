# [3157. 找到具有最小和的树的层数 (Find the Level of Tree with Minimum Sum) 🔒](https://leetcode.cn/problems/find-the-level-of-tree-with-minimum-sum/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`广度优先搜索`、`二叉树`
>
> [力扣中文题面](https://leetcode.cn/problems/find-the-level-of-tree-with-minimum-sum/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-the-level-of-tree-with-minimum-sum/description/) | 源码：[JavaScript](./3157%20Find%20the%20Level%20of%20Tree%20with%20Minimum%20Sum.js) · [Go](./3157%20Find%20the%20Level%20of%20Tree%20with%20Minimum%20Sum.go) · [Rust](./3157%20Find%20the%20Level%20of%20Tree%20with%20Minimum%20Sum.rs)

## 题目描述

<p>给定一棵二叉树的根&nbsp;<code>root</code>，其中每个节点有一个值，返回树中 <strong>层和最小</strong> 的层数（如果相等，返回&nbsp;<strong>最低</strong>&nbsp;的层数）。</p>

<p><strong>注意</strong>&nbsp;树的根节点在第一层，其它任何节点的层数是它到根节点的距离+1。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">root = [50,6,2,30,80,7]</span></p>

<p><strong>输出：</strong><span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<p><img alt="" src="./images/image_2024-05-17_16-15-46.png" style="padding: 10px; background: rgb(255, 255, 255); border-radius: 0.5rem; width: 265px; height: 129px;" /></p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">root = [36,17,10,null,null,24]</span></p>

<p><strong>输出：</strong><span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<p><img alt="" src="./images/image_2024-05-17_16-14-18.png" style="padding: 10px; background: rgb(255, 255, 255); border-radius: 0.5rem; width: 170px; height: 135px;" /></p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">root = [5,null,5,null,5]</span></p>

<p><strong>输出：</strong><span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<p><img alt="" src="./images/image_2024-05-19_19-07-20.png" style="padding: 10px; background: rgb(255, 255, 255); border-radius: 0.5rem; width: 170px; height: 135px;" /></p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>树中节点数量的范围是&nbsp;<code>[1, 10<sup>5</sup>]</code>。</li>
	<li><code>1 &lt;= Node.val &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：BFS

> **思考**
>
> 求节点值和最小的一层（层号从 $1$ 计，相同时取更浅）。DFS 分层累加需要额外下标，BFS 更贴层序。
>
> 一层的和只在扫完该层后才完整，可同时记下最小和与对应层号。
>
> 队列按层扩展，层和更优则更新答案。每个节点入队一次。

我们可以使用 BFS，逐层遍历二叉树，记录每一层的节点值之和，找到具有最小节点值之和的层，返回该层的层数。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为二叉树的节点个数。

## Solution Explanation (English)

### Solution 1: BFS

> **Thinking**
>
> Find the shallowest level whose values sum to the minimum. DFS needs extra bookkeeping; BFS matches level order.
>
> A level sum is known only after the whole level is read, at which point the running best can be updated.
>
> Expand the queue level by level and replace the answer when the sum improves. Each node is enqueued once.

We can use Breadth-First Search (BFS) to traverse the binary tree level by level, record the sum of the node values at each level, and find the level with the smallest sum of node values, then return the level number.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the number of nodes in the binary tree.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二叉树根节点 root"]) --> A["初始化队列 q=[root], 最小和 s=∞"]
    A --> B{"队列 q 非空?"}
    B -->|"是"| C["累加当前层节点和 t 并收集下层节点"]
    C --> D{"t 小于 s?"}
    D -->|"是"| E["更新 s = t 与 ans = 当前层号"]
    D -->|"否"| F["层号 + 1 并更新 q"]
    E --> F
    F --> B
    B --> Z(["返回层号 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3157 Find the Level of Tree with Minimum Sum.js](./3157%20Find%20the%20Level%20of%20Tree%20with%20Minimum%20Sum.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-the-level-of-tree-with-minimum-sum/description/
 */

function minimumLevel(root) {
    const q = [
        root
    ];
    let s = Infinity;
    let ans = 0;
    for(let level = 1; q.length; ++level){
        const qq = [];
        let t = 0;
        for (const { val, left, right } of q){
            t += val;
            left && qq.push(left);
            right && qq.push(right);
        }
        if (s > t) {
            s = t;
            ans = level;
        }
        q.splice(0, q.length, ...qq);
    }
    return ans;
}
```

### Go

> 源码：[3157 Find the Level of Tree with Minimum Sum.go](./3157%20Find%20the%20Level%20of%20Tree%20with%20Minimum%20Sum.go)

```go
// @desc see:https://leetcode.com/problems/find-the-level-of-tree-with-minimum-sum/description/

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */
func minimumLevel(root *TreeNode) (ans int) {
	q := []*TreeNode{root}
	s := math.MaxInt64
	for level := 1; len(q) > 0; level++ {
		t := 0
		for m := len(q); m > 0; m-- {
			node := q[0]
			q = q[1:]
			t += node.Val
			if node.Left != nil {
				q = append(q, node.Left)
			}
			if node.Right != nil {
				q = append(q, node.Right)
			}
		}
		if s > t {
			s = t
			ans = level
		}
	}
	return
}
```

### Rust

> 源码：[3157 Find the Level of Tree with Minimum Sum.rs](./3157%20Find%20the%20Level%20of%20Tree%20with%20Minimum%20Sum.rs)

```rust
// @desc see:https://leetcode.com/problems/find-the-level-of-tree-with-minimum-sum/description/

use std::cell::RefCell;
use std::collections::VecDeque;
use std::rc::Rc;

impl Solution {
    pub fn minimum_level(root: Option<Rc<RefCell<TreeNode>>>) -> i32 {
        let mut q = VecDeque::new();
        if let Some(r) = root {
            q.push_back(r);
        }
        let mut best_sum = i64::MAX;
        let mut ans = 0;
        let mut level = 1;

        while !q.is_empty() {
            let mut t = 0i64;
            for _ in 0..q.len() {
                let node = q.pop_front().unwrap();
                let borrowed = node.borrow();
                t += borrowed.val as i64;
                if let Some(left) = borrowed.left.clone() {
                    q.push_back(left);
                }
                if let Some(right) = borrowed.right.clone() {
                    q.push_back(right);
                }
            }
            if t < best_sum {
                best_sum = t;
                ans = level;
            }
            level += 1;
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3157](https://leetcode.cn/problems/find-the-level-of-tree-with-minimum-sum/description/) · [LeetCode #3157](https://leetcode.com/problems/find-the-level-of-tree-with-minimum-sum/description/)。
