# [255. 验证二叉搜索树的前序遍历序列 (Verify Preorder Sequence in Binary Search Tree) 🔒](https://leetcode.cn/problems/verify-preorder-sequence-in-binary-search-tree/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`栈`、`树`、`二叉搜索树`、`递归`、`数组`、`二叉树`、`单调栈`
>
> [力扣中文题面](https://leetcode.cn/problems/verify-preorder-sequence-in-binary-search-tree/description/) · [LeetCode 英文题面](https://leetcode.com/problems/verify-preorder-sequence-in-binary-search-tree/description/) | 源码：[JavaScript](./255%20Verify%20Preorder%20Sequence%20in%20Binary%20Search%20Tree.js) · [Go](./255%20Verify%20Preorder%20Sequence%20in%20Binary%20Search%20Tree.go) · [Rust](./255%20Verify%20Preorder%20Sequence%20in%20Binary%20Search%20Tree.rs)

## 题目描述

<p>给定一个&nbsp;<b>无重复元素</b>&nbsp;的整数数组&nbsp;<code>preorder</code>&nbsp;，&nbsp;<em>如果它是以二叉搜索树的<strong>先序遍历</strong>排列</em><em>&nbsp;</em>，返回 <code>true</code> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img src="./images/preorder-tree.jpg" /></p>

<pre>
<strong>输入: </strong>preorder = [5,2,1,3,6]
<strong>输出: </strong>true</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入: </strong>preorder = [5,2,6,1,3]
<strong>输出: </strong>false</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= preorder.length &lt;= 10<sup>4</sup></code></li>
	<li><code>1 &lt;= preorder[i] &lt;= 10<sup>4</sup></code></li>
	<li><code>preorder</code>&nbsp;中&nbsp;<strong>无重复元素</strong></li>
</ul>

<p>&nbsp;</p>

<p><strong>进阶：</strong>您能否使用恒定的空间复杂度来完成此题？</p>

## 解题思路（中文）

### 方法一

> **思考**
>
> 重建整棵 BST 再验证偏重。先序先访问根、再左、后右，栈中递减的是尚未转向右子树的结点。
>
> 当前值小于已弹出的下界则违反 BST；否则弹出所有小于它的栈顶作为新下界，再压入当前值。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Rebuilding the BST is heavier than needed. Preorder visits root, left, then right; a decreasing stack holds nodes that have not yet turned to their right subtree.
>
> A value below the last popped lower bound is invalid. Otherwise pop every smaller top as the new bound and push the current value.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入前序遍历序列 preorder"]) --> A["初始化递减单调栈 stack 与下界 minLimit = -∞"]
    A --> B["遍历序列中每个值 v"]
    B --> C{"栈非空且栈顶 小于 v ?"}
    C -->|"是"| D["弹出栈顶更新下界 minLimit = stack.pop()"]
    D --> C
    C -->|"否"| E{"v ≤ minLimit ?"}
    E -->|"是"| F(["违反 BST 左小右大, 返回 false"])
    E -->|"否"| G["将 v 压入栈中继续下一元素"]
    G --> B
    G --> Z(["全部合法, 返回 true"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[255 Verify Preorder Sequence in Binary Search Tree.js](./255%20Verify%20Preorder%20Sequence%20in%20Binary%20Search%20Tree.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/verify-preorder-sequence-in-binary-search-tree/description/
 */

/**
 * @param {number[]} preorder
 * @return {boolean}
 */
var verifyPreorder = function(preorder) {
  let minLimit = -Infinity;
  const stack = [];

  for (const value of preorder) {
    while (stack.length && stack[stack.length - 1] < value) {
      minLimit = stack.pop();
    }
    if (value <= minLimit) return false;
    stack.push(value);
  }

  return true;
};
```

### Go

> 源码：[255 Verify Preorder Sequence in Binary Search Tree.go](./255%20Verify%20Preorder%20Sequence%20in%20Binary%20Search%20Tree.go)

```go
// @desc see:https://leetcode.com/problems/verify-preorder-sequence-in-binary-search-tree/description/

func verifyPreorder(preorder []int) bool {
	var stk []int
	last := math.MinInt32
	for _, x := range preorder {
		if x < last {
			return false
		}
		for len(stk) > 0 && stk[len(stk)-1] < x {
			last = stk[len(stk)-1]
			stk = stk[0 : len(stk)-1]
		}
		stk = append(stk, x)
	}
	return true
}
```

### Rust

> 源码：[255 Verify Preorder Sequence in Binary Search Tree.rs](./255%20Verify%20Preorder%20Sequence%20in%20Binary%20Search%20Tree.rs)

```rust
// @desc see:https://leetcode.com/problems/verify-preorder-sequence-in-binary-search-tree/description/

impl Solution {
    pub fn verify_preorder(preorder: Vec<i32>) -> bool {
        let mut low = std::i32::MIN;
        let mut stack: Vec<i32> = vec![];
        for x in preorder {
            if x < low {
                return false;
            }
            while let Some(&top) = stack.last() {
                if top < x {
                    stack.pop();
                    low = top;
                } else {
                    break;
                }
            }
            stack.push(x);
        }
        true
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #255](https://leetcode.cn/problems/verify-preorder-sequence-in-binary-search-tree/description/) · [LeetCode #255](https://leetcode.com/problems/verify-preorder-sequence-in-binary-search-tree/description/)。
