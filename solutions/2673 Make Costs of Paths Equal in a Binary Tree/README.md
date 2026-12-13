# [2673. 使二叉树所有路径值相等的最小代价 (Make Costs of Paths Equal in a Binary Tree)](https://leetcode.cn/problems/make-costs-of-paths-equal-in-a-binary-tree/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`树`、`数组`、`动态规划`、`二叉树`
>
> [力扣中文题面](https://leetcode.cn/problems/make-costs-of-paths-equal-in-a-binary-tree/description/) · [LeetCode 英文题面](https://leetcode.com/problems/make-costs-of-paths-equal-in-a-binary-tree/description/) | 源码：[JavaScript](./2673%20Make%20Costs%20of%20Paths%20Equal%20in%20a%20Binary%20Tree.js) · [Go](./2673%20Make%20Costs%20of%20Paths%20Equal%20in%20a%20Binary%20Tree.go) · [Rust](./2673%20Make%20Costs%20of%20Paths%20Equal%20in%20a%20Binary%20Tree.rs)

## 题目描述

<p>给你一个整数&nbsp;<code>n</code>&nbsp;表示一棵 <b>满二叉树</b>&nbsp;里面节点的数目，节点编号从 <code>1</code>&nbsp;到 <code>n</code>&nbsp;。根节点编号为 <code>1</code>&nbsp;，树中每个非叶子节点&nbsp;<code>i</code>&nbsp;都有两个孩子，分别是左孩子&nbsp;<code>2 * i</code>&nbsp;和右孩子&nbsp;<code>2 * i + 1</code>&nbsp;。</p>

<p>树中每个节点都有一个值，用下标从<b>&nbsp;0</b>&nbsp;开始、长度为 <code>n</code>&nbsp;的整数数组&nbsp;<code>cost</code>&nbsp;表示，其中&nbsp;<code>cost[i]</code>&nbsp;是第&nbsp;<code>i + 1</code>&nbsp;个节点的值。每次操作，你可以将树中&nbsp;<strong>任意</strong>&nbsp;节点的值&nbsp;<strong>增加</strong>&nbsp;<code>1</code>&nbsp;。你可以执行操作 <strong>任意</strong> 次。</p>

<p>你的目标是让根到每一个 <strong>叶子结点</strong>&nbsp;的路径值相等。请你返回 <strong>最少</strong>&nbsp;需要执行增加操作多少次。</p>

<p><b>注意：</b></p>

<ul>
	<li><strong>满二叉树</strong>&nbsp;指的是一棵树，它满足树中除了叶子节点外每个节点都恰好有 2 个子节点，且所有叶子节点距离根节点距离相同。</li>
	<li><strong>路径值</strong> 指的是路径上所有节点的值之和。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/binaryytreeedrawio-4.png" /></p>

<pre>
<b>输入：</b>n = 7, cost = [1,5,2,2,3,3,1]
<b>输出：</b>6
<b>解释：</b>我们执行以下的增加操作：
- 将节点 4 的值增加一次。
- 将节点 3 的值增加三次。
- 将节点 7 的值增加两次。
从根到叶子的每一条路径值都为 9 。
总共增加次数为 1 + 3 + 2 = 6 。
这是最小的答案。
</pre>

<p><strong>示例 2：</strong></p>

<p><img alt="" src="./images/binaryytreee2drawio.png" style="width: 205px; height: 151px;" /></p>

<pre>
<b>输入：</b>n = 3, cost = [5,3,3]
<b>输出：</b>0
<b>解释：</b>两条路径已经有相等的路径值，所以不需要执行任何增加操作。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>3 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>n + 1</code> 是&nbsp;<code>2</code>&nbsp;的幂</li>
	<li><code>cost.length == n</code></li>
	<li><code>1 &lt;= cost[i] &lt;= 10<sup>4</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心

> **思考**
>
> 只能增加节点值，使根到所有叶的路径和相等。自顶向下无法知道子树还差多少；路径和相等当且仅当每个内部节点的两棵子树叶路径和相等。
>
> 自底向上：左右孩子代价之差必须补在较小一侧，次数即绝对值；再把较大一侧累加到父节点，作为该子树统一叶路径和。完全二叉树可用下标遍历。

根据题目描述，我们需要计算最小的增加次数，使得根节点到每个叶子节点的路径值相等。

根节点到每个叶子节点的路径值相等，实际上等价于以任意节点为根节点的子树到该子树的每个叶子节点的路径值相等。

为什么呢？我们可以用反证法来证明。假设存在一个节点 $x$，以它为根节点的子树到某个叶子节点的路径值不相等，那么也就存在着根节点到叶子节点的路径值不相等的情况，这与“根节点到每个叶子节点的路径值相等”矛盾。因此假设不成立，以任意节点为根节点的子树到该子树的每个叶子节点的路径值相等。

我们可以从树的底部开始，逐层向上计算增加次数。对于每个非叶子节点，我们可以计算它的左右孩子节点的路径值，增加的次数为两者路径值的差值，然后将左右孩子节点的路径值更新为两者中的较大值。

最后返回总的增加的次数即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为节点数。

## Solution Explanation (English)

### Solution 1: Greedy Algorithm

> **Thinking**
>
> We may only increase values so every root-to-leaf path sums to the same number. Top-down cannot see how much a subtree still needs; equal path sums hold iff every internal node has equal leaf-path sums in both children.
>
> Bottom-up, the absolute difference of the two children must be added on the smaller side; the parent then absorbs the larger child as that subtree's common leaf sum. A perfect binary tree is indexed directly.

According to the problem description, we need to calculate the minimum number of increments to make the path values from the root node to each leaf node equal.

The path values from the root node to each leaf node being equal is actually equivalent to the path values from any node as the root of a subtree to each leaf node of that subtree being equal.

Why is that? We can prove it by contradiction. Suppose there is a node $x$, and the path values from it as the root of a subtree to some leaf nodes are not equal. Then there exists a situation where the path values from the root node to the leaf nodes are not equal, which contradicts the condition "the path values from the root node to each leaf node are equal". Therefore, the assumption is not valid, and the path values from any node as the root of a subtree to each leaf node of that subtree are equal.

We can start from the bottom of the tree and calculate the number of increments layer by layer. For each non-leaf node, we can calculate the path values of its left and right child nodes. The number of increments is the difference between the two path values, and then update the path values of the left and right child nodes to the larger one of the two.

Finally, return the total number of increments.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the number of nodes.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入节点数 n 与代价数组 cost"]) --> A["从最后一个非叶节点 i = n/2 向上遍历"]
    A --> B["取左右孩子路径代价 cost[2i] 与 cost[2i+1]"]
    B --> C["ans 累加两孩子代价差的绝对值"]
    C --> D["cost[i] 加上 max(左孩子, 右孩子)"]
    D --> E{"已处理到根节点 i == 1?"}
    E -->|"否"| A
    E -->|"是"| Z(["返回最小增加代价 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2673 Make Costs of Paths Equal in a Binary Tree.js](./2673%20Make%20Costs%20of%20Paths%20Equal%20in%20a%20Binary%20Tree.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/make-costs-of-paths-equal-in-a-binary-tree/description/
 */

/**
 * @param {number} n
 * @param {number[]} cost
 * @return {number}
 */
function minIncrements(n, cost) {
    let ans = 0;
    for(let i = n >> 1; i; --i){
        const [l, r] = [
            i << 1,
            i << 1 | 1
        ];
        ans += Math.abs(cost[l - 1] - cost[r - 1]);
        cost[i - 1] += Math.max(cost[l - 1], cost[r - 1]);
    }
    return ans;
}
```

### Go

> 源码：[2673 Make Costs of Paths Equal in a Binary Tree.go](./2673%20Make%20Costs%20of%20Paths%20Equal%20in%20a%20Binary%20Tree.go)

```go
// @desc see:https://leetcode.com/problems/make-costs-of-paths-equal-in-a-binary-tree/description/

func minIncrements(n int, cost []int) (ans int) {
	for i := n >> 1; i > 0; i-- {
		l, r := i<<1, i<<1|1
		ans += abs(cost[l-1] - cost[r-1])
		cost[i-1] += max(cost[l-1], cost[r-1])
	}
	return
}

func abs(x int) int {
	if x < 0 {
		return -x
	}
	return x
}
```

### Rust

> 源码：[2673 Make Costs of Paths Equal in a Binary Tree.rs](./2673%20Make%20Costs%20of%20Paths%20Equal%20in%20a%20Binary%20Tree.rs)

```rust
// @desc see:https://leetcode.com/problems/make-costs-of-paths-equal-in-a-binary-tree/description/

impl Solution {
    pub fn min_increments(n: i32, cost: Vec<i32>) -> i32 {
        _ = n;

        let mut cost = cost;

        (0..cost.len() / 2)
            .rev()
            .map(|i| {
                let left = cost[i * 2 + 1];
                let right = cost[i * 2 + 2];

                let (min, max) = if right.cast_unsigned() < left.cast_unsigned() {
                    (right, left)
                } else {
                    (left, right)
                };

                cost[i] += max;

                max - min
            })
            .sum()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2673](https://leetcode.cn/problems/make-costs-of-paths-equal-in-a-binary-tree/description/) · [LeetCode #2673](https://leetcode.com/problems/make-costs-of-paths-equal-in-a-binary-tree/description/)。
