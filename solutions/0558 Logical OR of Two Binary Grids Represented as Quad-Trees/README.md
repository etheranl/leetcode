# [558. 四叉树交集 (Logical OR of Two Binary Grids Represented as Quad-Trees)](https://leetcode.cn/problems/logical-or-of-two-binary-grids-represented-as-quad-trees/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`分治`
>
> [力扣中文题面](https://leetcode.cn/problems/logical-or-of-two-binary-grids-represented-as-quad-trees/description/) · [LeetCode 英文题面](https://leetcode.com/problems/logical-or-of-two-binary-grids-represented-as-quad-trees/description/) | 源码：[JavaScript](./558%20Logical%20OR%20of%20Two%20Binary%20Grids%20Represented%20as%20Quad-Trees.js) · [Go](./558%20Logical%20OR%20of%20Two%20Binary%20Grids%20Represented%20as%20Quad-Trees.go)

## 题目描述

<p>二进制矩阵中的所有元素不是 <strong>0</strong> 就是 <strong>1 </strong>。</p>

<p>给你两个四叉树，<code>quadTree1</code> 和 <code>quadTree2</code>。其中 <code>quadTree1</code> 表示一个 <code>n * n</code> 二进制矩阵，而 <code>quadTree2</code> 表示另一个 <code>n * n</code> 二进制矩阵。</p>

<p>请你返回一个表示 <code>n * n</code> 二进制矩阵的四叉树，它是 <code>quadTree1</code> 和 <code>quadTree2</code> 所表示的两个二进制矩阵进行 <strong>按位逻辑或运算</strong> 的结果。</p>

<p>注意，当 <code>isLeaf</code> 为 <strong>False </strong>时，你可以把 <strong>True</strong> 或者 <strong>False</strong> 赋值给节点，两种值都会被判题机制 <strong>接受</strong> 。</p>

<p>四叉树数据结构中，每个内部节点只有四个子节点。此外，每个节点都有两个属性：</p>

<ul>
	<li><code>val</code>：储存叶子结点所代表的区域的值。1 对应 <strong>True</strong>，0 对应 <strong>False</strong>；</li>
	<li><code>isLeaf</code>: 当这个节点是一个叶子结点时为 <strong>True</strong>，如果它有 4 个子节点则为 <strong>False</strong> 。</li>
</ul>

<pre>
class Node {
    public boolean val;
&nbsp; &nbsp; public boolean isLeaf;
&nbsp; &nbsp; public Node topLeft;
&nbsp; &nbsp; public Node topRight;
&nbsp; &nbsp; public Node bottomLeft;
&nbsp; &nbsp; public Node bottomRight;
}</pre>

<p>我们可以按以下步骤为二维区域构建四叉树：</p>

<ol>
	<li>如果当前网格的值相同（即，全为 <code>0</code> 或者全为 <code>1</code>），将 <code>isLeaf</code> 设为 True ，将 <code>val</code> 设为网格相应的值，并将四个子节点都设为 Null 然后停止。</li>
	<li>如果当前网格的值不同，将 <code>isLeaf</code> 设为 False， 将 <code>val</code> 设为任意值，然后如下图所示，将当前网格划分为四个子网格。</li>
	<li>使用适当的子网格递归每个子节点。</li>
</ol>

<p><img alt="" src="./images/new_top.png" style="height: 181px; width: 777px;" /></p>

<p>如果你想了解更多关于四叉树的内容，可以参考 <a href="https://baike.baidu.com/item/%E5%9B%9B%E5%8F%89%E6%A0%91/8557650">百科</a>。</p>

<p><strong>四叉树格式：</strong></p>

<p>输出为使用层序遍历后四叉树的序列化形式，其中 <code>null</code> 表示路径终止符，其下面不存在节点。</p>

<p>它与二叉树的序列化非常相似。唯一的区别是节点以列表形式表示 <code>[isLeaf, val]</code> 。</p>

<p>如果 <code>isLeaf</code> 或者 <code>val</code> 的值为 True ，则表示它在列表&nbsp;<code>[isLeaf, val]</code> 中的值为 <strong>1</strong> ；如果 <code>isLeaf</code> 或者 <code>val</code> 的值为 False ，则表示值为 <strong>0 </strong>。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/qt1.png" style="height: 196px; width: 550px;" /> <img alt="" src="./images/qt2.png" style="height: 278px; width: 550px;" /></p>

<pre>
<strong>输入：</strong>quadTree1 = [[0,1],[1,1],[1,1],[1,0],[1,0]]
, quadTree2 = [[0,1],[1,1],[0,1],[1,1],[1,0],null,null,null,null,[1,0],[1,0],[1,1],[1,1]]
<strong>输出：</strong>[[0,0],[1,1],[1,1],[1,1],[1,0]]
<strong>解释：</strong>quadTree1 和 quadTree2 如上所示。由四叉树所表示的二进制矩阵也已经给出。
如果我们对这两个矩阵进行按位逻辑或运算，则可以得到下面的二进制矩阵，由一个作为结果的四叉树表示。
注意，我们展示的二进制矩阵仅仅是为了更好地说明题意，你无需构造二进制矩阵来获得结果四叉树。
<img alt="" src="./images/qtr.png" style="height: 222px; width: 777px;" />
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>quadTree1 = [[1,0]]
, quadTree2 = [[1,0]]
<strong>输出：</strong>[[1,0]]
<strong>解释：</strong>两个数所表示的矩阵大小都为 1*1，值全为 0 
结果矩阵大小为 1*1，值全为 0 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>quadTree1</code> 和 <code>quadTree2</code> 都是符合题目要求的四叉树，每个都代表一个 <code>n * n</code> 的矩阵。</li>
	<li><code>n == 2<sup>x</sup></code>&nbsp;，其中 <code>0 &lt;= x &lt;= 9</code>.</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 四叉树表示的两幅网格做按位或。若逐格展开再压缩，会丢掉树的结构。叶子可以短路：一方是值为真的叶子则结果就是它；双方都是叶子则或后仍是叶子。
>
> 否则对四个象限递归。若四个孩子都是同值叶子，再合并成一个叶子，以保持四叉树的规范形态。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Bitwise OR of two quad-trees. Expanding to pixels and recompressing throws away structure. Leaves short-circuit: a true leaf dominates; two leaves OR to a leaf.
>
> Otherwise recurse on the four children. If all four children are leaves of the same value, merge them back into one leaf so the tree stays canonical.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入四叉树节点 q1 与 q2"]) --> A{"任一节点为值为 true 的叶子?"}
    A -->|"是"| Z(["短路直接返回该 true 叶子节点"])
    A -->|"否"| B{"任一节点为值为 false 的叶子?"}
    B -->|"是"| Y(["直接返回另一节点"])
    B -->|"否"| C["对四个象限分别递归求交集并构造子结果"]
    C --> D{"四个子节点均为同值叶子?"}
    D -->|"是"| E(["合并返回单个同值叶子节点"])
    D -->|"否"| F(["返回包含四个子节点的非叶节点"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[558 Logical OR of Two Binary Grids Represented as Quad-Trees.js](./558%20Logical%20OR%20of%20Two%20Binary%20Grids%20Represented%20as%20Quad-Trees.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/logical-or-of-two-binary-grids-represented-as-quad-trees/description/
 */

/**
 * // Definition for a QuadTree node.
 * function _Node(val,isLeaf,topLeft,topRight,bottomLeft,bottomRight) {
 *    this.val = val;
 *    this.isLeaf = isLeaf;
 *    this.topLeft = topLeft;
 *    this.topRight = topRight;
 *    this.bottomLeft = bottomLeft;
 *    this.bottomRight = bottomRight;
 * };
 */
/**
 * @param {_Node} quadTree1
 * @param {_Node} quadTree2
 * @return {_Node}
 */
var intersect = function (quadTree1, quadTree2) {
  if (quadTree1.isLeaf) return quadTree1.val ? quadTree1 : quadTree2;
  if (quadTree2.isLeaf) return quadTree2.val ? quadTree2 : quadTree1;
  const topLeft = intersect(quadTree1.topLeft, quadTree2.topLeft);
  const topRight = intersect(quadTree1.topRight, quadTree2.topRight);
  const bottomLeft = intersect(quadTree1.bottomLeft, quadTree2.bottomLeft);
  const bottomRight = intersect(quadTree1.bottomRight, quadTree2.bottomRight);
  const kids = [topLeft, topRight, bottomLeft, bottomRight];
  if (kids.every((kid) => kid.isLeaf && kid.val === topLeft.val)) return new _Node(topLeft.val, true, null, null, null, null);
  return new _Node(false, false, topLeft, topRight, bottomLeft, bottomRight);
};
```

### Go

> 源码：[558 Logical OR of Two Binary Grids Represented as Quad-Trees.go](./558%20Logical%20OR%20of%20Two%20Binary%20Grids%20Represented%20as%20Quad-Trees.go)

```go
// @desc see:https://leetcode.com/problems/logical-or-of-two-binary-grids-represented-as-quad-trees/description/

/**
 * Definition for a QuadTree node.
 * type Node struct {
 *     Val bool
 *     IsLeaf bool
 *     TopLeft *Node
 *     TopRight *Node
 *     BottomLeft *Node
 *     BottomRight *Node
 * }
 */

func intersect(quadTree1 *Node, quadTree2 *Node) *Node {
	var dfs func(*Node, *Node) *Node
	dfs = func(t1, t2 *Node) *Node {
		if t1.IsLeaf && t2.IsLeaf {
			return &Node{Val: t1.Val || t2.Val, IsLeaf: true}
		}
		if t1.IsLeaf {
			if t1.Val {
				return t1
			}
			return t2
		}
		if t2.IsLeaf {
			if t2.Val {
				return t2
			}
			return t1
		}
		res := &Node{}
		res.TopLeft = dfs(t1.TopLeft, t2.TopLeft)
		res.TopRight = dfs(t1.TopRight, t2.TopRight)
		res.BottomLeft = dfs(t1.BottomLeft, t2.BottomLeft)
		res.BottomRight = dfs(t1.BottomRight, t2.BottomRight)
		isLeaf := res.TopLeft.IsLeaf && res.TopRight.IsLeaf && res.BottomLeft.IsLeaf && res.BottomRight.IsLeaf
		sameVal := res.TopLeft.Val == res.TopRight.Val && res.TopRight.Val == res.BottomLeft.Val && res.BottomLeft.Val == res.BottomRight.Val
		if isLeaf && sameVal {
			res = res.TopLeft
		}
		return res
	}

	return dfs(quadTree1, quadTree2)
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #558](https://leetcode.cn/problems/logical-or-of-two-binary-grids-represented-as-quad-trees/description/) · [LeetCode #558](https://leetcode.com/problems/logical-or-of-two-binary-grids-represented-as-quad-trees/description/)。
