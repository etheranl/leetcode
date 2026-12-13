# [2471. 逐层排序二叉树所需的最少操作数目 (Minimum Number of Operations to Sort a Binary Tree by Level)](https://leetcode.cn/problems/minimum-number-of-operations-to-sort-a-binary-tree-by-level/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`广度优先搜索`、`二叉树`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-number-of-operations-to-sort-a-binary-tree-by-level/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-number-of-operations-to-sort-a-binary-tree-by-level/description/) | 源码：[JavaScript](./2471%20Minimum%20Number%20of%20Operations%20to%20Sort%20a%20Binary%20Tree%20by%20Level.js) · [Go](./2471%20Minimum%20Number%20of%20Operations%20to%20Sort%20a%20Binary%20Tree%20by%20Level.go) · [Rust](./2471%20Minimum%20Number%20of%20Operations%20to%20Sort%20a%20Binary%20Tree%20by%20Level.rs)

## 题目描述

<p>给你一个 <strong>值互不相同</strong> 的二叉树的根节点 <code>root</code> 。</p>

<p>在一步操作中，你可以选择 <strong>同一层</strong> 上任意两个节点，交换这两个节点的值。</p>

<p>返回每一层按 <strong>严格递增顺序</strong> 排序所需的最少操作数目。</p>

<p>节点的 <strong>层数</strong> 是该节点和根节点之间的路径的边数。</p>

<p>&nbsp;</p>

<p><strong>示例 1 ：</strong></p>
<img src="./images/image-20220918174006-2.png" style="width: 500px; height: 324px;">
<pre><strong>输入：</strong>root = [1,4,3,7,6,8,5,null,null,null,null,9,null,10]
<strong>输出：</strong>3
<strong>解释：</strong>
- 交换 4 和 3 。第 2 层变为 [3,4] 。
- 交换 7 和 5 。第 3 层变为 [5,6,8,7] 。
- 交换 8 和 7 。第 3 层变为 [5,6,7,8] 。
共计用了 3 步操作，所以返回 3 。
可以证明 3 是需要的最少操作数目。
</pre>

<p><strong>示例 2 ：</strong></p>
<img src="./images/image-20220918174026-3.png" style="width: 400px; height: 303px;">
<pre><strong>输入：</strong>root = [1,3,2,7,6,5,4]
<strong>输出：</strong>3
<strong>解释：
</strong>- 交换 3 和 2 。第 2 层变为 [2,3] 。 
- 交换 7 和 4 。第 3 层变为 [4,6,5,7] 。 
- 交换 6 和 5 。第 3 层变为 [4,5,6,7] 。
共计用了 3 步操作，所以返回 3 。 
可以证明 3 是需要的最少操作数目。
</pre>

<p><strong>示例 3 ：</strong></p>
<img src="./images/image-20220918174052-4.png" style="width: 400px; height: 274px;">
<pre><strong>输入：</strong>root = [1,2,3,4,5,6]
<strong>输出：</strong>0
<strong>解释：</strong>每一层已经按递增顺序排序，所以返回 0 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>树中节点的数目在范围 <code>[1, 10<sup>5</sup>]</code> 。</li>
	<li><code>1 &lt;= Node.val &lt;= 10<sup>5</sup></code></li>
	<li>树中的所有值 <strong>互不相同</strong> 。</li>
</ul>

## 解题思路（中文）

### 方法一：BFS + 离散化 + 元素交换

> **思考**
>
> 每层独立排序，操作是交换任意两值。最少交换次数等于置换中「不在循环里的错位」所形成的循环长度之和减循环个数，即把排列还原为恒等的交换次数。
>
> BFS 取层；层内离散化到 $0..\textit{len}-1$ 后，对每个位置沿 $t[i]$ 交换直到归位并计数。

我们先通过 `BFS` 遍历二叉树，找到每一层的节点值，然后对每一层的节点值进行排序，如果排序后的节点值与原节点值不同，则说明需要交换元素，交换元素的次数即为该层需要的操作数。

时间复杂度 $O(n \log n)$。其中 $n$ 为二叉树的节点数。

## Solution Explanation (English)

### Solution 1: BFS + Discretization + Element Swap

> **Thinking**
>
> Each level is sorted independently by swapping values. The minimum swaps equal the number of moves that turn the permutation into the identity, i.e. walk cycles after ranking the values.
>
> BFS collects a level, map values to ranks $0..\textit{len}-1$, then swap $t[i]$ with $t[t[i]]$ until fixed, counting swaps.

