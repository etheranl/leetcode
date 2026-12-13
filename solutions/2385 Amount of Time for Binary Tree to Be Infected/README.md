# [2385. 感染二叉树需要的总时间 (Amount of Time for Binary Tree to Be Infected)](https://leetcode.cn/problems/amount-of-time-for-binary-tree-to-be-infected/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`广度优先搜索`、`哈希表`、`二叉树`
>
> [力扣中文题面](https://leetcode.cn/problems/amount-of-time-for-binary-tree-to-be-infected/description/) · [LeetCode 英文题面](https://leetcode.com/problems/amount-of-time-for-binary-tree-to-be-infected/description/) | 源码：[JavaScript](./2385%20Amount%20of%20Time%20for%20Binary%20Tree%20to%20Be%20Infected.js) · [Go](./2385%20Amount%20of%20Time%20for%20Binary%20Tree%20to%20Be%20Infected.go) · [Rust](./2385%20Amount%20of%20Time%20for%20Binary%20Tree%20to%20Be%20Infected.rs)

## 题目描述

<p>给你一棵二叉树的根节点 <code>root</code> ，二叉树中节点的值 <strong>互不相同</strong> 。另给你一个整数 <code>start</code> 。在第 <code>0</code> 分钟，<strong>感染</strong> 将会从值为 <code>start</code> 的节点开始爆发。</p>

<p>每分钟，如果节点满足以下全部条件，就会被感染：</p>

<ul>
	<li>节点此前还没有感染。</li>
	<li>节点与一个已感染节点相邻。</li>
</ul>

<p>返回感染整棵树需要的分钟数<em>。</em></p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/image-20220625231744-1.png" style="width: 400px; height: 306px;">
<pre><strong>输入：</strong>root = [1,5,3,null,4,10,6,9,2], start = 3
<strong>输出：</strong>4
<strong>解释：</strong>节点按以下过程被感染：
- 第 0 分钟：节点 3
- 第 1 分钟：节点 1、10、6
- 第 2 分钟：节点5
- 第 3 分钟：节点 4
- 第 4 分钟：节点 9 和 2
感染整棵树需要 4 分钟，所以返回 4 。
</pre>

<p><strong>示例 2：</strong></p>
<img alt="" src="./images/image-20220625231812-2.png" style="width: 75px; height: 66px;">
<pre><strong>输入：</strong>root = [1], start = 1
<strong>输出：</strong>0
<strong>解释：</strong>第 0 分钟，树中唯一一个节点处于感染状态，返回 0 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>树中节点的数目在范围 <code>[1, 10<sup>5</sup>]</code> 内</li>
	<li><code>1 &lt;= Node.val &lt;= 10<sup>5</sup></code></li>
	<li>每个节点的值 <strong>互不相同</strong></li>
	<li>树中必定存在值为 <code>start</code> 的节点</li>
</ul>

## 解题思路（中文）

### 方法一：两次 DFS

> **思考**
>
> 感染沿树边向父子扩散，时间为从 $\textit{start}$ 出发的最远距离。树至多 $10^5$ 结点，需要显式父边。
>
> 第一次 DFS 建成无向邻接表，第二次从 $\textit{start}$ 再 DFS 取最深深度。两次均为线性。

我们先通过一次 $\textit{DFS}$ 建图，得到一个邻接表 $g$，其中 $g[\textit{node}]$ 表示与节点 $\textit{node}$ 相连的所有节点。

然后，我们以 $\textit{start}$ 作为起点，通过 $\textit{DFS}$ 搜索整棵树，找到最远距离，即为答案。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为二叉树的节点个数。

## Solution Explanation (English)

### Solution 1: Two DFS

> **Thinking**
>
> Infection travels along tree edges; the time is the eccentricity of $\textit{start}$. Up to $10^5$ nodes, so parent links must be explicit.
>
> The first DFS builds an undirected adjacency list; the second DFS from $\textit{start}$ returns the farthest depth. Both are linear.

First, we build a graph through one DFS, and get an adjacency list $g$, where $g[\textit{node}]$ represents all nodes connected to the node $\textit{node}$.

Then, we use $\textit{start}$ as the starting point, and search the entire tree through DFS to find the farthest distance, which is the answer.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the number of nodes in the binary tree.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二叉树 root 与起点 start"]) --> A["首次 DFS 遍历二叉树，建立无向邻接表 g"]
    A --> B["从 start 出发沿邻接表 g 执行第二次搜索"]
    B --> C{"当前节点存在未访问邻居?"}
    C -->|"是"| D["步数 depth 加 1，继续搜索邻居"]
    D --> C
    C -->|"否"| E["更新最大感染时间 ans = max(ans, depth)"]
    E --> Z(["返回总时间 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2385 Amount of Time for Binary Tree to Be Infected.js](./2385%20Amount%20of%20Time%20for%20Binary%20Tree%20to%20Be%20Infected.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/amount-of-time-for-binary-tree-to-be-infected/description/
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
 * @param {number} start
 * @return {number}
 */
function amountOfTime(root, start) {
    const g = new Map();
    const dfs = (node, fa)=>{
        if (!node) {
            return;
        }
        if (fa) {
            if (!g.has(node.val)) {
                g.set(node.val, []);
            }
            g.get(node.val).push(fa.val);
            if (!g.has(fa.val)) {
                g.set(fa.val, []);
            }
            g.get(fa.val).push(node.val);
        }
        dfs(node.left, node);
        dfs(node.right, node);
    };
    const dfs2 = (node, fa)=>{
        let ans = 0;
        for (const nxt of g.get(node) || []){
            if (nxt !== fa) {
                ans = Math.max(ans, 1 + dfs2(nxt, node));
            }
        }
        return ans;
    };
    dfs(root, null);
    return dfs2(start, -1);
}
```

### Go

> 源码：[2385 Amount of Time for Binary Tree to Be Infected.go](./2385%20Amount%20of%20Time%20for%20Binary%20Tree%20to%20Be%20Infected.go)

```go
// @desc see:https://leetcode.com/problems/amount-of-time-for-binary-tree-to-be-infected/description/

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */
func amountOfTime(root *TreeNode, start int) int {
	g := map[int][]int{}
	var dfs func(*TreeNode, *TreeNode)
	dfs = func(node, fa *TreeNode) {
		if node == nil {
			return
		}
		if fa != nil {
			g[node.Val] = append(g[node.Val], fa.Val)
			g[fa.Val] = append(g[fa.Val], node.Val)
		}
		dfs(node.Left, node)
		dfs(node.Right, node)
	}
	var dfs2 func(int, int) int
	dfs2 = func(node, fa int) (ans int) {
		for _, nxt := range g[node] {
			if nxt != fa {
				ans = max(ans, 1+dfs2(nxt, node))
			}
		}
		return
	}
	dfs(root, nil)
	return dfs2(start, -1)
}
```

### Rust

> 源码：[2385 Amount of Time for Binary Tree to Be Infected.rs](./2385%20Amount%20of%20Time%20for%20Binary%20Tree%20to%20Be%20Infected.rs)

```rust
// @desc see:https://leetcode.com/problems/amount-of-time-for-binary-tree-to-be-infected/description/

use std::cell::RefCell;
use std::rc::Rc;

impl Solution {
    fn get_depth(node: Option<&RefCell<TreeNode>>) -> u32 {
        node.map_or(0, |node| {
            let node = node.borrow();
            let node = &*node;

            u32::max(
                Self::get_depth(node.left.as_deref()),
                Self::get_depth(node.right.as_deref()),
            ) + 1
        })
    }

    fn helper(node: Option<&RefCell<TreeNode>>, start: i32, result: &mut u32) -> (bool, u32) {
        node.map_or((false, 0), |node| {
            let node = node.borrow();
            let node = &*node;
            let (has_start, left_depth) = Self::helper(node.left.as_deref(), start, result);

            let (candidate, depth) = 'block: {
                let (start_branch_depth, other_branch_depth) = if has_start {
                    let right_depth = Self::get_depth(node.right.as_deref());

                    (left_depth, right_depth)
                } else {
                    let (has_start, right_depth) = Self::helper(node.right.as_deref(), start, result);

                    if has_start {
                        (right_depth, left_depth)
                    } else {
                        let depth = u32::max(left_depth, right_depth);

                        if node.val == start {
                            break 'block (depth, 1);
                        }

                        return (false, depth + 1);
                    }
                };

                (start_branch_depth + other_branch_depth, start_branch_depth + 1)
            };

            *result = (*result).max(candidate);

            (true, depth)
        })
    }

    pub fn amount_of_time(root: Option<Rc<RefCell<TreeNode>>>, start: i32) -> i32 {
        let mut result = 0;

        Self::helper(root.as_deref(), start, &mut result);

        result as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2385](https://leetcode.cn/problems/amount-of-time-for-binary-tree-to-be-infected/description/) · [LeetCode #2385](https://leetcode.com/problems/amount-of-time-for-binary-tree-to-be-infected/description/)。
