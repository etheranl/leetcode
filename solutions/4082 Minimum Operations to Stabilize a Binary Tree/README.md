# [4082. 稳定二叉树的最小操作次数 (Minimum Operations to Stabilize a Binary Tree) 🔒](https://leetcode.cn/problems/minimum-operations-to-stabilize-a-binary-tree/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`树`、`二叉树`、`深度优先搜索`、`动态规划`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-operations-to-stabilize-a-binary-tree/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-operations-to-stabilize-a-binary-tree/description/) | 源码：[JavaScript](./4082%20Minimum%20Operations%20to%20Stabilize%20a%20Binary%20Tree.js) · [Go](./4082%20Minimum%20Operations%20to%20Stabilize%20a%20Binary%20Tree.go) · [Rust](./4082%20Minimum%20Operations%20to%20Stabilize%20a%20Binary%20Tree.rs)

## 题目描述

<p>给你一棵&nbsp;<strong>二叉树&nbsp;</strong>的根节点 <code>root</code>。每个节点都包含一个整数值，表示其当前状态。</p>

<p>如果对于每个节点 <code>u</code>，都满足以下条件，则称这棵二叉树是&nbsp;<strong>稳定的</strong>：</p>

<ul>
	<li>如果 <code>u.left</code> 存在，那么 <code>|u.val - u.left.val| &lt;= 1</code>。</li>
	<li>如果 <code>u.right</code> 存在，那么 <code>|u.val - u.right.val| &lt;= 1</code>。</li>
</ul>

<p>在一次操作中，你可以选择任意一个节点，将其值&nbsp;<strong>增加&nbsp;</strong>或&nbsp;<strong>减少</strong> 1。</p>

<p>返回使整棵二叉树变为&nbsp;<strong>稳定的&nbsp;</strong>所需的&nbsp;<strong>最少&nbsp;</strong>操作次数。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">root = [5,8,3]</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<p><img src="./images/screenshot-2026-02-16-at-21240pm.png" style="width: 180px; height: 153px;" /></p>

<ul>
	<li>设 <code>u</code> 为值为 5 的根节点。通过 2 次操作，将左子节点的值从 8 减少到 6。此时 <code>|u.val - u.left.val| = |5 - 6| = 1</code>。</li>
	<li>通过 1 次操作，将右子节点的值从 3 增加到 4。此时 <code>|u.val - u.right.val| = |5 - 4| = 1</code>。</li>
	<li>因此，答案为 <code>2 + 1 = 3</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">root = [2,-1,-4]</span></p>

<p><strong>输出：</strong> <span class="example-io">5</span></p>

<p><strong>解释：</strong></p>

<p><img src="./images/screenshot-2026-02-16-at-21340pm.png" style="width: 170px; height: 148px;" /></p>

<ul>
	<li>设 <code>u</code> 为值为 2 的根节点。通过 4 次操作，将 <code>u</code> 的值从 2 减少到 −2。</li>
	<li>通过 1 次操作，将右子节点的值从 −4 减少到 −3。此时 <code>|u.val - u.right.val| = |−2 - (−3)| = 1</code>。</li>
	<li>因此，答案为 <code>4 + 1 = 5</code>。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">root = [0,-2,2,-3,null,1]</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<p><img src="./images/screenshot-2026-02-16-at-21826pm.png" style="width: 180px; height: 201px;" /></p>

<ul>
	<li>设 <code>u</code> 为值为 0 的根节点。通过 1 次操作，将左子节点的值从 −2 增加到 −1；再通过 1 次操作，将右子节点的值从 2 减少到 1。</li>
	<li>此时 <code>|u.val - u.left.val| = |0 - (−1)| = 1</code>，且 <code>|u.val - u.right.val| = |0 - 1| = 1</code>。</li>
	<li>设 <code>v</code> 为 <code>u</code> 的左子节点，其当前值为 −1。通过 1 次操作，将 <code>v</code> 的左子节点的值从 −3 增加到 −2，使得 <code>|v.val - v.left.val| = |−1 - (−2)| = 1</code>。</li>
	<li>右子树已经满足条件，因为 <code>|1 - 1| = 0</code>。</li>
	<li>因此，答案为 <code>1 + 1 + 1 = 3</code>。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>树中的节点数在范围 <code>[1, 5 * 10<sup>4</sup>]</code> 内。</li>
	<li><code>-10<sup>5</sup> &lt;= Node.val &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：树形 DP + Slope Trick（对顶堆）+ 启发式合并

