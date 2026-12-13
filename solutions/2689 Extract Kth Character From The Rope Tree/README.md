# [2689. 从 Rope 树中提取第 K 个字符 (Extract Kth Character From The Rope Tree) 🔒](https://leetcode.cn/problems/extract-kth-character-from-the-rope-tree/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`二叉树`
>
> [力扣中文题面](https://leetcode.cn/problems/extract-kth-character-from-the-rope-tree/description/) · [LeetCode 英文题面](https://leetcode.com/problems/extract-kth-character-from-the-rope-tree/description/) | 源码：[JavaScript](./2689%20Extract%20Kth%20Character%20From%20The%20Rope%20Tree.js) · [Go](./2689%20Extract%20Kth%20Character%20From%20The%20Rope%20Tree.go) · [Rust](./2689%20Extract%20Kth%20Character%20From%20The%20Rope%20Tree.rs)

## 题目描述

<p>给定一个二叉树的根节点 <code>root</code> 和整数 <code>k</code>。除了左右孩子之外，该树的每个节点还有另外两个属性：一个仅包含小写英文字母（可能为空）的 <strong>字符串</strong> <code>node.val</code> 和一个非负整数 <code>node.len</code>。这棵树中有两种类型的节点：</p>

<ul>
	<li><strong>叶子节点</strong>：这些节点没有子节点，<code>node.len = 0</code>，<code>node.val</code> 是一个 <strong>非空</strong> 字符串。</li>
	<li><strong>内部节点</strong>：这些节点至少有一个子节点（最多两个子节点），<code>node.len &gt; 0</code>，<code>node.val</code> 是一个 <strong>空</strong> 字符串。</li>
</ul>

<p>上述描述的树被称为 Rope 二叉树。现在我们用以下递归方式定义 <code>S[node]</code>：</p>

<ul>
	<li>如果 <code>node</code> 是一个叶子节点，则 <code>S[node] = node.val</code>，</li>
	<li>否则，如果 <code>node</code> 是一个内部节点，则 <code>S[node] = concat(S[node.left], S[node.right])</code>，且 <code>S[node].length = node.len</code>。</li>
</ul>

<p>返回字符串 <code>S[root]</code> 的第 <code>k</code> 个字符。</p>

<p><strong>注意</strong>：如果 <code>s</code> 和 <code>p</code> 是两个字符串，则 <code>concat(s, p)</code> 是将字符串 <code>p</code> 连接到 <code>s</code> 后面的字符串。例如，<code>concat("ab", "zz") = "abzz"</code>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<b>输入：</b>root = [10,4,"abcpoe","g","rta"], k = 6
<b>输出：</b>"b"
<b>解释：</b>在下面的图片中，我们在内部节点上放置一个表示 <code>node.len</code> 的整数，在叶子节点上放置一个表示 <code>node.val</code> 的字符串。 你可以看到，<code>S[root] = concat(concat("g", "rta"), "abcpoe") = "grtaabcpoe"</code>。因此，<code>S[root][5]</code>，表示它的第6个字符，等于 "b"。
</pre>

<p><img alt="" src="./images/example1.png" style="width: 300px; height: 213px; margin-left: 280px; margin-right: 280px;" /></p>

<p><strong class="example">示例 2：</strong></p>

<pre>
<b>输入：</b>root = [12,6,6,"abc","efg","hij","klm"], k = 3
<b>输出：</b>"c"
<b>解释：</b>在下面的图片中，我们在内部节点上放置一个表示 <code>node.len</code> 的整数，在叶子节点上放置一个表示 <code>node.val</code> 的字符串。 你可以看到，<code>S[root] = concat(concat("abc", "efg"), concat("hij", "klm")) = "abcefghijklm"</code>。因此，<code>S[root][2]</code>，表示它的第3个字符，等于 "c"。
</pre>

<p><img alt="" src="./images/example2.png" style="width: 400px; height: 232px; margin-left: 255px; margin-right: 255px;" /></p>

<p><strong class="example">示例 3：</strong></p>

<pre>
<b>输入：</b>root = ["ropetree"], k = 8
<b>输出：</b>"e"
<b>解释：</b>在下面的图片中，我们在内部节点上放置一个表示 <code>node.len</code> 的整数，在叶子节点上放置一个表示 <code>node.val</code> 的字符串。 你可以看到，<code>S[root] = "ropetree"</code>。因此，<code>S[root][7]</code>，表示它的第8个字符，等于 "e"。
</pre>

<p><img alt="" src="./images/example3.png" style="width: 80px; height: 78px; margin-left: 400px; margin-right: 400px;" /></p>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>这棵树的节点数量在区间&nbsp;<code>[1, 10<sup>3</sup>]</code></li>
	<li><code>node.val</code> 仅包含小写英文字母</li>
	<li><code>0 &lt;= node.val.length &lt;= 50</code></li>
	<li><code>0 &lt;= node.len &lt;= 10<sup>4</sup></code></li>
	<li>对于叶子节点， <code>node.len = 0</code> 且&nbsp;<code>node.val</code> 是非空的</li>
	<li>对于内部节点， <code>node.len &gt; 0 </code>&nbsp;且&nbsp;<code>node.val</code> 为空</li>
	<li><code>1 &lt;= k &lt;= S[root].length</code></li>
</ul>

## 解题思路（中文）

### 方法一：DFS

> **思考**
>
> 绳子树把字符串存在叶上，内部节点用长度描述拼接。要第 $k$ 个字符。树规模允许先还原整串再下标访问，尽管理论上可按长度走单条路径。
>
> DFS：叶返回 $\textit{val}$，内部返回左右串拼接，最后取 $[k-1]$。

我们可以使用深度优先搜索的方法，定义一个函数 $\textit{dfs}(\textit{root})$，表示从根节点开始搜索，返回以 $\textit{root}$ 为根节点的子树的字符串。那么答案就是 $\textit{dfs}(\textit{root})[k-1]$。

函数 $\textit{dfs}(\textit{root})$ 的执行逻辑如下：

- 如果 $\textit{root}$ 为空，返回空字符串；
- 如果 $\textit{root}$ 是叶子节点，返回 $\textit{root}.\textit{val}$；
- 否则，返回 $\textit{dfs}(\textit{root}.\textit{left}) + \textit{dfs}(\textit{root}.\textit{right})$。

时间复杂度 $O(n^2)$，空间复杂度 $O(n)$。其中 $n$ 是树中节点的个数。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> A rope stores pieces at the leaves and lengths at internal nodes. We need the $k$-th character. The tree is small enough to rebuild the full string, though a length-guided walk would also work.
>
> DFS returns `val` at a leaf and the concatenation of both children otherwise; the answer is index $k-1$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 Rope 树根节点 root 与 k"]) --> A["调用递归函数 dfs(node)"]
    A --> B{"node 为叶子节点?"}
    B -->|"是"| C["直接返回节点字符串 node.val"]
    B -->|"否"| D["递归拼接 dfs(left) + dfs(right)"]
    C --> E["汇总得到完整字符串 s"]
    D --> E
    E --> Z(["返回第 k 个字符 s[k - 1]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2689 Extract Kth Character From The Rope Tree.js](./2689%20Extract%20Kth%20Character%20From%20The%20Rope%20Tree.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/extract-kth-character-from-the-rope-tree/description/
 */

/**
 * Definition for a rope tree node.
 * class RopeTreeNode {
 *     constructor(len, val, left, right) {
 *         this.len = (len===undefined ? 0 : len);
 *         this.val = (val===undefined ? "" : val);
 *         this.left = (left===undefined ? null : left);
 *         this.right = (right===undefined ? null : right);
 *     }
 * }
 */
/**
 * @param {RopeTreeNode} root
 * @param {number} k
 * @return {character}
 */
var getKthCharacter = function(root, k) {
  if (!root.left && !root.right) {
    return root.val[k - 1];
  }

  const leftLength = getSubtreeLength(root.left);

  if (k <= leftLength) {
    return getKthCharacter(root.left, k);
  } else {
    return getKthCharacter(root.right, k - leftLength);
  }

  function getSubtreeLength(node) {
    if (!node) return 0;
    if (!node.left && !node.right) {
      return node.val.length;
    }
    return node.len;
  }
};
```

### Go

> 源码：[2689 Extract Kth Character From The Rope Tree.go](./2689%20Extract%20Kth%20Character%20From%20The%20Rope%20Tree.go)

```go
// @desc see:https://leetcode.com/problems/extract-kth-character-from-the-rope-tree/description/

/**
 * Definition for a rope tree node.
 * type RopeTreeNode struct {
 * 	   len   int
 * 	   val   string
 * 	   left  *RopeTreeNode
 * 	   right *RopeTreeNode
 * }
 */
func getKthCharacter(root *RopeTreeNode, k int) byte {
	var dfs func(root *RopeTreeNode) string
	dfs = func(root *RopeTreeNode) string {
		if root == nil {
			return ""
		}
		if root.len == 0 {
			return root.val
		}
		left, right := dfs(root.left), dfs(root.right)
		return left + right
	}
	return dfs(root)[k-1]
}
```

### Rust

> 源码：[2689 Extract Kth Character From The Rope Tree.rs](./2689%20Extract%20Kth%20Character%20From%20The%20Rope%20Tree.rs)

```rust
// @desc see:https://leetcode.com/problems/extract-kth-character-from-the-rope-tree/description/

use std::cell::RefCell;
use std::rc::Rc;

#[derive(Debug, PartialEq, Eq)]
pub struct RopeTreeNode {
    pub len: i32,
    pub val: String,
    pub left: Option<Rc<RefCell<RopeTreeNode>>>,
    pub right: Option<Rc<RefCell<RopeTreeNode>>>,
}

impl RopeTreeNode {
    #[inline]
    pub fn new(len: i32, val: String) -> Self {
        RopeTreeNode {
            len,
            val,
            left: None,
            right: None,
        }
    }
}

impl Solution {
    pub fn get_kth_character(root: Option<Rc<RefCell<RopeTreeNode>>>, k: i32) -> char {
        fn dfs(node: &Option<Rc<RefCell<RopeTreeNode>>>) -> String {
            let Some(rc) = node else {
                return String::new();
            };
            let n = rc.borrow();
            if n.len == 0 {
                return n.val.clone();
            }
            let mut s = dfs(&n.left);
            s.push_str(&dfs(&n.right));
            s
        }
        let s = dfs(&root);
        s.as_bytes()[(k - 1) as usize] as char
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- 题目来源：[力扣中文 #2689](https://leetcode.cn/problems/extract-kth-character-from-the-rope-tree/description/) · [LeetCode #2689](https://leetcode.com/problems/extract-kth-character-from-the-rope-tree/description/)。
