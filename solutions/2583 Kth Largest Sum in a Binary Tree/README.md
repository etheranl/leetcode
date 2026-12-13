# [2583. 二叉树中的第 K 大层和 (Kth Largest Sum in a Binary Tree)](https://leetcode.cn/problems/kth-largest-sum-in-a-binary-tree/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`广度优先搜索`、`二叉树`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/kth-largest-sum-in-a-binary-tree/description/) · [LeetCode 英文题面](https://leetcode.com/problems/kth-largest-sum-in-a-binary-tree/description/) | 源码：[JavaScript](./2583%20Kth%20Largest%20Sum%20in%20a%20Binary%20Tree.js) · [Go](./2583%20Kth%20Largest%20Sum%20in%20a%20Binary%20Tree.go) · [Rust](./2583%20Kth%20Largest%20Sum%20in%20a%20Binary%20Tree.rs)

## 题目描述

<p>给你一棵二叉树的根节点 <code>root</code> 和一个正整数 <code>k</code> 。</p>

<p>树中的 <strong>层和</strong> 是指 <strong>同一层</strong> 上节点值的总和。</p>

<p>返回树中第 <code>k</code> 大的层和（不一定不同）。如果树少于 <code>k</code> 层，则返回 <code>-1</code> 。</p>

<p><strong>注意</strong>，如果两个节点与根节点的距离相同，则认为它们在同一层。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/binaryytreeedrawio-2.png" style="width: 301px; height: 284px;" /></p>

<pre>
<strong>输入：</strong>root = [5,8,9,2,1,3,7,4,6], k = 2
<strong>输出：</strong>13
<strong>解释：</strong>树中每一层的层和分别是：
- Level 1: 5
- Level 2: 8 + 9 = 17
- Level 3: 2 + 1 + 3 + 7 = 13
- Level 4: 4 + 6 = 10
第 2 大的层和等于 13 。
</pre>

<p><strong>示例 2：</strong></p>

<p><img alt="" src="./images/treedrawio-3.png" style="width: 181px; height: 181px;" /></p>

<pre>
<strong>输入：</strong>root = [1,2,null,3], k = 1
<strong>输出：</strong>3
<strong>解释：</strong>最大的层和是 3 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>树中的节点数为 <code>n</code></li>
	<li><code>2 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= Node.val &lt;= 10<sup>6</sup></code></li>
	<li><code>1 &lt;= k &lt;= n</code></li>
</ul>

## 解题思路（中文）

### 方法一：BFS + 排序

> **思考**
>
> 求层和中第 $k$ 大的值，层数不足则返回 $-1$。BFS 按层累加结点值，收集后取第 $k$ 大。

我们可以使用 BFS 遍历二叉树，同时记录每一层的节点和，然后对节点和数组进行排序，最后返回第 $k$ 大的节点和即可。注意，如果二叉树的层数小于 $k$，则返回 $-1$。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 为二叉树的节点数。

## Solution Explanation (English)

### Solution 1: BFS + Sorting

> **Thinking**
>
> Return the $k$-th largest level sum, or $-1$ if there are fewer than $k$ levels. BFS accumulates each level, then selects the $k$-th largest.

We can use BFS to traverse the binary tree, while recording the sum of nodes at each level, then sort the array of node sums, and finally return the $k$th largest node sum. Note that if the number of levels in the binary tree is less than $k$, then return $-1$.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the number of nodes in the binary tree.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二叉树根节点 root 与正整数 k"]) --> A["初始化队列入队 root 与层和列表 arr"]
    A --> B{"队列是否非空?"}
    B -->|"是"| C["弹出当层全部节点求和并将非空子节点入队"]
    C --> D["将当前层节点和追加至列表 arr"]
    D --> B
    B -->|"否"| E{"层数 len(arr) 小于 k?"}
    E -->|"是"| Z1(["层数不足，返回 -1"])
    E -->|"否"| F["对层和数组降序排序并返回第 k 大值"]
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2583 Kth Largest Sum in a Binary Tree.js](./2583%20Kth%20Largest%20Sum%20in%20a%20Binary%20Tree.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/kth-largest-sum-in-a-binary-tree/description/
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
function kthLargestLevelSum(root, k) {
    const arr = [];
    const q = [
        root
    ];
    while(q.length){
        let t = 0;
        for(let n = q.length; n > 0; --n){
            root = q.shift();
            t += root.val;
            if (root.left) {
                q.push(root.left);
            }
            if (root.right) {
                q.push(root.right);
            }
        }
        arr.push(t);
    }
    if (arr.length < k) {
        return -1;
    }
    arr.sort((a, b)=>b - a);
    return arr[k - 1];
}
```

### Go

> 源码：[2583 Kth Largest Sum in a Binary Tree.go](./2583%20Kth%20Largest%20Sum%20in%20a%20Binary%20Tree.go)

```go
// @desc see:https://leetcode.com/problems/kth-largest-sum-in-a-binary-tree/description/

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */
func kthLargestLevelSum(root *TreeNode, k int) int64 {
	arr := []int{}
	q := []*TreeNode{root}
	for len(q) > 0 {
		t := 0
		for n := len(q); n > 0; n-- {
			root = q[0]
			q = q[1:]
			t += root.Val
			if root.Left != nil {
				q = append(q, root.Left)
			}
			if root.Right != nil {
				q = append(q, root.Right)
			}
		}
		arr = append(arr, t)
	}
	if n := len(arr); n >= k {
		sort.Ints(arr)
		return int64(arr[n-k])
	}
	return -1
}
```

### Rust

> 源码：[2583 Kth Largest Sum in a Binary Tree.rs](./2583%20Kth%20Largest%20Sum%20in%20a%20Binary%20Tree.rs)

```rust
// @desc see:https://leetcode.com/problems/kth-largest-sum-in-a-binary-tree/description/

use std::cell::RefCell;
use std::collections::VecDeque;
use std::rc::Rc;

impl Solution {
    pub fn kth_largest_level_sum(root: Option<Rc<RefCell<TreeNode>>>, k: i32) -> i64 {
        let k = k.cast_unsigned() as usize;
        let mut queue = VecDeque::from_iter(root);
        let mut sums = Vec::new();

        while !queue.is_empty() {
            let mut sum = 0;

            for _ in 0..queue.len() {
                let node = queue.pop_front().unwrap();

                let (val, left, right) = {
                    let node_ref = node.borrow();

                    (node_ref.val, node_ref.left.clone(), node_ref.right.clone())
                };

                sum += u64::from(val.cast_unsigned());

                queue.extend(left.into_iter().chain(right));
            }

            sums.push(sum);
        }

        let rows = sums.len();

        if rows < k {
            -1
        } else {
            *sums.select_nth_unstable(rows - k).1 as _
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2583](https://leetcode.cn/problems/kth-largest-sum-in-a-binary-tree/description/) · [LeetCode #2583](https://leetcode.com/problems/kth-largest-sum-in-a-binary-tree/description/)。
