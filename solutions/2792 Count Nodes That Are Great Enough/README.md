# [2792. 计算足够大的节点数 (Count Nodes That Are Great Enough) 🔒](https://leetcode.cn/problems/count-nodes-that-are-great-enough/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`分治`、`二叉树`
>
> [力扣中文题面](https://leetcode.cn/problems/count-nodes-that-are-great-enough/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-nodes-that-are-great-enough/description/) | 源码：[JavaScript](./2792%20Count%20Nodes%20That%20Are%20Great%20Enough.js) · [Go](./2792%20Count%20Nodes%20That%20Are%20Great%20Enough.go) · [Rust](./2792%20Count%20Nodes%20That%20Are%20Great%20Enough.rs)

## 题目描述

<p>给定一棵二叉树的根节点 <code>root</code> 和一个整数 <code>k</code> 。如果一个节点满足以下条件，则称其为 <strong>足够大</strong>&nbsp;：</p>

<ul>
	<li>它的子树中 <strong>至少</strong> 有 <code>k</code> 个节点。</li>
	<li>它的值 <strong>大于</strong> 其子树中 <strong>至少</strong> <code>k</code> 个节点的值。</li>
</ul>

<p>返回足够大的节点数。</p>

<p>如果 <code>u == v</code> 或者 <code>v</code> 是 <code>u</code> 的祖先，则节点 <code>u</code> 在节点 <code>v</code> 的 <strong>子树</strong> 中。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<b>输入：</b>root = [7,6,5,4,3,2,1], k = 2
<b>输出：</b>3
<b>解释：</b>节点编号从 1 到 7。 
节点 1 的子树中的值：{1,2,3,4,5,6,7}。由于节点的值等于 7，有 6 个节点的值小于它的值，因此它是“足够大”的。 
节点 2 的子树中的值：{3,4,6}。由于节点的值等于 6，有 2 个节点的值小于它的值，因此它是“足够大”的。 
节点 3 的子树中的值：{1,2,5}。由于节点的值等于 5，有 2 个节点的值小于它的值，因此它是“足够大”的。 
其他节点不满足条件。 
参考下面的图片可以帮助你得到更好的理解。</pre>

<p><img alt="" src="./images/1.png" style="padding: 10px; background: rgb(255, 255, 255); border-radius: 0.5rem; width: 300px; height: 167px;" /></p>

<p><strong class="example">示例 2：</strong></p>

<pre>
<b>输入：</b>root = [1,2,3], k = 1
<b>输出：</b>0
<strong>解释：</strong>节点编号从 1 到 3。 
节点 1 的子树中的值：{1,2,3}。由于节点的值等于 1，没有节点的值小于它的值，因此它不是“足够大”的。 
节点 2 的子树中的值：{2}。由于节点的值等于 2，没有节点的值小于它的值，因此它不是“足够大”的。 
节点 3 的子树中的值：{3}。由于节点的值等于 3，没有节点的值小于它的值，因此它不是“足够大”的。 
参考下面的图片可以帮助你得到更好的理解。
</pre>

<p><img alt="" src="./images/2.png" style="padding: 10px; background: rgb(255, 255, 255); border-radius: 0.5rem; width: 123px; height: 101px;" /></p>

<p><strong class="example">示例 3：</strong></p>

<pre>
<b>输入：</b>root = [3,2,2], k = 2
<b>输出：</b>1
<strong>解释：</strong>节点编号从 1 到 3。 
节点 1 的子树中的值：{2,2,3}。
由于节点的值等于 3，有 2 个节点的值小于它的值，因此它是“足够大”的。 
节点 2 的子树中的值：{2}。由于节点的值等于 2，没有节点的值小于它的值，因此它不是“足够大”的。 
节点 3 的子树中的值：{2}。由于节点的值等于 2，没有节点的值小于它的值，因此它不是“足够大”的。 
参考下面的图片可以帮助你得到更好的理解。
</pre>

<p><img alt="" src="./images/3.png" style="padding: 10px; background: rgb(255, 255, 255); border-radius: 0.5rem; width: 123px; height: 101px;" /></p>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>树中的节点数在范围&nbsp;<code>[1, 10<sup>4</sup>]</code> 内。<span style="display: none;">&nbsp;</span></li>
	<li><code>1 &lt;= Node.val &lt;= 10<sup>4</sup></code></li>
	<li><code>1 &lt;= k &lt;= 10</code></li>
</ul>

## 解题思路（中文）

### 方法一：DFS + 大根堆

> **思考**
>
> 结点足够大当且仅当子树中至少有 $k$ 个严格更小的值。对每个结点排序整棵子树在 $k$ 较小时浪费。
>
> 后序 DFS 合并左右子树中最小的至多 $k$ 个值，用大小为 $k$ 的堆维护。堆已满且堆顶（第 $k$ 小的相反数）仍小于当前值，则该结点计入答案。

我们可以使用 DFS 后序遍历整棵树，对于每个节点，我们维护一个大根堆，堆中存储该节点的所有子树中最小的 k 个节点的值，如果当前节点的值大于堆顶元素，那么该节点就是一个「足够大」的节点，我们将答案加一。

时间复杂度 $O(nk \log k)$，空间复杂度 $O(nk)$。其中 $n$ 是树中节点的个数。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> A node is great enough iff its subtree contains at least $k$ strictly smaller values. Sorting every subtree wastes work when $k$ is small.
>
> A post-order DFS merges at most $k$ smallest child values in a heap of size $k$. If the heap is full and its top (the negated $k$-th smallest) is still less than the node, the node is counted.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二叉树 root 与阈值 k"]) --> A["后序 DFS 遍历二叉树合并子树最小 k 个值"]
    A --> B["将左右子树大根堆合并，保留至多 k 个最小元素"]
    B --> C{"堆大小 == k 且堆顶元素小于当前节点值?"}
    C -->|"是"| D["足够大节点计数 ans += 1"]
    C -->|"否"| E["将当前节点值压入大根堆并维持大小 ≤ k"]
    D --> E
    E --> Z(["向上返回合并后的堆，最终返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2792 Count Nodes That Are Great Enough.js](./2792%20Count%20Nodes%20That%20Are%20Great%20Enough.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-nodes-that-are-great-enough/description/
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
 * @param {number} k
 * @return {number}
 */
var countGreatEnoughNodes = function(root, k) {
  let result = 0;

  dfs(root);

  return result;

  function dfs(node) {
    if (!node) return [];

    const leftValues = dfs(node.left);
    const rightValues = dfs(node.right);
    const combined = [...leftValues, ...rightValues].sort((a, b) => a - b).slice(0, k);

    if (combined.length >= k && combined[k - 1] < node.val) {
      result++;
    } else {
      combined.push(node.val);
    }

    return combined;
  }
};
```

### Go

> 源码：[2792 Count Nodes That Are Great Enough.go](./2792%20Count%20Nodes%20That%20Are%20Great%20Enough.go)

```go
// @desc see:https://leetcode.com/problems/count-nodes-that-are-great-enough/description/

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */
func countGreatEnoughNodes(root *TreeNode, k int) (ans int) {
	var dfs func(*TreeNode) hp
	dfs = func(root *TreeNode) hp {
		if root == nil {
			return hp{}
		}
		l, r := dfs(root.Left), dfs(root.Right)
		for _, x := range r.IntSlice {
			l.push(x)
			if l.Len() > k {
				l.pop()
			}
		}
		if l.Len() == k && root.Val > l.IntSlice[0] {
			ans++
		}
		l.push(root.Val)
		if l.Len() > k {
			l.pop()
		}
		return l
	}
	dfs(root)
	return
}

type hp struct{ sort.IntSlice }

func (h hp) Less(i, j int) bool { return h.IntSlice[i] > h.IntSlice[j] }
func (h *hp) Push(v any)        { h.IntSlice = append(h.IntSlice, v.(int)) }
func (h *hp) Pop() any {
	a := h.IntSlice
	v := a[len(a)-1]
	h.IntSlice = a[:len(a)-1]
	return v
}
func (h *hp) push(v int) { heap.Push(h, v) }
func (h *hp) pop() int   { return heap.Pop(h).(int) }
```

### Rust

> 源码：[2792 Count Nodes That Are Great Enough.rs](./2792%20Count%20Nodes%20That%20Are%20Great%20Enough.rs)

```rust
// @desc see:https://leetcode.com/problems/count-nodes-that-are-great-enough/description/

use std::cell::RefCell;
use std::collections::BinaryHeap;
use std::rc::Rc;

impl Solution {
    pub fn count_great_enough_nodes(root: Option<Rc<RefCell<TreeNode>>>, k: i32) -> i32 {
        fn dfs(
            node: &Option<Rc<RefCell<TreeNode>>>,
            k: usize,
            ans: &mut i32,
        ) -> BinaryHeap<i32> {
            let Some(rc) = node else {
                return BinaryHeap::new();
            };
            let borrowed = rc.borrow();
            let mut l = dfs(&borrowed.left, k, ans);
            let mut r = dfs(&borrowed.right, k, ans);
            if l.len() < r.len() {
                std::mem::swap(&mut l, &mut r);
            }
            for x in r {
                l.push(x);
                if l.len() > k {
                    l.pop();
                }
            }
            if l.len() == k && l.peek().is_some_and(|&top| borrowed.val > top) {
                *ans += 1;
            }
            l.push(borrowed.val);
            if l.len() > k {
                l.pop();
            }
            l
        }

        let mut ans = 0;
        dfs(&root, k as usize, &mut ans);
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- 题目来源：[力扣中文 #2792](https://leetcode.cn/problems/count-nodes-that-are-great-enough/description/) · [LeetCode #2792](https://leetcode.com/problems/count-nodes-that-are-great-enough/description/)。
