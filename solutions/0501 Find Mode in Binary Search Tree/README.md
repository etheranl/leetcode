# [501. 二叉搜索树中的众数 (Find Mode in Binary Search Tree)](https://leetcode.cn/problems/find-mode-in-binary-search-tree/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`二叉搜索树`、`二叉树`
>
> [力扣中文题面](https://leetcode.cn/problems/find-mode-in-binary-search-tree/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-mode-in-binary-search-tree/description/) | 源码：[JavaScript](./501%20Find%20Mode%20in%20Binary%20Search%20Tree.js) · [Go](./501%20Find%20Mode%20in%20Binary%20Search%20Tree.go) · [Rust](./501%20Find%20Mode%20in%20Binary%20Search%20Tree.rs)

## 题目描述

<p>给你一个含重复值的二叉搜索树（BST）的根节点 <code>root</code> ，找出并返回 BST 中的所有 <a href="https://baike.baidu.com/item/%E4%BC%97%E6%95%B0/44796" target="_blank">众数</a>（即，出现频率最高的元素）。</p>

<p>如果树中有不止一个众数，可以按 <strong>任意顺序</strong> 返回。</p>

<p>假定 BST 满足如下定义：</p>

<ul>
	<li>结点左子树中所含节点的值 <strong>小于等于</strong> 当前节点的值</li>
	<li>结点右子树中所含节点的值 <strong>大于等于</strong> 当前节点的值</li>
	<li>左子树和右子树都是二叉搜索树</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/mode-tree.jpg" style="width: 142px; height: 222px;" />
<pre>
<strong>输入：</strong>root = [1,null,2,2]
<strong>输出：</strong>[2]
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>root = [0]
<strong>输出：</strong>[0]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>树中节点的数目在范围 <code>[1, 10<sup>4</sup>]</code> 内</li>
	<li><code>-10<sup>5</sup> &lt;= Node.val &lt;= 10<sup>5</sup></code></li>
</ul>

<p>&nbsp;</p>

<p><strong>进阶：</strong>你可以不使用额外的空间吗？（假设由递归产生的隐式调用栈的开销不被计算在内）</p>

## 解题思路（中文）

### 方法一

> **思考**
>
> 众数即出现次数最多的值。若先遍历整棵树再哈希计数，时间和空间均为 $O(n)$，在 $n \le 10^4$ 时可以接受，但没有用到二叉搜索树的有序性。
>
> 中序遍历得到的是非降序列，相同值必然相邻。因此只需在中序过程中维护前驱、当前连续次数与历史最大次数：次数更大则重置答案，次数持平则追加。一遍中序即可在 $O(h)$ 额外空间内收集全部众数。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> The mode is the value with the highest frequency. Hashing every node is $O(n)$ time and space and fits $n \le 10^4$, but ignores that the tree is a BST.
>
> Inorder yields a non-decreasing sequence, so equal values are adjacent. Track the predecessor, the current run length, and the best frequency: replace the answer when the run grows, append when it ties. One inorder pass collects every mode with $O(h)$ extra space.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二叉搜索树 root"]) --> A["中序遍历 BST 依次访问节点值 val"]
    A --> B{"val 等于前驱 pre?"}
    B -->|"是"| C["当前连击数 count 加 1"]
    B -->|"否"| D["重置 count = 1 并更新 pre = val"]
    C --> E{"count 与 maxCount 比较"}
    D --> E
    E -->|"count 大于 maxCount"| F["更新 maxCount 并清空重设结果集"]
    E -->|"count 等于 maxCount"| G["将 val 追加到结果集"]
    F --> Z(["遍历结束返回众数列表"])
    G --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[501 Find Mode in Binary Search Tree.js](./501%20Find%20Mode%20in%20Binary%20Search%20Tree.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-mode-in-binary-search-tree/description/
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
 * @param {TreeNode} root
 * @return {number[]}
 */
var findMode = function (root) {
  const stack = [];
  let modes = [], best = 0, count = 0, prev = null, cur = root;
  while (cur || stack.length) {
    while (cur) {
      stack.push(cur);
      cur = cur.left;
    }
    cur = stack.pop();
    count = cur.val === prev ? count + 1 : 1;
    prev = cur.val;
    if (count > best) {
      best = count;
      modes = [cur.val];
    } else if (count === best) modes.push(cur.val);
    cur = cur.right;
  }
  return modes;
};
```

### Go

> 源码：[501 Find Mode in Binary Search Tree.go](./501%20Find%20Mode%20in%20Binary%20Search%20Tree.go)

```go
// @desc see:https://leetcode.com/problems/find-mode-in-binary-search-tree/description/

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */
func findMode(root *TreeNode) []int {
	mx, cnt := 0, 0
	var prev *TreeNode
	var ans []int
	var dfs func(root *TreeNode)
	dfs = func(root *TreeNode) {
		if root == nil {
			return
		}
		dfs(root.Left)
		if prev != nil && prev.Val == root.Val {
			cnt++
		} else {
			cnt = 1
		}
		if cnt > mx {
			ans = []int{root.Val}
			mx = cnt
		} else if cnt == mx {
			ans = append(ans, root.Val)
		}
		prev = root
		dfs(root.Right)
	}
	dfs(root)
	return ans
}
```

### Rust

> 源码：[501 Find Mode in Binary Search Tree.rs](./501%20Find%20Mode%20in%20Binary%20Search%20Tree.rs)

```rust
// @desc see:https://leetcode.com/problems/find-mode-in-binary-search-tree/description/

use std::cell::RefCell;
use std::cmp::Ordering;
use std::rc::Rc;

impl Solution {
    fn iterate_tree(root: Option<&RefCell<TreeNode>>, f: &mut impl FnMut(i32)) {
        if let Some(node) = root {
            let node_ref = node.borrow();

            Self::iterate_tree(node_ref.left.as_deref(), f);
            f(node_ref.val);
            Self::iterate_tree(node_ref.right.as_deref(), f);
        }
    }

    fn iterate_chunks(root: Option<&RefCell<TreeNode>>, f: &mut impl FnMut(i32, usize)) {
        let mut prev = None;
        let mut length = 0;

        Self::iterate_tree(root, &mut |val| {
            if let Some(prev_val) = prev {
                if val == prev_val {
                    length += 1;
                } else {
                    f(prev_val, length);

                    prev = Some(val);
                    length = 1;
                }
            } else {
                prev = Some(val);
                length = 1;
            }
        });

        f(prev.unwrap(), length);
    }

    pub fn find_mode(root: Option<Rc<RefCell<TreeNode>>>) -> Vec<i32> {
        let mut max_length = 0;
        let mut max_length_count = 0;

        Self::iterate_chunks(root.as_deref(), &mut |_, length| match length.cmp(&max_length) {
            Ordering::Less => {}
            Ordering::Equal => max_length_count += 1,
            Ordering::Greater => {
                max_length = length;
                max_length_count = 1;
            }
        });

        let mut result = Vec::with_capacity(max_length_count);

        Self::iterate_chunks(root.as_deref(), &mut |val, length| {
            if length == max_length {
                result.push(val);
            }
        });

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #501](https://leetcode.cn/problems/find-mode-in-binary-search-tree/description/) · [LeetCode #501](https://leetcode.com/problems/find-mode-in-binary-search-tree/description/)。
