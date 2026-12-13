# [1485. 克隆含随机指针的二叉树 (Clone Binary Tree With Random Pointer) 🔒](https://leetcode.cn/problems/clone-binary-tree-with-random-pointer/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`广度优先搜索`、`哈希表`、`二叉树`
>
> [力扣中文题面](https://leetcode.cn/problems/clone-binary-tree-with-random-pointer/description/) · [LeetCode 英文题面](https://leetcode.com/problems/clone-binary-tree-with-random-pointer/description/) | 源码：[JavaScript](./1485%20Clone%20Binary%20Tree%20With%20Random%20Pointer.js) · [Go](./1485%20Clone%20Binary%20Tree%20With%20Random%20Pointer.go) · [Rust](./1485%20Clone%20Binary%20Tree%20With%20Random%20Pointer.rs)

## 题目描述

<p>给你一个二叉树，树中每个节点都含有一个附加的随机指针，该指针可以指向树中的任何节点或者指向空（<code>null</code>）。</p>

<p>请返回该树的 <strong><a href="https://baike.baidu.com/item/%E6%B7%B1%E6%8B%B7%E8%B4%9D/22785317?fr=aladdin" target="_blank">深拷贝</a></strong> 。</p>

<p>该树的输入/输出形式与普通二叉树相同，每个节点都用 <code>[val, random_index]</code> 表示：</p>

<ul>
	<li><code>val</code>：表示 <code>Node.val</code> 的整数</li>
	<li><code>random_index</code>：随机指针指向的节点（在输入的树数组中）的下标；如果未指向任何节点，则为 <code>null</code> 。</li>
</ul>

<p>该树以 <code>Node</code> 类的形式给出，而你需要以 <code>NodeCopy</code> 类的形式返回克隆得到的树。<code>NodeCopy</code> 类和<code>Node</code> 类定义一致。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img src="./images/clone_1.png" style="height: 473px; width: 500px;" /></p>

<pre>
<strong>输入：</strong>root = [[1,null],null,[4,3],[7,0]]
<strong>输出：</strong>[[1,null],null,[4,3],[7,0]]
<strong>解释：</strong>初始二叉树为 [1,null,4,7] 。
节点 1 的随机指针指向 null，所以表示为 [1, null] 。
节点 4 的随机指针指向 7，所以表示为 [4, 3] 其中 3 是树数组中节点 7 对应的下标。
节点 7 的随机指针指向 1，所以表示为 [7, 0] 其中 0 是树数组中节点 1 对应的下标。
</pre>

<p><strong>示例 2：</strong></p>

<p><img src="./images/clone_2.png" style="height: 540px; width: 500px;" /></p>

<pre>
<strong>输入：</strong>root = [[1,4],null,[1,0],null,[1,5],[1,5]]
<strong>输出：</strong>[[1,4],null,[1,0],null,[1,5],[1,5]]
<strong>解释：</strong>节点的随机指针可以指向它自身。
</pre>

<p><strong>示例 3：</strong></p>

<p><img alt="" src="./images/e2.png" style="height: 426px; width: 500px;" /></p>

<pre>
<strong>输入：</strong>root = [[1,6],[2,5],[3,4],[4,3],[5,2],[6,1],[7,0]]
<strong>输出：</strong>[[1,6],[2,5],[3,4],[4,3],[5,2],[6,1],[7,0]]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>tree</code> 中节点数目范围是 <code>[0, 1000]</code></li>
	<li>每个节点的值的范围是 <code>[1, 10^6]</code></li>
</ul>

## 解题思路（中文）

### 方法一：哈希表 + DFS

> **思考**
>
> 除左右孩子外还有 $\textit{random}$，可能指向任意已访问或未访问节点，朴素递归会在环上死循环或重复复制。
>
> 用哈希表记下原节点到副本的映射：先建副本并写入表，再递归左、右、 $\textit{random}$。已复制的节点直接返回映射，保证同一原节点只生成一份。

我们用哈希表 $\textit{seen}$ 记录原树中每个节点与其拷贝节点的对应关系，然后进行深度优先搜索。

定义函数 $\textit{dfs}(\textit{root})$，返回节点 $\textit{root}$ 的拷贝。过程如下：

- 若 $\textit{root}$ 为空，返回空；
- 若 $\textit{root}$ 已在 $\textit{seen}$ 中，返回 $\textit{seen}[\textit{root}]$；
- 否则创建拷贝节点 $\textit{copy}$，令 $\textit{seen}[\textit{root}] = \textit{copy}$，再分别递归处理 $\textit{root}$ 的左子节点、右子节点和 $\textit{random}$ 指针；
- 最后返回 $\textit{copy}$。

主函数返回 $\textit{dfs}(\textit{root})$。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是节点数量。

## Solution Explanation (English)

### Solution 1: Hash Table + DFS

> **Thinking**
>
> Besides left and right there is a $\textit{random}$ pointer that may form cycles, so a naive recursion can loop or copy a node twice.
>
> Map each original node to its copy: create the copy first, then recurse on left, right, and $\textit{random}$. A hit in the map returns the existing copy.

We use a hash table $\textit{seen}$ to record the correspondence between each node in the original tree and its copy, then perform a depth-first search.

Define $\textit{dfs}(\textit{root})$ to return the copy of $\textit{root}$:

- If $\textit{root}$ is null, return null;
- If $\textit{root}$ is already in $\textit{seen}$, return $\textit{seen}[\textit{root}]$;
- Otherwise create a copy node $\textit{copy}$, set $\textit{seen}[\textit{root}] = \textit{copy}$, then recurse on the left child, right child, and $\textit{random}$ pointer;
- Finally return $\textit{copy}$.

The main function returns $\textit{dfs}(\textit{root})$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the number of nodes.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入含 random 指针的 root"]) --> A["初始化映射哈希表 seen"]
    A --> B{"node 为空或已在 seen 中?"}
    B -->|"为空"| C(["返回 null"])
    B -->|"已在 seen"| D(["直接返回 seen[node]"])
    B -->|"未访问"| E["创建新节点 copy 并存入 seen[node] = copy"]
    E --> F["递归拷贝 left, right 与 random 指针"]
    F --> Z(["返回 copy"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1485 Clone Binary Tree With Random Pointer.js](./1485%20Clone%20Binary%20Tree%20With%20Random%20Pointer.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/clone-binary-tree-with-random-pointer/description/
 */

function copyRandomBinaryTree(root) {
    const seen = new Map();
    const dfs = (root)=>{
        if (root === null) {
            return null;
        }
        if (seen.has(root)) {
            return seen.get(root);
        }
        const copy = new NodeCopy(root.val);
        seen.set(root, copy);
        copy.left = dfs(root.left);
        copy.right = dfs(root.right);
        copy.random = dfs(root.random);
        return copy;
    };
    return dfs(root);
}
```

### Go

> 源码：[1485 Clone Binary Tree With Random Pointer.go](./1485%20Clone%20Binary%20Tree%20With%20Random%20Pointer.go)

```go
// @desc see:https://leetcode.com/problems/clone-binary-tree-with-random-pointer/description/

/**
 * Definition for a Node.
 * type Node struct {
 *     Val int
 *     Left *Node
 *     Right *Node
 *     Random *Node
 * }
 */

func copyRandomBinaryTree(root *Node) *NodeCopy {
	seen := make(map[*Node]*NodeCopy)
	var dfs func(root *Node) *NodeCopy
	dfs = func(root *Node) *NodeCopy {
		if root == nil {
			return nil
		}
		if v, ok := seen[root]; ok {
			return v
		}
		copy := &NodeCopy{Val: root.Val}
		seen[root] = copy
		copy.Left = dfs(root.Left)
		copy.Right = dfs(root.Right)
		copy.Random = dfs(root.Random)
		return copy
	}
	return dfs(root)
}
```

### Rust

> 源码：[1485 Clone Binary Tree With Random Pointer.rs](./1485%20Clone%20Binary%20Tree%20With%20Random%20Pointer.rs)

```rust
// @desc see:https://leetcode.com/problems/clone-binary-tree-with-random-pointer/description/

use std::cell::RefCell;
use std::collections::HashMap;
use std::rc::Rc;

#[derive(Debug, PartialEq, Eq)]
pub struct Node {
    pub val: i32,
    pub left: Option<Rc<RefCell<Node>>>,
    pub right: Option<Rc<RefCell<Node>>>,
    pub random: Option<Rc<RefCell<Node>>>,
}

#[derive(Debug, PartialEq, Eq)]
pub struct NodeCopy {
    pub val: i32,
    pub left: Option<Rc<RefCell<NodeCopy>>>,
    pub right: Option<Rc<RefCell<NodeCopy>>>,
    pub random: Option<Rc<RefCell<NodeCopy>>>,
}

impl Solution {
    pub fn copy_random_binary_tree(
        root: Option<Rc<RefCell<Node>>>,
    ) -> Option<Rc<RefCell<NodeCopy>>> {
        fn dfs(
            node: &Option<Rc<RefCell<Node>>>,
            seen: &mut HashMap<*const RefCell<Node>, Rc<RefCell<NodeCopy>>>,
        ) -> Option<Rc<RefCell<NodeCopy>>> {
            let rc = node.as_ref()?;
            let ptr = Rc::as_ptr(rc);
            if let Some(cloned) = seen.get(&ptr) {
                return Some(Rc::clone(cloned));
            }
            let borrowed = rc.borrow();
            let copy = Rc::new(RefCell::new(NodeCopy {
                val: borrowed.val,
                left: None,
                right: None,
                random: None,
            }));
            seen.insert(ptr, Rc::clone(&copy));
            let left = dfs(&borrowed.left, seen);
            let right = dfs(&borrowed.right, seen);
            let random = dfs(&borrowed.random, seen);
            let mut copy_mut = copy.borrow_mut();
            copy_mut.left = left;
            copy_mut.right = right;
            copy_mut.random = random;
            drop(copy_mut);
            Some(copy)
        }

        let mut seen = HashMap::new();
        dfs(&root, &mut seen)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1485](https://leetcode.cn/problems/clone-binary-tree-with-random-pointer/description/) · [LeetCode #1485](https://leetcode.com/problems/clone-binary-tree-with-random-pointer/description/)。
