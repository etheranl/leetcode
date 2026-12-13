# [1305. 两棵二叉搜索树中的所有元素 (All Elements in Two Binary Search Trees)](https://leetcode.cn/problems/all-elements-in-two-binary-search-trees/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`二叉搜索树`、`二叉树`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/all-elements-in-two-binary-search-trees/description/) · [LeetCode 英文题面](https://leetcode.com/problems/all-elements-in-two-binary-search-trees/description/) | 源码：[JavaScript](./1305%20All%20Elements%20in%20Two%20Binary%20Search%20Trees.js) · [Go](./1305%20All%20Elements%20in%20Two%20Binary%20Search%20Trees.go) · [Rust](./1305%20All%20Elements%20in%20Two%20Binary%20Search%20Trees.rs)

## 题目描述

<p>给你&nbsp;<code>root1</code> 和 <code>root2</code>&nbsp;这两棵二叉搜索树。请你返回一个列表，其中包含&nbsp;<strong>两棵树&nbsp;</strong>中的所有整数并按 <strong>升序</strong> 排序。.</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/q2-e1.png" /></p>

<pre>
<strong>输入：</strong>root1 = [2,1,4], root2 = [1,0,3]
<strong>输出：</strong>[0,1,1,2,3,4]
</pre>

<p><strong>示例 2：</strong></p>

<p><img alt="" src="./images/q2-e5-.png" /></p>

<pre>
<strong>输入：</strong>root1 = [1,null,8], root2 = [8,1]
<strong>输出：</strong>[1,1,8,8]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>每棵树的节点数在&nbsp;<code>[0, 5000]</code> 范围内</li>
	<li><code>-10<sup>5</sup>&nbsp;&lt;= Node.val &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：DFS + 归并

> **思考**
>
> 两棵 BST 的全部节点值需要排成非递减序列。收集后整体排序为 $O((n+m) \log(n+m))$，没有用到有序性。中序遍历一棵 BST 已得到有序序列，因此分别中序得到 $a$、 $b$，再按归并两路有序数组的方式合并，线性即可完成。

由于两棵树都是二叉搜索树，所以我们可以通过中序遍历得到两棵树的节点值序列 $a$ 和 $b$，然后使用双指针归并两个有序数组，得到最终的答案。

时间复杂度 $O(n+m)$，空间复杂度 $O(n+m)$。其中 $n$ 和 $m$ 分别是两棵树的节点数。

## Solution Explanation (English)

### Solution 1: DFS + Merge

> **Thinking**
>
> All values from two BSTs must be returned in nondecreasing order. Collecting them and sorting costs $O((n+m) \log(n+m))$ and ignores the trees' order. An in-order walk of a BST is already sorted, so we produce $a$ and $b$ separately and merge the two sorted lists in linear time.

Since both trees are binary search trees, we can obtain the node value sequences $a$ and $b$ of the two trees through in-order traversal. Then, we use two pointers to merge the two sorted arrays to get the final answer.

The time complexity is $O(n+m)$, and the space complexity is $O(n+m)$, where $n$ and $m$ are the number of nodes in the two trees, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入两棵 BST: root1 与 root2"]) --> A["分别中序遍历得到有序列表 a 与 b"]
    A --> B["设双指针 i = 0, j = 0"]
    B --> C{"i 未越界且 j 未越界?"}
    C -->|"是"| D["将 a[i] 与 b[j] 较小者放入结果并右移指针"]
    D --> C
    C -->|"否"| E["将未遍历完的数组剩余元素追加末尾"]
    E --> Z(["返回合并后的有序列表"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1305 All Elements in Two Binary Search Trees.js](./1305%20All%20Elements%20in%20Two%20Binary%20Search%20Trees.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/all-elements-in-two-binary-search-trees/description/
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
 * @param {TreeNode} root1
 * @param {TreeNode} root2
 * @return {number[]}
 */
function getAllElements(root1, root2) {
    const dfs = (root, nums)=>{
        if (!root) {
            return;
        }
        dfs(root.left, nums);
        nums.push(root.val);
        dfs(root.right, nums);
    };
    const a = [];
    const b = [];
    dfs(root1, a);
    dfs(root2, b);
    const [m, n] = [
        a.length,
        b.length
    ];
    const ans = [];
    let [i, j] = [
        0,
        0
    ];
    while(i < m && j < n){
        if (a[i] < b[j]) {
            ans.push(a[i++]);
        } else {
            ans.push(b[j++]);
        }
    }
    while(i < m){
        ans.push(a[i++]);
    }
    while(j < n){
        ans.push(b[j++]);
    }
    return ans;
}
```

### Go

> 源码：[1305 All Elements in Two Binary Search Trees.go](./1305%20All%20Elements%20in%20Two%20Binary%20Search%20Trees.go)

```go
// @desc see:https://leetcode.com/problems/all-elements-in-two-binary-search-trees/description/

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */
func getAllElements(root1 *TreeNode, root2 *TreeNode) (ans []int) {
	var dfs func(*TreeNode, *[]int)
	dfs = func(root *TreeNode, nums *[]int) {
		if root == nil {
			return
		}
		dfs(root.Left, nums)
		*nums = append(*nums, root.Val)
		dfs(root.Right, nums)
	}
	a, b := []int{}, []int{}
	dfs(root1, &a)
	dfs(root2, &b)
	i, j := 0, 0
	m, n := len(a), len(b)
	for i < m && j < n {
		if a[i] < b[j] {
			ans = append(ans, a[i])
			i++
		} else {
			ans = append(ans, b[j])
			j++
		}
	}
	for ; i < m; i++ {
		ans = append(ans, a[i])
	}
	for ; j < n; j++ {
		ans = append(ans, b[j])
	}
	return
}
```

### Rust

> 源码：[1305 All Elements in Two Binary Search Trees.rs](./1305%20All%20Elements%20in%20Two%20Binary%20Search%20Trees.rs)

```rust
// @desc see:https://leetcode.com/problems/all-elements-in-two-binary-search-trees/description/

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
use std::rc::Rc;
impl Solution {
    pub fn get_all_elements(
        root1: Option<Rc<RefCell<TreeNode>>>,
        root2: Option<Rc<RefCell<TreeNode>>>,
    ) -> Vec<i32> {
        let mut a = Vec::new();
        let mut b = Vec::new();

        Solution::dfs(&root1, &mut a);
        Solution::dfs(&root2, &mut b);

        let mut ans = Vec::new();
        let (mut i, mut j) = (0, 0);

        while i < a.len() && j < b.len() {
            if a[i] <= b[j] {
                ans.push(a[i]);
                i += 1;
            } else {
                ans.push(b[j]);
                j += 1;
            }
        }

        while i < a.len() {
            ans.push(a[i]);
            i += 1;
        }

        while j < b.len() {
            ans.push(b[j]);
            j += 1;
        }

        ans
    }

    fn dfs(root: &Option<Rc<RefCell<TreeNode>>>, nums: &mut Vec<i32>) {
        if let Some(node) = root {
            let node = node.borrow();
            Solution::dfs(&node.left, nums);
            nums.push(node.val);
            Solution::dfs(&node.right, nums);
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1305](https://leetcode.cn/problems/all-elements-in-two-binary-search-trees/description/) · [LeetCode #1305](https://leetcode.com/problems/all-elements-in-two-binary-search-trees/description/)。
