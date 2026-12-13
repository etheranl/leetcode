# [331. 验证二叉树的前序序列化 (Verify Preorder Serialization of a Binary Tree)](https://leetcode.cn/problems/verify-preorder-serialization-of-a-binary-tree/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`栈`、`树`、`字符串`、`二叉树`
>
> [力扣中文题面](https://leetcode.cn/problems/verify-preorder-serialization-of-a-binary-tree/description/) · [LeetCode 英文题面](https://leetcode.com/problems/verify-preorder-serialization-of-a-binary-tree/description/) | 源码：[JavaScript](./331%20Verify%20Preorder%20Serialization%20of%20a%20Binary%20Tree.js) · [Go](./331%20Verify%20Preorder%20Serialization%20of%20a%20Binary%20Tree.go) · [Rust](./331%20Verify%20Preorder%20Serialization%20of%20a%20Binary%20Tree.rs)

## 题目描述

<p>序列化二叉树的一种方法是使用 <strong>前序遍历 </strong>。当我们遇到一个非空节点时，我们可以记录下这个节点的值。如果它是一个空节点，我们可以使用一个标记值记录，例如 <code>#</code>。</p>

<p><img src="./images/pre-tree.jpg" /></p>

<p>例如，上面的二叉树可以被序列化为字符串 <code>"9,3,4,#,#,1,#,#,2,#,6,#,#"</code>，其中 <code>#</code> 代表一个空节点。</p>

<p>给定一串以逗号分隔的序列，验证它是否是正确的二叉树的前序序列化。编写一个在不重构树的条件下的可行算法。</p>

<p><strong>保证</strong> 每个以逗号分隔的字符或为一个整数或为一个表示 <code>null</code> 指针的 <code>'#'</code> 。</p>

<p>你可以认为输入格式总是有效的</p>

<ul>
	<li>例如它永远不会包含两个连续的逗号，比如&nbsp;<code>"1,,3"</code> 。</li>
</ul>

<p><strong>注意：</strong>不允许重建树。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入: </strong>preorder = <code>"9,3,4,#,#,1,#,#,2,#,6,#,#"</code>
<strong>输出: </strong><code>true</code></pre>

<p><strong>示例&nbsp;2:</strong></p>

<pre>
<strong>输入: </strong>preorder = <code>"1,#"</code>
<strong>输出: </strong><code>false</code>
</pre>

<p><strong>示例 3:</strong></p>

<pre>
<strong>输入: </strong>preorder = <code>"9,#,#,1"</code>
<strong>输出: </strong><code>false</code>
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= preorder.length &lt;= 10<sup>4</sup></code></li>
	<li><code>preorder</code>&nbsp;由以逗号&nbsp;<code>“，”</code> 分隔的 <code>[0,100]</code> 范围内的整数和 <code>“#”</code> 组成</li>
</ul>

## 解题思路（中文）

### 方法一：栈

> **思考**
>
> 判断逗号分隔的先序序列是否对应一棵二叉树。结点有两个孩子，空孩子为 `#`。计数槽位可做，也可用栈归约。
>
> 遇到 `值 # #` 说明一棵叶子子树已完成，将其收成一个 `#`。反复归约后若只剩一个 `#`，则整棵树合法。非空结点后必须能配上两棵子树，否则栈无法收干净。

我们将字符串 `preorder` 按逗号分割成数组，然后遍历数组，如果遇到了连续两个 `'#'`，并且第三个元素不是 `'#'`，那么就将这三个元素替换成一个 `'#'`，这个过程一直持续到数组遍历结束。

最后，判断数组长度是否为 $1$，且数组唯一的元素是否为 `'#'` 即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为字符串 $\textit{preorder}$ 的长度。

## Solution Explanation (English)

### Solution 1: Stack

> **Thinking**
>
> Check whether a comma-separated preorder is a valid binary tree. Every node has two children; nulls are `#`. Slot counting works; a stack reduction is direct.
>
> The pattern `value # #` is a finished leaf subtree and collapses to one `#`. After all reductions a single `#` remains iff the serialization is valid. A non-null that cannot gather two children leaves leftover tokens.

We split the string `preorder` into an array by commas, then traverse the array. If we encounter two consecutive `'#'` and the third element is not `'#'`, we replace these three elements with a single `'#'`. This process continues until the array traversal is complete.

Finally, we check whether the length of the array is $1$ and whether the only element in the array is `'#'`.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the string $\textit{preorder}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入先序字符串 preorder"]) --> A["初始化可用槽位 slots = 1, 按逗号切分节点"]
    A --> B["遍历每个节点标记 node"]
    B --> C{"slots 等于 0?"}
    C -->|"是"| Z(["提前耗尽槽位, 返回 false"])
    C -->|"否"| D{"node 等于 #?"}
    D -->|"是"| E["空节点消耗 1 槽位: slots--"]
    D -->|"否"| F["非空节点耗 1 产 2: slots++"]
    E --> B
    F --> B
    B -->|"遍历结束"| G(["返回 slots === 0"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[331 Verify Preorder Serialization of a Binary Tree.js](./331%20Verify%20Preorder%20Serialization%20of%20a%20Binary%20Tree.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/verify-preorder-serialization-of-a-binary-tree/description/
 */

/**
 * @param {string} preorder
 * @return {boolean}
 */
var isValidSerialization = function (preorder) {
  let slots = 1;
  for (const node of preorder.split(',')) {
    if (slots === 0) return false;
    slots += node === '#' ? -1 : 1;
  }
  return slots === 0;
};
```

### Go

> 源码：[331 Verify Preorder Serialization of a Binary Tree.go](./331%20Verify%20Preorder%20Serialization%20of%20a%20Binary%20Tree.go)

```go
// @desc see:https://leetcode.com/problems/verify-preorder-serialization-of-a-binary-tree/description/

func isValidSerialization(preorder string) bool {
	stk := []string{}
	for _, s := range strings.Split(preorder, ",") {
		stk = append(stk, s)
		for len(stk) >= 3 && stk[len(stk)-1] == "#" && stk[len(stk)-2] == "#" && stk[len(stk)-3] != "#" {
			stk = stk[:len(stk)-3]
			stk = append(stk, "#")
		}
	}
	return len(stk) == 1 && stk[0] == "#"
}
```

### Rust

> 源码：[331 Verify Preorder Serialization of a Binary Tree.rs](./331%20Verify%20Preorder%20Serialization%20of%20a%20Binary%20Tree.rs)

```rust
// @desc see:https://leetcode.com/problems/verify-preorder-serialization-of-a-binary-tree/description/

impl Solution {
    pub fn is_valid_serialization(preorder: String) -> bool {
        let mut stack = 1;

        for node in preorder.split(',') {
            if stack == 0 {
                return false;
            } else if node == "#" {
                stack -= 1;
            } else {
                stack += 1;
            }
        }

        stack == 0
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #331](https://leetcode.cn/problems/verify-preorder-serialization-of-a-binary-tree/description/) · [LeetCode #331](https://leetcode.com/problems/verify-preorder-serialization-of-a-binary-tree/description/)。