> **思考**
>
> 设 $f_u(x)$ 表示将节点 $u$ 的最终值调整为 $x$ 时，使以 $u$ 为根的子树稳定的最少操作次数。转移方程为：
> $$f_u(x) = |x - \textit{val}(u)| + \sum_{v \in \text{children}(u)} g_v(x), \quad g_v(x) = \min_{|y - x| \le 1} f_v(y)$$
>
> $x$ 的取值范围很大，不能直接离散化枚举值域。但可以归纳证明：每个 $f_u(x)$ 都是以整数为拐点的分段线性凸函数，并且斜率在每个拐点处恰好增加 $1$。
>
> 这正是经典的 Slope Trick 模型：用大根堆 $\textit{left}$ 和小根堆 $\textit{right}$ 分别维护最小值平底区间 $[L, R]$ 左侧与右侧的拐点集合，并记录最小值 $\textit{cost}$。由 $f_v$ 变到 $g_v(x) = \min_{y \in [x-1, x+1]} f_v(y)$ 只是把左拐点整体减 $1$、右拐点整体加 $1$，用懒偏移量即可 $O(1)$ 完成；合并父子函数时配合启发式合并，就能在 $O(n \log^2 n)$ 内求解。

任意分段线性凸函数均可表示为：

$$f(x) = \textit{cost} + \sum_{l \in \textit{left}} \max(0, l - x) + \sum_{r \in \textit{right}} \max(0, x - r)$$

其中 $\textit{left}$ 为大根堆（实际拐点值为堆内值加 $\textit{leftOffset}$），堆顶即平底左端 $L$；$\textit{right}$ 为小根堆（实际拐点值为堆内值加 $\textit{rightOffset}$），堆顶即平底右端 $R$；$\textit{cost}$ 为函数的全局最小值。

我们对树执行非递归后序遍历（用显式栈 $\textit{stk}$ 与状态栈 $\textit{dp}$ 避免退化树爆栈），对每个节点 $u$：

1. **初始化自身代价 $|x - a|$**（$a = u.\textit{val}$）：在 $\textit{left}$ 和 $\textit{right}$ 中各压入一个 $a$，偏移量与 $\textit{cost}$ 均为 $0$。
2. **子节点状态转移 $g_v(x)$**：从 $\textit{dp}$ 栈弹出每个子节点状态 $\textit{child}$，将 $\textit{child}.\textit{leftOffset}$ 减 $1$、$\textit{child}.\textit{rightOffset}$ 加 $1$，实现平底区间 $[L, R] \to [L - 1, R + 1]$ 的 $O(1)$ 扩张，且 $\textit{cost}$ 不变。
3. **启发式合并两个凸函数 `merge(u, v)`**：若 $u.\textit{left}.\text{size} < v.\textit{left}.\text{size}$ 则交换 $u$ 与 $v$，将 $v.\textit{cost}$ 累加到 $u.\textit{cost}$，然后把 $v$ 的所有左拐点与右拐点逐一插入 $u$：
   - `addLeft(state, x)` 相当于加上 $\max(0, x - t)$：若 $x > y = R$，利用恒等式 $\max(0, t - y) + \max(0, x - t) = (x - y) + \max(0, y - t) + \max(0, t - x)$，弹出 $y$、将 $\textit{cost}$ 加上 $x - y$、把 $x$ 压入 $\textit{right}$、把 $y$ 压入 $\textit{left}$；否则直接把 $x$ 压入 $\textit{left}$。
   - `addRight(state, x)` 完全对称：若 $x < y = L$，弹出 $y$、将 $\textit{cost}$ 加上 $y - x$、把 $x$ 压入 $\textit{left}$、把 $y$ 压入 $\textit{right}$；否则直接把 $x$ 压入 $\textit{right}$。

