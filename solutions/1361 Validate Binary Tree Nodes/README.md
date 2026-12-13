# [1361. 验证二叉树 (Validate Binary Tree Nodes)](https://leetcode.cn/problems/validate-binary-tree-nodes/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`广度优先搜索`、`并查集`、`图`、`二叉树`
>
> [力扣中文题面](https://leetcode.cn/problems/validate-binary-tree-nodes/description/) · [LeetCode 英文题面](https://leetcode.com/problems/validate-binary-tree-nodes/description/) | 源码：[JavaScript](./1361%20Validate%20Binary%20Tree%20Nodes.js) · [Go](./1361%20Validate%20Binary%20Tree%20Nodes.go) · [Rust](./1361%20Validate%20Binary%20Tree%20Nodes.rs)

## 题目描述

<p>二叉树上有 <code>n</code>&nbsp;个节点，按从&nbsp;<code>0</code>&nbsp;到 <code>n - 1</code>&nbsp;编号，其中节点&nbsp;<code>i</code>&nbsp;的两个子节点分别是&nbsp;<code>leftChild[i]</code>&nbsp;和&nbsp;<code>rightChild[i]</code>。</p>

<p>只有 <strong>所有</strong> 节点能够形成且 <strong>只</strong> 形成 <strong>一颗</strong>&nbsp;有效的二叉树时，返回&nbsp;<code>true</code>；否则返回 <code>false</code>。</p>

<p>如果节点&nbsp;<code>i</code>&nbsp;没有左子节点，那么&nbsp;<code>leftChild[i]</code>&nbsp;就等于&nbsp;<code>-1</code>。右子节点也符合该规则。</p>

<p>注意：节点没有值，本问题中仅仅使用节点编号。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><strong><img alt="" src="./images/1503_ex1.png" style="height: 287px; width: 195px;" /></strong></p>

<pre>
<strong>输入：</strong>n = 4, leftChild = [1,-1,3,-1], rightChild = [2,-1,-1,-1]
<strong>输出：</strong>true
</pre>

<p><strong>示例 2：</strong></p>

<p><strong><img alt="" src="./images/1503_ex2.png" style="height: 272px; width: 183px;" /></strong></p>

<pre>
<strong>输入：</strong>n = 4, leftChild = [1,-1,3,-1], rightChild = [2,3,-1,-1]
<strong>输出：</strong>false
</pre>

<p><strong>示例 3：</strong></p>

<p><strong><img alt="" src="./images/1503_ex3.png" style="height: 174px; width: 82px;" /></strong></p>

<pre>
<strong>输入：</strong>n = 2, leftChild = [1,0], rightChild = [-1,-1]
<strong>输出：</strong>false
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == leftChild.length == rightChild.length</code></li>
	<li><code>1 &lt;= n &lt;= 10<sup>4</sup></code></li>
	<li><code>-1 &lt;= leftChild[i], rightChild[i] &lt;= n - 1</code></li>
</ul>

## 解题思路（中文）

### 方法一：并查集

> **思考**
>
> 左右孩子数组描述 $n$ 个节点，判断是否恰为一棵二叉树。非法情形是多父、成环或不止一个连通块。并查集在连边时检测：孩子已有父、或两端已连通（成环）则失败；成功则合并并减少分量。最后分量必须为 $1$。

我们可以遍历每个节点 $i$ 以及对应的左右孩子 $l$, $r$，用 $\textit{vis}$ 数组记录节点是否有父节点：

- 若孩子节点已存在父节点，说明有多个父亲，不满足条件，直接返回 `false`。
- 若孩子节点与父节点已经处于同一个连通分量，说明会形成环，不满足条件，直接返回 `false`。
- 否则，进行合并，并且将 $\textit{vis}$ 数组对应位置置为 `true`，同时将连通分量个数减去 $1$。

遍历结束，判断并查集中连通分量个数是否为 $1$，若是返回 `true`，否则返回 `false`。

时间复杂度 $O(n \alpha(n))$，空间复杂度 $O(n)$。其中 $n$ 为节点个数，而 $\alpha(n)$ 为阿克曼函数的反函数，即反阿克曼函数，其值小于 $5$。

## Solution Explanation (English)

### Solution 1: Union-Find

> **Thinking**
>
> Left and right child arrays on $n$ nodes should form exactly one binary tree. Failures are a second parent, a cycle, or more than one component. Union-find rejects a child that already has a parent or an edge inside one component; otherwise it merges and decreases the component count, which must finish at $1$.

We can traverse each node $i$ and its corresponding left and right children $l$, $r$, using an array $\textit{vis}$ to record whether the node has a parent:

- If the child node already has a parent, it means there are multiple fathers, which does not meet the condition, so we return `false` directly.
- If the child node and the parent node are already in the same connected component, it means a cycle will be formed, which does not meet the condition, so we return `false` directly.
- Otherwise, we perform a union operation, set the corresponding position of the $\textit{vis}$ array to `true`, and decrease the number of connected components by $1$.

After the traversal, we check whether the number of connected components in the union-find set is $1$. If it is, we return `true`, otherwise, we return `false`.

The time complexity is $O(n \alpha(n))$, and the space complexity is $O(n)$, where $n$ is the number of nodes, and $\alpha(n)$ is the inverse Ackermann function, which is less than $5$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入节点数 n 与左右孩子数组"]) --> A["初始化并查集与父节点标记数组 vis"]
    A --> B["遍历每个节点 i 的左右非空孩子 c"]
    B --> C{"c 已有父节点或与 i 已同一连通块?"}
    C -->|"是"| D(["存在多父或成环, 返回 false"])
    C -->|"否"| E["合并 i 与 c, 连通分量减 1, 标记 vis[c]"]
    E --> B
    B -->|"遍历结束"| F{"最终连通分量数等于 1?"}
    F -->|"是"| G(["是合法二叉树, 返回 true"])
    F -->|"否"| H(["存在森林孤立块, 返回 false"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1361 Validate Binary Tree Nodes.js](./1361%20Validate%20Binary%20Tree%20Nodes.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/validate-binary-tree-nodes/description/
 */

/**
 * @param {number} n
 * @param {number[]} leftChild
 * @param {number[]} rightChild
 * @return {boolean}
 */
var validateBinaryTreeNodes = function(n, leftChild, rightChild) {
  const parentCount = new Array(n).fill(0);
  let rootCandidate = -1;

  for (let i = 0; i < n; i++) {
    if (leftChild[i] !== -1) parentCount[leftChild[i]]++;
    if (rightChild[i] !== -1) parentCount[rightChild[i]]++;
  }

  for (let i = 0; i < n; i++) {
    if (parentCount[i] === 0) {
      if (rootCandidate !== -1) return false;
      rootCandidate = i;
    }
    if (parentCount[i] > 1) return false;
  }

  if (rootCandidate === -1) return false;

  return countNodes(rootCandidate, new Set()) === n;

  function countNodes(node, visited) {
    if (node === -1) return 0;
    if (visited.has(node)) return -1;
    visited.add(node);
    const leftNodes = countNodes(leftChild[node], visited);
    const rightNodes = countNodes(rightChild[node], visited);
    if (leftNodes === -1 || rightNodes === -1) return -1;
    return 1 + leftNodes + rightNodes;
  }
};
```

### Go

> 源码：[1361 Validate Binary Tree Nodes.go](./1361%20Validate%20Binary%20Tree%20Nodes.go)

```go
// @desc see:https://leetcode.com/problems/validate-binary-tree-nodes/description/

func validateBinaryTreeNodes(n int, leftChild []int, rightChild []int) bool {
	p := make([]int, n)
	for i := range p {
		p[i] = i
	}
	var find func(int) int
	find = func(x int) int {
		if p[x] != x {
			p[x] = find(p[x])
		}
		return p[x]
	}
	vis := make([]bool, n)
	for i, a := range leftChild {
		for _, j := range []int{a, rightChild[i]} {
			if j != -1 {
				if vis[j] || find(i) == find(j) {
					return false
				}
				p[find(i)] = find(j)
				vis[j] = true
				n--
			}
		}
	}
	return n == 1
}
```

### Rust

> 源码：[1361 Validate Binary Tree Nodes.rs](./1361%20Validate%20Binary%20Tree%20Nodes.rs)

```rust
// @desc see:https://leetcode.com/problems/validate-binary-tree-nodes/description/

impl Solution {
    fn dfs(children_data: &[&[i32]; 2], node: usize, states: &mut [u8]) -> bool {
        for children in children_data {
            let child = children[node] as usize;

            if let Some(child_state) = states.get_mut(child) {
                match child_state {
                    0 => {
                        *child_state = 2;

                        if !Self::dfs(children_data, child, states) {
                            return false;
                        }
                    }
                    1 => *child_state = 2,
                    _ => return false,
                }
            }
        }

        true
    }

    pub fn validate_binary_tree_nodes(n: i32, left_child: Vec<i32>, right_child: Vec<i32>) -> bool {
        let n = n as _;
        let children_data = [left_child.as_slice(), right_child.as_slice()];
        let mut states = vec![0; n];

        for node in 0..n {
            if let state @ 0 = &mut states[node] {
                *state = 2;

                if !Self::dfs(&children_data, node, &mut states) {
                    return false;
                }

                states[node] = 1;
            }
        }

        let mut found_root = false;

        for state in states {
            if state == 1 {
                if found_root {
                    return false;
                }

                found_root = true;
            }
        }

        true
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1361](https://leetcode.cn/problems/validate-binary-tree-nodes/description/) · [LeetCode #1361](https://leetcode.com/problems/validate-binary-tree-nodes/description/)。
