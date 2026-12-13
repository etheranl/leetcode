# [1586. 二叉搜索树迭代器 II (Binary Search Tree Iterator II) 🔒](https://leetcode.cn/problems/binary-search-tree-iterator-ii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`栈`、`树`、`设计`、`二叉搜索树`、`二叉树`、`迭代器`
>
> [力扣中文题面](https://leetcode.cn/problems/binary-search-tree-iterator-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/binary-search-tree-iterator-ii/description/) | 源码：[JavaScript](./1586%20Binary%20Search%20Tree%20Iterator%20II.js) · [Go](./1586%20Binary%20Search%20Tree%20Iterator%20II.go) · [Rust](./1586%20Binary%20Search%20Tree%20Iterator%20II.rs)

## 题目描述

<p>实现二叉搜索树（BST）的<a href="https://baike.baidu.com/item/中序遍历/757281?fr=aladdin">中序遍历</a>迭代器&nbsp;<code>BSTIterator</code>&nbsp;类：</p>

<ul>
	<li><code>BSTIterator(TreeNode root)</code>&nbsp;初始化&nbsp;<code>BSTIterator</code>&nbsp;类的实例。二叉搜索树的根节点&nbsp;<code>root</code>&nbsp;作为构造函数的参数传入。内部指针使用一个不存在于树中且小于树中任意值的数值来初始化。</li>
	<li><code>boolean hasNext()</code>&nbsp;如果当前指针在中序遍历序列中，存在右侧数值，返回&nbsp;<code>true</code> ，否则返回&nbsp;<code>false</code>&nbsp;。</li>
	<li><code>int next()</code>&nbsp;将指针在中序遍历序列中向右移动，然后返回移动后指针所指数值。</li>
	<li><code>boolean hasPrev()</code>&nbsp;如果当前指针在中序遍历序列中，存在左侧数值，返回&nbsp;<code>true</code>&nbsp;，否则返回&nbsp;<code>false</code>&nbsp;。</li>
	<li><code>int prev()</code>&nbsp;将指针在中序遍历序列中向左移动，然后返回移动后指针所指数值。</li>
</ul>

<p>注意，虽然我们使用树中不存在的最小值来初始化内部指针，第一次调用&nbsp;<code>next()</code>&nbsp;需要返回二叉搜索树中最小的元素。</p>

<p>你可以假设&nbsp;<code>next()</code>&nbsp;和&nbsp;<code>prev()</code>&nbsp;的调用总是有效的。即，当&nbsp;<code>next()</code>/<code>prev()</code>&nbsp;被调用的时候，在中序遍历序列中一定存在下一个/上一个元素。</p>

<p><strong>进阶：</strong>你可以不提前遍历树中的值来解决问题吗？</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<p><strong><img alt="" src="./images/untitled-diagram-1.png" style="height: 201px; width: 201px;"></strong></p>

<pre><strong>输入</strong>
[&quot;BSTIterator&quot;, &quot;next&quot;, &quot;next&quot;, &quot;prev&quot;, &quot;next&quot;, &quot;hasNext&quot;, &quot;next&quot;, &quot;next&quot;, &quot;next&quot;, &quot;hasNext&quot;, &quot;hasPrev&quot;, &quot;prev&quot;, &quot;prev&quot;]
[[[7, 3, 15, null, null, 9, 20]], [null], [null], [null], [null], [null], [null], [null], [null], [null], [null], [null], [null]]
<strong>输出</strong>
[null, 3, 7, 3, 7, true, 9, 15, 20, false, true, 15, 9]

<strong>解释</strong>
// 划线的元素表示指针当前的位置。
BSTIterator bSTIterator = new BSTIterator([7, 3, 15, null, null, 9, 20]); // 当前状态为 &lt;u&gt; &lt;/u&gt; [3, 7, 9, 15, 20]
bSTIterator.next(); // 状态变为 [&lt;u&gt;3&lt;/u&gt;, 7, 9, 15, 20], 返回 3
bSTIterator.next(); // 状态变为 [3, &lt;u&gt;7&lt;/u&gt;, 9, 15, 20], 返回 7
bSTIterator.prev(); // 状态变为 [&lt;u&gt;3&lt;/u&gt;, 7, 9, 15, 20], 返回 3
bSTIterator.next(); // 状态变为 [3, &lt;u&gt;7&lt;/u&gt;, 9, 15, 20], 返回 7
bSTIterator.hasNext(); // 返回 true
bSTIterator.next(); // 状态变为 [3, 7, &lt;u&gt;9&lt;/u&gt;, 15, 20], 返回 9
bSTIterator.next(); // 状态变为 [3, 7, 9, &lt;u&gt;15&lt;/u&gt;, 20], 返回 15
bSTIterator.next(); // 状态变为 [3, 7, 9, 15, &lt;u&gt;20&lt;/u&gt;], 返回 20
bSTIterator.hasNext(); // 返回 false
bSTIterator.hasPrev(); // 返回 true
bSTIterator.prev(); // 状态变为 [3, 7, 9, &lt;u&gt;15&lt;/u&gt;, 20], 返回 15
bSTIterator.prev(); // 状态变为 [3, 7, &lt;u&gt;9&lt;/u&gt;, 15, 20], 返回 9
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li>树中节点个数的范围是&nbsp;<code>[1, 10<sup>5</sup>]</code>&nbsp;。</li>
	<li><code>0 &lt;= Node.val &lt;= 10<sup>6</sup></code></li>
	<li>最多调用&nbsp;10<sup>5</sup>&nbsp;次&nbsp;<code>hasNext</code>、&nbsp;<code>next</code>、&nbsp;<code>hasPrev</code>&nbsp;和&nbsp;<code>prev</code>&nbsp;。</li>
</ul>

## 解题思路（中文）

### 方法一：中序遍历 + 数组

> **思考**
>
> 迭代器要同时支持 $\textit{next}$ 与 $\textit{prev}$，调用达 $10^5$ 次。只保存当前指针的栈式中序可以前进，回退却要重新找前驱。
>
> 中序遍历把 BST 展成有序数组，用下标 $i$ 表示当前位置。前进、后退都是 $i\pm 1$，判空即比较边界。初始化线性，之后每次操作常数时间。

我们可以使用中序遍历将二叉搜索树的所有节点的值存储到数组 $\textit{nums}$ 中，然后使用数组实现迭代器。我们定义一个指针 $i$，初始时 $i = -1$，表示指向数组 $\textit{nums}$ 中的一个元素。每次调用 $\textit{next}()$ 时，我们将 $i$ 的值加 $1$，并返回 $\textit{nums}[i]$；每次调用 $\textit{prev}()$ 时，我们将 $i$ 的值减 $1$，并返回 $\textit{nums}[i]$。

时间复杂度方面，初始化迭代器需要 $O(n)$ 的时间，其中 $n$ 是二叉搜索树的节点数。每次调用 $\textit{next}()$ 和 $\textit{prev}()$ 都需要 $O(1)$ 的时间。空间复杂度方面，我们需要 $O(n)$ 的空间存储二叉搜索树的所有节点的值。

## Solution Explanation (English)

### Solution 1: In-order Traversal + Array

> **Thinking**
>
> The iterator must support both $\textit{next}$ and $\textit{prev}$ for up to $10^5$ calls. A stack that only stores the path to the current node can walk forward, but stepping back needs a predecessor search.
>
> An inorder walk flattens the BST into a sorted array; an index $i$ is the cursor. Next and prev become $i\pm 1$, and emptiness is a bound check. Initialization is linear; each later call is constant time.

We can use in-order traversal to store the values of all nodes in the binary search tree into an array $\textit{nums}$, and then use the array to implement the iterator. We define a pointer $i$, initially $i = -1$, which points to an element in the array $\textit{nums}$. Each time we call $\textit{next}()$, we add $1$ to the value of $i$ and return $\textit{nums}[i]$; each time we call $\textit{prev}()$, we subtract $1$ from the value of $i$ and return $\textit{nums}[i]$.

In terms of time complexity, initializing the iterator requires $O(n)$ time, where $n$ is the number of nodes in the binary search tree. Each call to $\textit{next}()$ and $\textit{prev}()$ requires $O(1)$ time. In terms of space complexity, we need $O(n)$ space to store the values of all nodes in the binary search tree.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["初始化 BSTIterator(root)"]) --> A["中序遍历 BST 将节点值存入有序数组 nums"]
    A --> B["设数组长度 n 与当前下标指针 i = -1"]
    B --> C{"调用接口类型?"}
    C -->|"hasNext / next"| D["判 i 小于 n - 1，或指针右移返回 nums[++i]"]
    C -->|"hasPrev / prev"| E["判 i 大于 0，或指针左移返回 nums[--i]"]
    D --> Z(["响应迭代查询"])
    E --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1586 Binary Search Tree Iterator II.js](./1586%20Binary%20Search%20Tree%20Iterator%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/binary-search-tree-iterator-ii/description/
 */

class BSTIterator {
    nums;
    n;
    i;
    constructor(root){
        this.nums = [];
        const dfs = (root)=>{
            if (!root) {
                return;
            }
            dfs(root.left);
            this.nums.push(root.val);
            dfs(root.right);
        };
        dfs(root);
        this.n = this.nums.length;
        this.i = -1;
    }
    hasNext() {
        return this.i < this.n - 1;
    }
    next() {
        return this.nums[++this.i];
    }
    hasPrev() {
        return this.i > 0;
    }
    prev() {
        return this.nums[--this.i];
    }
}
```

### Go

> 源码：[1586 Binary Search Tree Iterator II.go](./1586%20Binary%20Search%20Tree%20Iterator%20II.go)

```go
// @desc see:https://leetcode.com/problems/binary-search-tree-iterator-ii/description/

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */
type BSTIterator struct {
	nums []int
	i, n int
}

func Constructor(root *TreeNode) BSTIterator {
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
	return BSTIterator{nums, -1, len(nums)}
}

func (this *BSTIterator) HasNext() bool {
	return this.i < this.n-1
}

func (this *BSTIterator) Next() int {
	this.i++
	return this.nums[this.i]
}

func (this *BSTIterator) HasPrev() bool {
	return this.i > 0
}

func (this *BSTIterator) Prev() int {
	this.i--
	return this.nums[this.i]
}

/**
 * Your BSTIterator object will be instantiated and called as such:
 * obj := Constructor(root);
 * param_1 := obj.HasNext();
 * param_2 := obj.Next();
 * param_3 := obj.HasPrev();
 * param_4 := obj.Prev();
 */
```

### Rust

> 源码：[1586 Binary Search Tree Iterator II.rs](./1586%20Binary%20Search%20Tree%20Iterator%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/binary-search-tree-iterator-ii/description/

use std::cell::RefCell;
use std::rc::Rc;

pub struct BSTIterator {
    nums: Vec<i32>,
    idx: isize,
}

impl BSTIterator {
    pub fn new(root: Option<Rc<RefCell<TreeNode>>>) -> Self {
        fn inorder(node: &Option<Rc<RefCell<TreeNode>>>, nums: &mut Vec<i32>) {
            let Some(rc) = node else { return; };
            let n = rc.borrow();
            inorder(&n.left, nums);
            nums.push(n.val);
            inorder(&n.right, nums);
        }

        let mut nums = Vec::new();
        inorder(&root, &mut nums);
        BSTIterator { nums, idx: -1 }
    }

    pub fn has_next(&self) -> bool {
        self.idx + 1 < self.nums.len() as isize
    }

    pub fn next(&mut self) -> i32 {
        self.idx += 1;
        self.nums[self.idx as usize]
    }

    pub fn has_prev(&self) -> bool {
        self.idx > 0
    }

    pub fn prev(&mut self) -> i32 {
        self.idx -= 1;
        self.nums[self.idx as usize]
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #1586](https://leetcode.cn/problems/binary-search-tree-iterator-ii/description/) · [LeetCode #1586](https://leetcode.com/problems/binary-search-tree-iterator-ii/description/)。