遍历完成后，根节点对应状态的 $\textit{dp}[0].\textit{cost}$ 即为最小操作次数。

时间复杂度 $O(n \log^2 n)$，空间复杂度 $O(n)$。其中 $n$ 是二叉树的节点数；在启发式合并下，每个拐点至多被迁移 $O(\log n)$ 次，每次堆操作耗时 $O(\log n)$。

## Solution Explanation (English)

### Solution 1: Tree DP + Slope Trick (Dual Heaps) + Small-to-Large Merging

> **Thinking**
>
> Let $f_u(x)$ denote the minimum number of operations to stabilize the subtree rooted at node $u$ when node $u$'s final value is set to $x$. The recurrence is:
> $$f_u(x) = |x - \textit{val}(u)| + \sum_{v \in \text{children}(u)} g_v(x), \quad g_v(x) = \min_{|y - x| \le 1} f_v(y)$$
>
> The value range of $x$ is large, so we cannot discretize and enumerate values directly. However, by induction, each $f_u(x)$ is a piecewise-linear convex function with integer breakpoints where the slope increases by exactly $1$ at each breakpoint.
>
> This is a classic Slope Trick model: maintain a max-heap $\textit{left}$ and a min-heap $\textit{right}$ for the breakpoints to the left and right of the minimum plateau $[L, R]$, along with the minimum value $\textit{cost}$. Transforming $f_v$ into $g_v(x) = \min_{y \in [x-1, x+1]} f_v(y)$ merely shifts all left breakpoints by $-1$ and all right breakpoints by $+1$, which takes $O(1)$ using lazy offsets. Combining parent and child functions with small-to-large merging solves the problem in $O(n \log^2 n)$.

Any such piecewise-linear convex function can be represented as:

$$f(x) = \textit{cost} + \sum_{l \in \textit{left}} \max(0, l - x) + \sum_{r \in \textit{right}} \max(0, x - r)$$

where $\textit{left}$ is a max-heap (actual breakpoint equals stored value plus $\textit{leftOffset}$) whose top is the left endpoint $L$ of the plateau; $\textit{right}$ is a min-heap (actual breakpoint equals stored value plus $\textit{rightOffset}$) whose top is the right endpoint $R$ of the plateau; and $\textit{cost}$ is the global minimum of the function.

We perform an iterative postorder traversal of the tree (using explicit stacks $\textit{stk}$ and $\textit{dp}$ to avoid stack overflow on skewed trees). For each node $u$:

1. **Initialize its own cost $|x - a|$** ($a = u.\textit{val}$): push $a$ into both $\textit{left}$ and $\textit{right}$, with both offsets and $\textit{cost}$ initialized to $0$.
2. **Child state transition $g_v(x)$**: pop each child state $\textit{child}$ from the $\textit{dp}$ stack, decrement $\textit{child}.\textit{leftOffset}$ by $1$, and increment $\textit{child}.\textit{rightOffset}$ by $1$, expanding the plateau $[L, R] \to [L - 1, R + 1]$ in $O(1)$ time while keeping $\textit{cost}$ unchanged.
3. **Small-to-large merging `merge(u, v)`**: if $u.\textit{left}.\text{size} < v.\textit{left}.\text{size}$, swap $u$ and $v$. Add $v.\textit{cost}$ to $u.\textit{cost}$, then insert every left and right breakpoint of $v$ into $u$ one by one:
   - `addLeft(state, x)` corresponds to adding $\max(0, x - t)$: if $x > y = R$, using the identity $\max(0, t - y) + \max(0, x - t) = (x - y) + \max(0, y - t) + \max(0, t - x)$, pop $y$, add $x - y$ to $\textit{cost}$, push $x$ into $\textit{right}$, and push $y$ into $\textit{left}$; otherwise push $x$ directly into $\textit{left}$.
   - `addRight(state, x)` is completely symmetric: if $x < y = L$, pop $y$, add $y - x$ to $\textit{cost}$, push $x$ into $\textit{left}$, and push $y$ into $\textit{right}$; otherwise push $x$ directly into $\textit{right}$.

