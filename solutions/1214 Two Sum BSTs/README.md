# [1214. 查找两棵二叉搜索树之和 (Two Sum BSTs) 🔒](https://leetcode.cn/problems/two-sum-bsts/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`栈`、`树`、`深度优先搜索`、`二叉搜索树`、`双指针`、`二分查找`、`二叉树`
>
> [力扣中文题面](https://leetcode.cn/problems/two-sum-bsts/description/) · [LeetCode 英文题面](https://leetcode.com/problems/two-sum-bsts/description/) | 源码：[JavaScript](./1214%20Two%20Sum%20BSTs.js) · [Go](./1214%20Two%20Sum%20BSTs.go) · [Rust](./1214%20Two%20Sum%20BSTs.rs)

## 题目描述

<p>给出两棵二叉搜索树的根节点&nbsp;<meta charset="UTF-8" /><code>root1</code>&nbsp;和<meta charset="UTF-8" />&nbsp;<code>root2</code>&nbsp;，请你从两棵树中各找出一个节点，使得这两个节点的值之和等于目标值&nbsp;<code>Target</code>。</p>

<p>如果可以找到返回&nbsp;<code>True</code>，否则返回&nbsp;<code>False</code>。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/ex1.png" style="height: 169px; width: 369px;" /></p>

<pre>
<strong>输入：</strong>root1 = [2,1,4], root2 = [1,0,3], target = 5
<strong>输出：</strong>true
<strong>解释：</strong>2 加 3 和为 5 。
</pre>

<p><strong>示例 2：</strong></p>

<p><img src="./images/ex2.png" style="height: 290px; width: 453px;" /></p>

<pre>
<strong>输入：</strong>root1 = [0,-10,10], root2 = [5,1,7,0,2], target = 18
<strong>输出：</strong>false</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>每棵树上节点数在<meta charset="UTF-8" />&nbsp;<code>[1, 5000]</code>&nbsp;范围内。<meta charset="UTF-8" /></li>
	<li><code>-10<sup>9</sup>&nbsp;&lt;= Node.val, target &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：中序遍历 + 双指针

> **思考**
>
> 在一棵 BST 中查找 $\textit{target}-x$ 需 $O(n \log n)$ 次检索，节点数达 $5000$ 可以接受，但要处理两棵树的配对。中序遍历得到两个有序数组后，问题化为有序数组的两数之和。
>
> 两指针分居 $\textit{nums}[0]$ 左端与 $\textit{nums}[1]$ 右端：和偏小则左指针右移，和偏大则右指针左移。BST 的中序保证有序，双指针保证线性配对。

我们分别对两棵树进行中序遍历，得到两个有序数组 $\textit{nums}[0]$ 和 $\textit{nums}[1]$，然后使用双指针的方法判断是否存在两个数的和为目标值。双指针判断方法如下：

初始化两个指针 $i$ 和 $j$，分别指向数组 $\textit{nums}[0]$ 的左边界和数组 $\textit{nums}[1]$ 的右边界；

每次比较 $x = \textit{nums}[0][i] + \textit{nums}[1][j]$ 与目标值的大小。如果 $x = \textit{target}$，则返回 `true`；否则，如果 $x \lt \textit{target}$，则 $i$ 右移一位；否则，如果 $x \gt \textit{target}$，则 $j$ 左移一位。

时间复杂度 $O(m + n)$，空间复杂度 $O(m + n)$。其中 $m$ 和 $n$ 分别为两棵树的节点数。

## Solution Explanation (English)

### Solution 1: In-order Traversal + Two Pointers

> **Thinking**
>
> Searching $\textit{target}-x$ in one BST is $O(n \log n)$ and acceptable for $5000$ nodes, but we must pair values from two trees. Inorder traversals yield two sorted arrays, i.e. two-sum on sorted lists.
>
> Pointers sit at the left of $\textit{nums}[0]$ and the right of $\textit{nums}[1]$: a small sum advances the left pointer, a large sum retreats the right. Inorder supplies order; two pointers pair in linear time.

We perform in-order traversals on the two trees separately, obtaining two sorted arrays $\textit{nums}[0]$ and $\textit{nums}[1]$. Then we use a two-pointer method to determine whether there exist two numbers whose sum equals the target value. The two-pointer method is as follows:

Initialize two pointers $i$ and $j$, pointing to the left boundary of array $\textit{nums}[0]$ and the right boundary of array $\textit{nums}[1]$ respectively;

Each time, compare the sum $x = \textit{nums}[0][i] + \textit{nums}[1][j]$ with the target value. If $x = \textit{target}$, return `true`; otherwise, if $x \lt \textit{target}$, move $i$ one step to the right; otherwise, if $x \gt \textit{target}$, move $j$ one step to the left.

The time complexity is $O(m + n)$, and the space complexity is $O(m + n)$, where $m$ and $n$ are the number of nodes in the two trees respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入两棵 BST 根节点与 target"]) --> A["中序遍历两棵树得升序数组 nums0 与 nums1"]
    A --> B["设双指针 i 指向 nums0 首，j 指向 nums1 尾"]
    B --> C{"nums0[i] + nums1[j] 等于 target?"}
    C -->|"是"| D(["返回 true"])
    C -->|"和偏小"| E["左指针右移 i++"]
    C -->|"和偏大"| F["右指针左移 j--"]
    E --> G{"指针未越界?"}
    F --> G
    G -->|"是"| B
    G -->|"否"| Z(["返回 false"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1214 Two Sum BSTs.js](./1214%20Two%20Sum%20BSTs.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/two-sum-bsts/description/
 */

function twoSumBSTs(root1, root2, target) {
    const nums = Array(2).fill(0).map(()=>[]);
    const dfs = (root, i)=>{
        if (!root) {
            return;
        }
        dfs(root.left, i);
        nums[i].push(root.val);
        dfs(root.right, i);
    };
    dfs(root1, 0);
    dfs(root2, 1);
    let i = 0;
    let j = nums[1].length - 1;
    while(i < nums[0].length && j >= 0){
        const x = nums[0][i] + nums[1][j];
        if (x === target) {
            return true;
        }
        if (x < target) {
            ++i;
        } else {
            --j;
        }
    }
    return false;
}
```

### Go

> 源码：[1214 Two Sum BSTs.go](./1214%20Two%20Sum%20BSTs.go)

```go
// @desc see:https://leetcode.com/problems/two-sum-bsts/description/

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */
func twoSumBSTs(root1 *TreeNode, root2 *TreeNode, target int) bool {
	nums := [2][]int{}
	var dfs func(*TreeNode, int)
	dfs = func(root *TreeNode, i int) {
		if root == nil {
			return
		}
		dfs(root.Left, i)
		nums[i] = append(nums[i], root.Val)
		dfs(root.Right, i)
	}
	dfs(root1, 0)
	dfs(root2, 1)
	i, j := 0, len(nums[1])-1
	for i < len(nums[0]) && j >= 0 {
		x := nums[0][i] + nums[1][j]
		if x == target {
			return true
		}
		if x < target {
			i++
		} else {
			j--
		}
	}
	return false
}
```

### Rust

> 源码：[1214 Two Sum BSTs.rs](./1214%20Two%20Sum%20BSTs.rs)

```rust
// @desc see:https://leetcode.com/problems/two-sum-bsts/description/

use std::cell::RefCell;
use std::rc::Rc;

impl Solution {
    pub fn two_sum_bsts(
        root1: Option<Rc<RefCell<TreeNode>>>,
        root2: Option<Rc<RefCell<TreeNode>>>,
        target: i32,
    ) -> bool {
        fn inorder(node: &Option<Rc<RefCell<TreeNode>>>, out: &mut Vec<i32>) {
            let Some(rc) = node else { return; };
            let n = rc.borrow();
            inorder(&n.left, out);
            out.push(n.val);
            inorder(&n.right, out);
        }

        let mut v1 = Vec::new();
        let mut v2 = Vec::new();
        inorder(&root1, &mut v1);
        inorder(&root2, &mut v2);

        let mut i = 0usize;
        let mut j = v2.len() as isize - 1;
        while i < v1.len() && j >= 0 {
            let sum = v1[i] + v2[j as usize];
            if sum == target {
                return true;
            }
            if sum < target {
                i += 1;
            } else {
                j -= 1;
            }
        }
        false
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #1214](https://leetcode.cn/problems/two-sum-bsts/description/) · [LeetCode #1214](https://leetcode.com/problems/two-sum-bsts/description/)。
