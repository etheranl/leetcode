# [1261. 在受污染的二叉树中查找元素 (Find Elements in a Contaminated Binary Tree)](https://leetcode.cn/problems/find-elements-in-a-contaminated-binary-tree/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`广度优先搜索`、`设计`、`哈希表`、`二叉树`
>
> [力扣中文题面](https://leetcode.cn/problems/find-elements-in-a-contaminated-binary-tree/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-elements-in-a-contaminated-binary-tree/description/) | 源码：[JavaScript](./1261%20Find%20Elements%20in%20a%20Contaminated%20Binary%20Tree.js) · [Go](./1261%20Find%20Elements%20in%20a%20Contaminated%20Binary%20Tree.go) · [Rust](./1261%20Find%20Elements%20in%20a%20Contaminated%20Binary%20Tree.rs)

## 题目描述

<p>给出一个满足下述规则的二叉树：</p>

<ol>
	<li><code>root.val == 0</code></li>
	<li>对于任意 <code>treeNode</code>：
	<ol type="a">
		<li>如果 <code>treeNode.val</code> 为&nbsp;<code>x</code> 且&nbsp;<code>treeNode.left != null</code>，那么&nbsp;<code>treeNode.left.val == 2 * x + 1</code></li>
		<li>如果 <code>treeNode.val</code> 为&nbsp;<code>x</code> 且 <code>treeNode.right != null</code>，那么&nbsp;<code>treeNode.right.val == 2 * x + 2</code></li>
	</ol>
	</li>
</ol>

<p>现在这个二叉树受到「污染」，所有的&nbsp;<code>treeNode.val</code>&nbsp;都变成了&nbsp;<code>-1</code>。</p>

<p>请你先还原二叉树，然后实现&nbsp;<code>FindElements</code>&nbsp;类：</p>

<ul>
	<li><code>FindElements(TreeNode* root)</code>&nbsp;用受污染的二叉树初始化对象，你需要先把它还原。</li>
	<li><code>bool find(int target)</code>&nbsp;判断目标值&nbsp;<code>target</code>&nbsp;是否存在于还原后的二叉树中并返回结果。</li>
</ul>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<p><strong><img alt="" src="./images/untitled-diagram-4-1.jpg" style="height: 119px; width: 320px;" /></strong></p>

<pre>
<strong>输入：</strong>
["FindElements","find","find"]
[[[-1,null,-1]],[1],[2]]
<strong>输出：</strong>
[null,false,true]
<strong>解释：</strong>
FindElements findElements = new FindElements([-1,null,-1]); 
findElements.find(1); // return False 
findElements.find(2); // return True </pre>

<p><strong class="example">示例 2：</strong></p>

<p><strong><img alt="" src="./images/untitled-diagram-4.jpg" style="height: 198px; width: 400px;" /></strong></p>

<pre>
<strong>输入：</strong>
["FindElements","find","find","find"]
[[[-1,-1,-1,-1,-1]],[1],[3],[5]]
<strong>输出：</strong>
[null,true,true,false]
<strong>解释：</strong>
FindElements findElements = new FindElements([-1,-1,-1,-1,-1]);
findElements.find(1); // return True
findElements.find(3); // return True
findElements.find(5); // return False</pre>

<p><strong class="example">示例 3：</strong></p>

<p><strong><img alt="" src="./images/untitled-diagram-4-1-1.jpg" style="height: 274px; width: 306px;" /></strong></p>

<pre>
<strong>输入：</strong>
["FindElements","find","find","find","find"]
[[[-1,null,-1,-1,null,-1]],[2],[3],[4],[5]]
<strong>输出：</strong>
[null,true,false,false,true]
<strong>解释：</strong>
FindElements findElements = new FindElements([-1,null,-1,-1,null,-1]);
findElements.find(2); // return True
findElements.find(3); // return False
findElements.find(4); // return False
findElements.find(5); // return True
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>TreeNode.val == -1</code></li>
	<li>二叉树的高度不超过&nbsp;<code>20</code></li>
	<li>节点的总数在&nbsp;<code>[1,&nbsp;10<sup>4</sup>]</code>&nbsp;之间</li>
	<li>调用&nbsp;<code>find()</code>&nbsp;的总次数在&nbsp;<code>[1,&nbsp;10<sup>4</sup>]</code>&nbsp;之间</li>
	<li><code>0 &lt;= target &lt;= 10<sup>6</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：DFS + 哈希表

> **思考**
>
> 被污染后值全是 $-1$，但父子仍满足 $\textit{left}=2x+1$、 $\textit{right}=2x+2$，根为 $0$。查找可达 $10^4$ 次，不宜每次从根重算路径。
>
> 构造时 DFS 恢复每个节点的值并放入哈希集合； $\textit{find}$ 只查询集合。一次遍历换来常数查找。

我们先通过 DFS 遍历二叉树，将节点值恢复为原来的值，并将所有节点值存入哈希表中。然后在查找时，只需要判断哈希表中是否存在目标值即可。

时间复杂度方面，初始化时需要遍历二叉树，时间复杂度为 $O(n)$，查找时只需要判断哈希表中是否存在目标值，时间复杂度为 $O(1)$。空间复杂度 $O(n)$。其中 $n$ 为二叉树节点个数。

## Solution Explanation (English)

### Solution 1: DFS + Hash Table

> **Thinking**
>
> After contamination every value is $-1$, but children still obey $\textit{left}=2x+1$ and $\textit{right}=2x+2$ with root $0$. $\textit{find}$ may run $10^4$ times, so we should not recompute a root-to-node path each query.
>
> Construction DFS restores every value into a hash set; $\textit{find}$ is a set lookup. One traversal buys constant-time queries.

First, we traverse the binary tree using DFS, restore the node values to their original values, and store all node values in a hash table. Then, when searching, we only need to check if the target value exists in the hash table.

In terms of time complexity, it takes $O(n)$ time to traverse the binary tree during initialization, and $O(1)$ time to check if the target value exists in the hash table during search. The space complexity is $O(n)$, where $n$ is the number of nodes in the binary tree.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入污染树 root"]) --> A["初始化集合 S 并将根恢复为 0"]
    A --> B["DFS 恢复节点值: 左 2x+1 右 2x+2"]
    B --> C["将恢复后的节点值存入集合 S"]
    C --> D{"调用 find(target)?"}
    D -->|"在 S 中"| E(["返回 true"])
    D -->|"不在"| F(["返回 false"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1261 Find Elements in a Contaminated Binary Tree.js](./1261%20Find%20Elements%20in%20a%20Contaminated%20Binary%20Tree.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-elements-in-a-contaminated-binary-tree/description/
 */

/**
 * Definition for a binary tree node.
 * function TreeNode(val, left, right) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.left = (left===undefined ? null : left)
 *     this.right = (right===undefined ? null : right)
 * }
 */

const s = Symbol.for('s');

/**
 * @param {TreeNode} root
 */
var FindElements = function (root) {
    root.val = 0;
    this[s] = new Set();

    const dfs = (node, x = 0) => {
        if (!node) return;

        this[s].add(x);
        dfs(node.left, x * 2 + 1);
        dfs(node.right, x * 2 + 2);
    };

    dfs(root);
};

/**
 * @param {number} target
 * @return {boolean}
 */
FindElements.prototype.find = function (target) {
    return this[s].has(target);
};

/**
 * Your FindElements object will be instantiated and called as such:
 * var obj = new FindElements(root)
 * var param_1 = obj.find(target)
 */
```

### Go

> 源码：[1261 Find Elements in a Contaminated Binary Tree.go](./1261%20Find%20Elements%20in%20a%20Contaminated%20Binary%20Tree.go)

```go
// @desc see:https://leetcode.com/problems/find-elements-in-a-contaminated-binary-tree/description/

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */
type FindElements struct {
	s map[int]bool
}

func Constructor(root *TreeNode) FindElements {
	root.Val = 0
	s := map[int]bool{}
	var dfs func(*TreeNode)
	dfs = func(root *TreeNode) {
		s[root.Val] = true
		if root.Left != nil {
			root.Left.Val = root.Val*2 + 1
			dfs(root.Left)
		}
		if root.Right != nil {
			root.Right.Val = root.Val*2 + 2
			dfs(root.Right)
		}
	}
	dfs(root)
	return FindElements{s}
}

func (this *FindElements) Find(target int) bool {
	return this.s[target]
}

/**
 * Your FindElements object will be instantiated and called as such:
 * obj := Constructor(root);
 * param_1 := obj.Find(target);
 */
```

### Rust

> 源码：[1261 Find Elements in a Contaminated Binary Tree.rs](./1261%20Find%20Elements%20in%20a%20Contaminated%20Binary%20Tree.rs)

```rust
// @desc see:https://leetcode.com/problems/find-elements-in-a-contaminated-binary-tree/description/

use std::cell::RefCell;
use std::rc::Rc;

pub struct FindElements {
    root: Option<Rc<RefCell<TreeNode>>>,
}

impl FindElements {
    fn new(root: Option<Rc<RefCell<TreeNode>>>) -> Self {
        Self { root }
    }

    fn find(&self, target: i32) -> bool {
        let target = target + 1;
        let mut node = self.root.clone();
        let mut probe = 1 << (31 - target.leading_zeros());

        loop {
            probe >>= 1;

            if probe == 0 {
                break;
            }

            #[expect(clippy::assigning_clones, reason = "false positive")]
            if let Some(node_rc) = node {
                let node_ref = node_rc.borrow();

                let child = if target & probe == 0 {
                    &node_ref.left
                } else {
                    &node_ref.right
                };
                node = child.clone();
            } else {
                return false;
            }
        }

        node.is_some()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1261](https://leetcode.cn/problems/find-elements-in-a-contaminated-binary-tree/description/) · [LeetCode #1261](https://leetcode.com/problems/find-elements-in-a-contaminated-binary-tree/description/)。