After the traversal completes, $\textit{dp}[0].\textit{cost}$ of the root's state is the minimum number of operations.

The time complexity is $O(n \log^2 n)$, and the space complexity is $O(n)$, where $n$ is the number of nodes in the binary tree; under small-to-large merging, each breakpoint is moved at most $O(\log n)$ times, and each heap operation takes $O(\log n)$ time.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二叉树节点值与树结构"]) --> A["自底向上做树形 DFS 计算子树代价凸函数 f_u(x)"]
    A --> B["对每个子节点维护对顶堆表示的 Slope Trick 拐点"]
    B --> C["通过松弛斜率段将子函数转移为 g_v(x)"]
    C --> D["启发式合并所有子节点对顶堆到当前节点 u"]
    D --> E["向合并后对顶堆插入两次 val(u) 叠加绝对值代价"]
    E --> Z(["在根节点处计算 f_root(x) 最小值返回"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[4082 Minimum Operations to Stabilize a Binary Tree.js](./4082%20Minimum%20Operations%20to%20Stabilize%20a%20Binary%20Tree.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-operations-to-stabilize-a-binary-tree/description/
 */

class Heap {
  constructor(compare) {
    this.items = [];
    this.compare = compare;
  }

  get size() {
    return this.items.length;
  }

  peek() {
    return this.items[0];
  }

  push(value) {
    const items = this.items;
    let i = items.push(value) - 1;
    while (i > 0) {
      const parent = (i - 1) >> 1;
      if (this.compare(items[i], items[parent]) >= 0) break;
      [items[i], items[parent]] = [items[parent], items[i]];
      i = parent;
    }
  }

  pop() {
    const items = this.items, top = items[0], last = items.pop();
    if (items.length) {
      items[0] = last;
      let i = 0;
      while (true) {
        const l = 2 * i + 1, r = l + 1;
        let best = i;
        if (l < items.length && this.compare(items[l], items[best]) < 0) best = l;
        if (r < items.length && this.compare(items[r], items[best]) < 0) best = r;
        if (best === i) break;
        [items[i], items[best]] = [items[best], items[i]];
        i = best;
      }
    }
    return top;
  }
}
var stabilizeBinaryTree = function(root) {
  if (!root) return 0;

  function addLeft(state, x) {
    if (state.right.peek() + state.rightOffset < x) {
      const y = state.right.pop() + state.rightOffset;
      state.cost += x - y;
      state.right.push(x - state.rightOffset);
      x = y;
    }
    state.left.push(x - state.leftOffset);
  }

  function addRight(state, x) {
    if (state.left.peek() + state.leftOffset > x) {
      const y = state.left.pop() + state.leftOffset;
      state.cost += y - x;
      state.left.push(x - state.leftOffset);
      x = y;
    }
    state.right.push(x - state.rightOffset);
  }

  function merge(u, v) {
    if (u.left.size < v.left.size) {
      const tmp = u;
      u = v;
      v = tmp;
    }
    u.cost += v.cost;
    const vLeft = v.left.items;
    const vRight = v.right.items;
    for (let i = 0; i < vLeft.length; i++) {
      addLeft(u, vLeft[i] + v.leftOffset);
    }
    for (let i = 0; i < vRight.length; i++) {
      addRight(u, vRight[i] + v.rightOffset);
    }
    return u;
  }

  const stk = [[root, false]];
  const dp = [];
  while (stk.length > 0) {
    const [node, visited] = stk.pop();
    if (!visited) {
      stk.push([node, true]);
      if (node.right) stk.push([node.right, false]);
      if (node.left) stk.push([node.left, false]);
      continue;
    }
    const left = new Heap((a, b) => b - a);
    const right = new Heap((a, b) => a - b);
    left.push(node.val);
    right.push(node.val);
    let state = { left, right, leftOffset: 0, rightOffset: 0, cost: 0 };
    const childCount = (node.left ? 1 : 0) + (node.right ? 1 : 0);
    for (let i = 0; i < childCount; i++) {
      const child = dp.pop();
      child.leftOffset--;
      child.rightOffset++;
      state = merge(state, child);
    }
    dp.push(state);
  }
  return dp[0].cost;
};
```

### Go

> 源码：[4082 Minimum Operations to Stabilize a Binary Tree.go](./4082%20Minimum%20Operations%20to%20Stabilize%20a%20Binary%20Tree.go)

```go
// @desc see:https://leetcode.com/problems/minimum-operations-to-stabilize-a-binary-tree/description/

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */

type heap64 struct {
	items []int64
	isMax bool
}

func (h *heap64) better(a, b int64) bool {
	if h.isMax {
		return a > b
	}
	return a < b
}

func (h *heap64) peek() int64 {
	return h.items[0]
}

func (h *heap64) push(val int64) {
	h.items = append(h.items, val)
	i := len(h.items) - 1
	for i > 0 {
		p := (i - 1) >> 1
		if !h.better(h.items[i], h.items[p]) {
			break
		}
		h.items[i], h.items[p] = h.items[p], h.items[i]
		i = p
	}
}

func (h *heap64) pop() int64 {
	items := h.items
	top := items[0]
	last := items[len(items)-1]
	items = items[:len(items)-1]
	if len(items) > 0 {
		items[0] = last
		i := 0
		for {
			l := 2*i + 1
			r := l + 1
			best := i
			if l < len(items) && h.better(items[l], items[best]) {
				best = l
			}
			if r < len(items) && h.better(items[r], items[best]) {
				best = r
			}
			if best == i {
				break
			}
			items[i], items[best] = items[best], items[i]
			i = best
		}
	}
	h.items = items
	return top
}

type treeState struct {
	left        heap64
	right       heap64
	leftOffset  int64
	rightOffset int64
	cost        int64
}

func stabilizeBinaryTree(root *TreeNode) int64 {
	if root == nil {
		return 0
	}

	addLeft := func(s *treeState, x int64) {
		if s.right.peek()+s.rightOffset < x {
			y := s.right.pop() + s.rightOffset
			s.cost += x - y
			s.right.push(x - s.rightOffset)
			x = y
		}
		s.left.push(x - s.leftOffset)
	}

	addRight := func(s *treeState, x int64) {
		if s.left.peek()+s.leftOffset > x {
			y := s.left.pop() + s.leftOffset
			s.cost += y - x
			s.left.push(x - s.leftOffset)
			x = y
		}
		s.right.push(x - s.rightOffset)
	}

	merge := func(u, v *treeState) *treeState {
		if len(u.left.items) < len(v.left.items) {
			u, v = v, u
		}
		u.cost += v.cost
		for _, val := range v.left.items {
			addLeft(u, val+v.leftOffset)
		}
		for _, val := range v.right.items {
			addRight(u, val+v.rightOffset)
		}
		return u
	}

	type stackItem struct {
		node    *TreeNode
		visited bool
	}
	stk := []stackItem{{node: root, visited: false}}
	var dp []*treeState
	for len(stk) > 0 {
		item := stk[len(stk)-1]
		stk = stk[:len(stk)-1]
		node := item.node
		if !item.visited {
			stk = append(stk, stackItem{node: node, visited: true})
			if node.Right != nil {
				stk = append(stk, stackItem{node: node.Right, visited: false})
			}
			if node.Left != nil {
				stk = append(stk, stackItem{node: node.Left, visited: false})
			}
			continue
		}
		v := int64(node.Val)
		state := &treeState{
			left:  heap64{items: []int64{v}, isMax: true},
			right: heap64{items: []int64{v}, isMax: false},
		}
		childCount := 0
		if node.Left != nil {
			childCount++
		}
		if node.Right != nil {
			childCount++
		}
		for i := 0; i < childCount; i++ {
			child := dp[len(dp)-1]
			dp = dp[:len(dp)-1]
			child.leftOffset--
			child.rightOffset++
			state = merge(state, child)
		}
		dp = append(dp, state)
	}
	return dp[0].cost
}
```

### Rust

> 源码：[4082 Minimum Operations to Stabilize a Binary Tree.rs](./4082%20Minimum%20Operations%20to%20Stabilize%20a%20Binary%20Tree.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-operations-to-stabilize-a-binary-tree/description/

use std::cell::RefCell;
use std::cmp::Reverse;
use std::collections::BinaryHeap;
use std::rc::Rc;

impl Solution {
    pub fn stabilize_binary_tree(root: Option<Rc<RefCell<TreeNode>>>) -> i64 {
        struct State {
            left: BinaryHeap<i64>,
            right: BinaryHeap<Reverse<i64>>,
            left_offset: i64,
            right_offset: i64,
            cost: i64,
        }

        fn add_left(state: &mut State, mut x: i64) {
            if let Some(&Reverse(top)) = state.right.peek() {
                let y = top + state.right_offset;
                if y < x {
                    state.right.pop();
                    state.cost += x - y;
                    state.right.push(Reverse(x - state.right_offset));
                    x = y;
                }
            }
            state.left.push(x - state.left_offset);
        }

        fn add_right(state: &mut State, mut x: i64) {
            if let Some(&top) = state.left.peek() {
                let y = top + state.left_offset;
                if y > x {
                    state.left.pop();
                    state.cost += y - x;
                    state.left.push(x - state.left_offset);
                    x = y;
                }
            }
            state.right.push(Reverse(x - state.right_offset));
        }

        fn merge(mut u: State, mut v: State) -> State {
            if u.left.len() < v.left.len() {
                std::mem::swap(&mut u, &mut v);
            }
            u.cost += v.cost;
            for x in v.left.into_vec() {
                add_left(&mut u, x + v.left_offset);
            }
            for Reverse(x) in v.right.into_vec() {
                add_right(&mut u, x + v.right_offset);
            }
            u
        }

        let Some(root) = root else {
            return 0;
        };

        let mut stk = vec![(root, false)];
        let mut dp: Vec<State> = Vec::new();

        while let Some((node, visited)) = stk.pop() {
            if !visited {
                let (left_child, right_child) = {
                    let b = node.borrow();
                    (b.left.clone(), b.right.clone())
                };
                stk.push((node, true));
                if let Some(r) = right_child {
                    stk.push((r, false));
                }
                if let Some(l) = left_child {
                    stk.push((l, false));
                }
                continue;
            }

            let (val, child_count) = {
                let b = node.borrow();
                (
                    b.val as i64,
                    usize::from(b.left.is_some()) + usize::from(b.right.is_some()),
                )
            };

            let mut state = State {
                left: BinaryHeap::from([val]),
                right: BinaryHeap::from([Reverse(val)]),
                left_offset: 0,
                right_offset: 0,
                cost: 0,
            };

            for _ in 0..child_count {
                let mut child = dp.pop().unwrap();
                child.left_offset -= 1;
                child.right_offset += 1;
                state = merge(state, child);
            }
            dp.push(state);
        }

        dp[0].cost
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- 题目来源：[力扣中文 #4082](https://leetcode.cn/problems/minimum-operations-to-stabilize-a-binary-tree/description/) · [LeetCode #4082](https://leetcode.com/problems/minimum-operations-to-stabilize-a-binary-tree/description/)。