First, we traverse the binary tree using BFS to find the node values at each level. Then, we sort the node values at each level. If the sorted node values are different from the original node values, it means that we need to swap elements. The number of swaps is the number of operations needed at that level.

The time complexity is $O(n \log n)$, where $n$ is the number of nodes in the binary tree.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二叉树 root"]) --> A["BFS 按层遍历收集每层节点值 arr"]
    A --> B["复制排序目标数组并建立值到目标下标映射"]
    B --> C["遍历当前层位置 i 检查是否归位"]
    C -->|"未归位"| D["与目标位置元素交换并累加操作次数"]
    D --> C
    C -->|"本层归位"| E["继续处理下一层"]
    E -->|"遍历结束"| Z(["返回总最少操作次数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2471 Minimum Number of Operations to Sort a Binary Tree by Level.js](./2471%20Minimum%20Number%20of%20Operations%20to%20Sort%20a%20Binary%20Tree%20by%20Level.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-number-of-operations-to-sort-a-binary-tree-by-level/description/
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
function minimumOperations(root) {
    const queue = [
        root
    ];
    let ans = 0;
    while(queue.length !== 0){
        const n = queue.length;
        const row = [];
        for(let i = 0; i < n; i++){
            const { val, left, right } = queue.shift();
            row.push(val);
            left && queue.push(left);
            right && queue.push(right);
        }
        for(let i = 0; i < n - 1; i++){
            let minIdx = i;
            for(let j = i + 1; j < n; j++){
                if (row[j] < row[minIdx]) {
                    minIdx = j;
                }
            }
            if (i !== minIdx) {
                [row[i], row[minIdx]] = [
                    row[minIdx],
                    row[i]
                ];
                ans++;
            }
        }
    }
    return ans;
}
```

### Go

> 源码：[2471 Minimum Number of Operations to Sort a Binary Tree by Level.go](./2471%20Minimum%20Number%20of%20Operations%20to%20Sort%20a%20Binary%20Tree%20by%20Level.go)

```go
// @desc see:https://leetcode.com/problems/minimum-number-of-operations-to-sort-a-binary-tree-by-level/description/

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */
func minimumOperations(root *TreeNode) (ans int) {
	f := func(t []int) int {
		var alls []int
		for _, v := range t {
			alls = append(alls, v)
		}
		sort.Ints(alls)
		m := make(map[int]int)
		for i, v := range alls {
			m[v] = i
		}
		for i := range t {
			t[i] = m[t[i]]
		}
		res := 0
		for i := range t {
			for t[i] != i {
				t[i], t[t[i]] = t[t[i]], t[i]
				res++
			}
		}
		return res
	}

	q := []*TreeNode{root}
	for len(q) > 0 {
		t := []int{}
		for n := len(q); n > 0; n-- {
			node := q[0]
			q = q[1:]
			t = append(t, node.Val)
			if node.Left != nil {
				q = append(q, node.Left)
			}
			if node.Right != nil {
				q = append(q, node.Right)
			}
		}
		ans += f(t)
	}
	return
}
```

### Rust

> 源码：[2471 Minimum Number of Operations to Sort a Binary Tree by Level.rs](./2471%20Minimum%20Number%20of%20Operations%20to%20Sort%20a%20Binary%20Tree%20by%20Level.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-number-of-operations-to-sort-a-binary-tree-by-level/description/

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
    pub fn minimum_operations(root: Option<Rc<RefCell<TreeNode>>>) -> i32 {
        let mut queue = VecDeque::new();
        queue.push_back(root);
        let mut ans = 0;
        while !queue.is_empty() {
            let n = queue.len();
            let mut row = Vec::new();
            for _ in 0..n {
                let mut node = queue.pop_front().unwrap();
                let mut node = node.as_mut().unwrap().borrow_mut();
                row.push(node.val);
                if node.left.is_some() {
                    queue.push_back(node.left.take());
                }
                if node.right.is_some() {
                    queue.push_back(node.right.take());
                }
            }
            for i in 0..n - 1 {
                let mut min_idx = i;
                for j in i + 1..n {
                    if row[j] < row[min_idx] {
                        min_idx = j;
                    }
                }
                if i != min_idx {
                    row.swap(i, min_idx);
                    ans += 1;
                }
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2471](https://leetcode.cn/problems/minimum-number-of-operations-to-sort-a-binary-tree-by-level/description/) · [LeetCode #2471](https://leetcode.com/problems/minimum-number-of-operations-to-sort-a-binary-tree-by-level/description/)。
