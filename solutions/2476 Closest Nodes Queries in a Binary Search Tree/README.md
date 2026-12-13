# [2476. 二叉搜索树最近节点查询 (Closest Nodes Queries in a Binary Search Tree)](https://leetcode.cn/problems/closest-nodes-queries-in-a-binary-search-tree/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`二叉搜索树`、`数组`、`二分查找`、`二叉树`
>
> [力扣中文题面](https://leetcode.cn/problems/closest-nodes-queries-in-a-binary-search-tree/description/) · [LeetCode 英文题面](https://leetcode.com/problems/closest-nodes-queries-in-a-binary-search-tree/description/) | 源码：[JavaScript](./2476%20Closest%20Nodes%20Queries%20in%20a%20Binary%20Search%20Tree.js) · [Go](./2476%20Closest%20Nodes%20Queries%20in%20a%20Binary%20Search%20Tree.go) · [Rust](./2476%20Closest%20Nodes%20Queries%20in%20a%20Binary%20Search%20Tree.rs)

## 题目描述

<p>给你一个 <strong>二叉搜索树</strong> 的根节点 <code>root</code> ，和一个由正整数组成、长度为 <code>n</code> 的数组 <code>queries</code> 。</p>

<p>请你找出一个长度为 <code>n</code> 的 <strong>二维</strong> 答案数组 <code>answer</code> ，其中 <code>answer[i] = [min<sub>i</sub>, max<sub>i</sub>]</code> ：</p>

<ul>
	<li><code>min<sub>i</sub></code> 是树中小于等于&nbsp;<code>queries[i]</code> 的 <strong>最大值</strong> 。如果不存在这样的值，则使用 <code>-1</code> 代替。</li>
	<li><code>max<sub>i</sub></code> 是树中大于等于&nbsp;<code>queries[i]</code> 的 <strong>最小值</strong> 。如果不存在这样的值，则使用 <code>-1</code> 代替。</li>
</ul>

<p>返回数组 <code>answer</code> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1 ：</strong></p>

<p><img alt="" src="./images/bstreeedrawioo.png" style="width: 261px; height: 281px;" /></p>

<pre>
<strong>输入：</strong>root = [6,2,13,1,4,9,15,null,null,null,null,null,null,14], queries = [2,5,16]
<strong>输出：</strong>[[2,2],[4,6],[15,-1]]
<strong>解释：</strong>按下面的描述找出并返回查询的答案：
- 树中小于等于 2 的最大值是 2 ，且大于等于 2 的最小值也是 2 。所以第一个查询的答案是 [2,2] 。
- 树中小于等于 5 的最大值是 4 ，且大于等于 5 的最小值是 6 。所以第二个查询的答案是 [4,6] 。
- 树中小于等于 16 的最大值是 15 ，且大于等于 16 的最小值不存在。所以第三个查询的答案是 [15,-1] 。
</pre>

<p><strong>示例 2 ：</strong></p>

<p><img alt="" src="./images/bstttreee.png" style="width: 101px; height: 121px;" /></p>

<pre>
<strong>输入：</strong>root = [4,null,9], queries = [3]
<strong>输出：</strong>[[-1,4]]
<strong>解释：</strong>树中不存在小于等于 3 的最大值，且大于等于 3 的最小值是 4 。所以查询的答案是 [-1,4] 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>树中节点的数目在范围 <code>[2, 10<sup>5</sup>]</code> 内</li>
	<li><code>1 &lt;= Node.val &lt;= 10<sup>6</sup></code></li>
	<li><code>n == queries.length</code></li>
	<li><code>1 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= queries[i] &lt;= 10<sup>6</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：中序遍历 + 二分查找

> **思考**
>
> BST 中序即为有序数组。 $n,q \le 10^5$，对每个查询在有序数组上二分：不超过 $x$ 的最大者与不小于 $x$ 的最小者，越界填 $-1$。

由于题目中给出的是一棵二叉搜索树，因此我们可以通过中序遍历得到一个有序数组，然后对于每个查询，我们可以通过二分查找得到小于等于该查询值的最大值和大于等于该查询值的最小值。

时间复杂度 $O(n + m \log n)$，空间复杂度 $O(n)$。其中 $n$ 和 $m$ 分别是二叉搜索树中的节点数和查询数。

## Solution Explanation (English)

### Solution 1: In-order Traversal + Binary Search

> **Thinking**
>
> Inorder of a BST is sorted. With $n,q\le 10^5$, binary-search each query for the greatest value $\le x$ and the least $\ge x$, using $-1$ when missing.

Since the problem provides a binary search tree, we can obtain a sorted array through in-order traversal. Then for each query, we can find the maximum value less than or equal to the query value and the minimum value greater than or equal to the query value through binary search.

The time complexity is $O(n + m \log n)$, and the space complexity is $O(n)$, where $n$ and $m$ are the number of nodes in the binary search tree and the number of queries, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 BST 根节点与 queries"]) --> A["中序遍历 BST 得到升序数组 arr"]
    A --> B["遍历每个查询值 x"]
    B --> C["在 arr 上二分查找 ≤ x 的最大元素 minVal"]
    C --> D["在 arr 上二分查找 ≥ x 的最小元素 maxVal"]
    D --> E["越界位置填 -1 并组装 [minVal, maxVal]"]
    E -->|"继续下一查询"| B
    B -->|"查询结束"| Z(["返回所有查询结果"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2476 Closest Nodes Queries in a Binary Search Tree.js](./2476%20Closest%20Nodes%20Queries%20in%20a%20Binary%20Search%20Tree.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/closest-nodes-queries-in-a-binary-search-tree/description/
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
 * @param {number[]} queries
 * @return {number[][]}
 */
function closestNodes(root, queries) {
    const nums = [];
    const dfs = (root)=>{
        if (!root) {
            return;
        }
        dfs(root.left);
        nums.push(root.val);
        dfs(root.right);
    };
    const search = (x)=>{
        let [l, r] = [
            0,
            nums.length
        ];
        while(l < r){
            const mid = l + r >> 1;
            if (nums[mid] >= x) {
                r = mid;
            } else {
                l = mid + 1;
            }
        }
        return l;
    };
    dfs(root);
    const ans = [];
    for (const x of queries){
        const i = search(x + 1) - 1;
        const j = search(x);
        const mi = i >= 0 ? nums[i] : -1;
        const mx = j < nums.length ? nums[j] : -1;
        ans.push([
            mi,
            mx
        ]);
    }
    return ans;
}
```

### Go

> 源码：[2476 Closest Nodes Queries in a Binary Search Tree.go](./2476%20Closest%20Nodes%20Queries%20in%20a%20Binary%20Search%20Tree.go)

```go
// @desc see:https://leetcode.com/problems/closest-nodes-queries-in-a-binary-search-tree/description/

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */
func closestNodes(root *TreeNode, queries []int) (ans [][]int) {
	nums := []int{}
	var dfs func(*TreeNode)
	dfs = func(root *TreeNode) {
		if root == nil {
			return
		}
		dfs(root.Left)
		nums = append(nums, root.Val)
		dfs(root.Right)
	}
	dfs(root)
	for _, x := range queries {
		i := sort.SearchInts(nums, x+1) - 1
		j := sort.SearchInts(nums, x)
		mi, mx := -1, -1
		if i >= 0 {
			mi = nums[i]
		}
		if j < len(nums) {
			mx = nums[j]
		}
		ans = append(ans, []int{mi, mx})
	}
	return
}
```

### Rust

> 源码：[2476 Closest Nodes Queries in a Binary Search Tree.rs](./2476%20Closest%20Nodes%20Queries%20in%20a%20Binary%20Search%20Tree.rs)

```rust
// @desc see:https://leetcode.com/problems/closest-nodes-queries-in-a-binary-search-tree/description/

use std::cell::RefCell;
use std::rc::Rc;

impl Solution {
    fn dfs(mut node: Rc<RefCell<TreeNode>>, result: &mut Vec<i32>) {
        loop {
            let node_ref = node.borrow();
            let left = node_ref.left.clone();
            let val = node_ref.val;
            let right = node_ref.right.clone();

            drop(node_ref);
            drop(node);

            if let Some(left) = left {
                Self::dfs(left, result);
            }

            result.push(val);

            if let Some(right) = right {
                node = right;
            } else {
                break;
            }
        }
    }

    pub fn closest_nodes(root: Option<Rc<RefCell<TreeNode>>>, queries: Vec<i32>) -> Vec<Vec<i32>> {
        let mut values = Vec::new();

        Self::dfs(root.unwrap(), &mut values);

        queries
            .into_iter()
            .map(|query| {
                let (lower_bound, upper_bound) = match values.binary_search(&query) {
                    Ok(i) => {
                        let value = values[i];

                        (value, value)
                    }
                    Err(i) => (
                        values.get(i.wrapping_sub(1)).copied().unwrap_or(-1),
                        values.get(i).copied().unwrap_or(-1),
                    ),
                };

                vec![lower_bound, upper_bound]
            })
            .collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2476](https://leetcode.cn/problems/closest-nodes-queries-in-a-binary-search-tree/description/) · [LeetCode #2476](https://leetcode.com/problems/closest-nodes-queries-in-a-binary-search-tree/description/)。
