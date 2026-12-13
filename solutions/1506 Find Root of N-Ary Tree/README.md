# [1506. 找到 N 叉树的根节点 (Find Root of N-Ary Tree) 🔒](https://leetcode.cn/problems/find-root-of-n-ary-tree/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`位运算`、`树`、`深度优先搜索`、`哈希表`
>
> [力扣中文题面](https://leetcode.cn/problems/find-root-of-n-ary-tree/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-root-of-n-ary-tree/description/) | 源码：[JavaScript](./1506%20Find%20Root%20of%20N-Ary%20Tree.js) · [Go](./1506%20Find%20Root%20of%20N-Ary%20Tree.go) · [Rust](./1506%20Find%20Root%20of%20N-Ary%20Tree.rs)

## 题目描述

<p>给定一棵&nbsp;<a href="https://leetcode.cn/explore/learn/card/n-ary-tree/" target="_blank">N 叉树</a>&nbsp;的所有节点在一个数组&nbsp;&nbsp;<code>Node[] tree</code>&nbsp;中，树中每个节点都有 <strong>唯一的值</strong> 。</p>

<p>找到并返回 N 叉树的 <strong>根节点 </strong>。</p>

<p>&nbsp;</p>

<p><strong>自定义测试：</strong></p>

<p><em>N 叉树的输入序列为其层序遍历序列，每组子节点用 null 分隔（见示例）。</em></p>

<p><em><img alt="" src="./images/sample_4_964.png" style="width:300px" /></em></p>

<p>上图中的 N 叉树的序列化描述为 <code>[1,null,2,3,4,5,null,null,6,7,null,8,null,9,10,null,null,11,null,12,null,13,null,null,14]</code> 。</p>

<p><strong>测试将以下列方式进行：</strong></p>

<ul>
	<li>输入数据的形式为树的序列化描述。</li>
	<li>驱动程序代码将根据序列化的输入数据构造树，并以任意顺序将每个 <code>Node</code> 对象放入一个数组中。</li>
	<li>驱动程序代码将把数组传递给 <code>findRoot</code> ，你所编写的函数应该在数组中查找并返回根 <code>Node</code> 对象。</li>
	<li>驱动程序代码将接受返回的 <code>Node</code> 对象并对其进行序列化。如果序列化的结果和输入数据 <strong>相同</strong> ，则测试 <strong>通过</strong> 。</li>
</ul>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<p><img src="./images/narytreeexample.png" style="width:250px" /></p>

<pre>
<strong>输入：</strong>tree = [1,null,3,2,4,null,5,6]
<strong>输出：</strong>[1,null,3,2,4,null,5,6]
<strong>解释：</strong>来自输入数据的树如上所示。
驱动程序代码创建树，并以任意顺序向 findRoot 提供 Node 对象。
例如，传递的数组可以是 [Node(5),Node(4),Node(3),Node(6),Node(2),Node(1)] 或 [Node(2),Node(6),Node(1),Node(3),Node(5),Node(4)] 。
findRoot 函数应该返回根 Node(1) ，驱动程序代码将序列化它并与输入数据进行比较。
输入数据和序列化的 Node(1) 相同，因此测试通过。</pre>

<p><strong class="example">示例 2：</strong></p>

<p><img alt="" src="./images/sample_4_964.png" style="height:241px; width:296px" /></p>

<pre>
<strong>输入：</strong>tree = [1,null,2,3,4,5,null,null,6,7,null,8,null,9,10,null,null,11,null,12,null,13,null,null,14]
<strong>输出：</strong>[1,null,2,3,4,5,null,null,6,7,null,8,null,9,10,null,null,11,null,12,null,13,null,null,14]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>节点的总个数在&nbsp;<code>[1,&nbsp;5*10^4]</code>&nbsp;之间。</li>
	<li>每个节点都有唯一的值。</li>
</ul>

<p>&nbsp;</p>

<p><strong>进阶：</strong></p>

<ul>
	<li>你可以使用 O(1) 额外内存空间且 O(n) 时间复杂度的算法来找到该树的根节点吗？</li>
</ul>

## 解题思路（中文）

### 方法一：位运算

> **思考**
>
> 给定一棵 $N$ 叉树的全部节点，求根。根在列表中只出现一次，其余节点还会作为某个父亲的孩子再出现一次。用哈希表记录所有孩子后，列表中未出现在孩子集合里的节点即为根，但需要额外线性空间。
>
> 每个非根值出现偶数次、根值出现奇数次，异或恰好消去成对出现的值。遍历每个节点及其孩子，将全部值异或到 $x$，再在列表中找回值为 $x$ 的节点即可，额外空间为常数。

对于一棵 N 叉树的节点，如果该节点是根节点，那么该节点只会出现一次在数组 `tree` 中；而如果该节点不是根节点，那么该节点会出现两次，一次在数组 `tree` 中，一次在该节点的父节点的 `children` 数组中。

因此，我们可以遍历数组 `tree`，计算每个节点的值以及其所有子节点的值的异或和，记录在变量 $x$ 中。遍历结束后，我们得到的 $x$ 就是根节点的值。

接下来，我们再遍历数组 `tree`，找到值为 $x$ 的节点，即为根节点，返回即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为数组 $\textit{tree}$ 的长度。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Given every node of an $N$-ary tree, we must recover the root. The root appears once in the list; every other node also appears as someone's child. Recording all children in a hash set and taking the node absent from that set works, but uses linear extra space.
>
> Non-root values occur an even number of times and the root an odd number of times, so XOR cancels the pairs. XOR every node value with all of its children's values, then look up the node whose value equals that XOR. The extra space is constant.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 N 叉树节点列表 tree"]) --> A["初始化异或和 x = 0"]
    A --> B["遍历每个节点及全部子节点，将 val 累异或到 x"]
    B --> C["非根出现 2 次抵消，仅根值保留在 x 中"]
    C --> Z(["在 tree 中查值等于 x 的节点返回"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1506 Find Root of N-Ary Tree.js](./1506%20Find%20Root%20of%20N-Ary%20Tree.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-root-of-n-ary-tree/description/
 */

function findRoot(tree) {
    let x = 0;
    for (const node of tree){
        x ^= node.val;
        for (const child of node.children){
            x ^= child.val;
        }
    }
    return tree.find((node)=>node.val === x) || null;
}
```

### Go

> 源码：[1506 Find Root of N-Ary Tree.go](./1506%20Find%20Root%20of%20N-Ary%20Tree.go)

```go
// @desc see:https://leetcode.com/problems/find-root-of-n-ary-tree/description/

/**
 * Definition for a Node.
 * type Node struct {
 *     Val int
 *     Children []*Node
 * }
 */

func findRoot(tree []*Node) *Node {
	x := 0
	for _, node := range tree {
		x ^= node.Val
		for _, child := range node.Children {
			x ^= child.Val
		}
	}
	for i := 0; ; i++ {
		if tree[i].Val == x {
			return tree[i]
		}
	}
}
```

### Rust

> 源码：[1506 Find Root of N-Ary Tree.rs](./1506%20Find%20Root%20of%20N-Ary%20Tree.rs)

```rust
// @desc see:https://leetcode.com/problems/find-root-of-n-ary-tree/description/

use std::cell::RefCell;
use std::rc::Rc;

#[derive(Debug, PartialEq, Eq)]
pub struct Node {
    pub val: i32,
    pub children: Vec<Option<Rc<RefCell<Node>>>>,
}

impl Solution {
    pub fn find_root(tree: Vec<Option<Rc<RefCell<Node>>>>) -> Option<Rc<RefCell<Node>>> {
        let mut x = 0;
        for node_opt in &tree {
            if let Some(rc) = node_opt {
                let node = rc.borrow();
                x ^= node.val;
                for child_opt in &node.children {
                    if let Some(child) = child_opt {
                        x ^= child.borrow().val;
                    }
                }
            }
        }
        for node_opt in tree {
            if let Some(rc) = node_opt {
                if rc.borrow().val == x {
                    return Some(rc);
                }
            }
        }
        None
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1506](https://leetcode.cn/problems/find-root-of-n-ary-tree/description/) · [LeetCode #1506](https://leetcode.com/problems/find-root-of-n-ary-tree/description/)。
