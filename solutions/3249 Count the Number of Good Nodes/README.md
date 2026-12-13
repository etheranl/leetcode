# [3249. 统计好节点的数目 (Count the Number of Good Nodes)](https://leetcode.cn/problems/count-the-number-of-good-nodes/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`
>
> [力扣中文题面](https://leetcode.cn/problems/count-the-number-of-good-nodes/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-the-number-of-good-nodes/description/) | 源码：[JavaScript](./3249%20Count%20the%20Number%20of%20Good%20Nodes.js) · [Go](./3249%20Count%20the%20Number%20of%20Good%20Nodes.go) · [Rust](./3249%20Count%20the%20Number%20of%20Good%20Nodes.rs)

## 题目描述

<p>现有一棵 <strong>无向</strong> 树，树中包含 <code>n</code> 个节点，按从 <code>0</code> 到 <code>n - 1</code> 标记。树的根节点是节点 <code>0</code> 。给你一个长度为 <code>n - 1</code> 的二维整数数组 <code>edges</code>，其中 <code>edges[i] = [a<sub>i</sub>, b<sub>i</sub>]</code> 表示树中节点 <code>a<sub>i</sub></code> 与节点 <code>b<sub>i</sub></code> 之间存在一条边。</p>

<p>如果一个节点的所有子节点为根的&nbsp;<span data-keyword="subtree">子树</span>&nbsp;包含的节点数相同，则认为该节点是一个 <strong>好节点</strong>。</p>

<p>返回给定树中<strong> 好节点 </strong>的数量。</p>

<p><strong>子树</strong>&nbsp;指的是一个节点以及它所有后代节点构成的一棵树。</p>

<p>&nbsp;</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">edges = [[0,1],[0,2],[1,3],[1,4],[2,5],[2,6]]</span></p>

<p><strong>输出：</strong><span class="example-io">7</span></p>

<p><strong>说明：</strong></p>
<img alt="" src="./images/tree1.png" style="width: 360px; height: 158px;" />
<p>树的所有节点都是好节点。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">edges = [[0,1],[1,2],[2,3],[3,4],[0,5],[1,6],[2,7],[3,8]]</span></p>

<p><strong>输出：</strong><span class="example-io">6</span></p>

<p><strong>说明：</strong></p>
<img alt="" src="./images/screenshot-2024-06-03-193552.png" style="width: 360px; height: 303px;" />
<p>树中有 6 个好节点。上图中已将这些节点着色。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>edges = [[0,1],[1,2],[1,3],[1,4],[0,5],[5,6],[6,7],[7,8],[0,9],[9,10],[9,12],[10,11]]</span></p>

<p><span class="example-io"><b>输出：</b>12</span></p>

<p><strong>解释：</strong></p>
<img alt="" src="./images/rob.jpg" style="width: 450px; height: 277px;" />
<p>除了节点 9 以外其他所有节点都是好节点。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>edges.length == n - 1</code></li>
	<li><code>edges[i].length == 2</code></li>
	<li><code>0 &lt;= a<sub>i</sub>, b<sub>i</sub> &lt; n</code></li>
	<li>输入确保 <code>edges</code> 总表示一棵有效的树。</li>
</ul>

## 解题思路（中文）

### 方法一：DFS

> **思考**
>
> 好节点的所有子树大小相等。 $n\le 10^5$，对每个点重新算子树为平方。一次 DFS 即可在回溯时比较各子树大小并累加自身是否好。
>
> $\textit{dfs}(a,fa)$ 返回子树点数；若所有孩子返回值相同则 $a$ 为好节点。无根树任取 $0$ 为根。线性时间。

我们先根据题目给定的边 $\textit{edges}$ 构建出树的邻接表 $g$，其中 $g[a]$ 表示节点 $a$ 的所有邻居节点。

然后，我们设计一个函数 $\textit{dfs}(a, fa)$，表示计算以节点 $a$ 为根的子树中的节点数，并累计好节点的数量。其中 $fa$ 表示节点 $a$ 的父节点。

函数 $\textit{dfs}(a, fa)$ 的执行过程如下：

1. 初始化变量 $\textit{pre} = -1$, $\textit{cnt} = 1$, $ok = 1$，分别表示节点 $a$ 的某个子树的节点数、节点 $a$ 的所有子树的节点数、以及节点 $a$ 是否为好节点。
2. 遍历节点 $a$ 的所有邻居节点 $b$，如果 $b$ 不等于 $fa$，则递归调用 $\textit{dfs}(b, a)$，返回值为 $\textit{cur}$，并累加到 $\textit{cnt}$ 中。如果 $\textit{pre} < 0$，则将 $\textit{cur}$ 赋值给 $\textit{pre}$；否则，如果 $\textit{pre}$ 不等于 $\textit{cur}$，说明节点 $a$ 的不同子树的节点数不同，将 $ok$ 置为 $0$。
3. 最后，累加 $ok$ 到答案中，并返回 $\textit{cnt}$。

在主函数中，我们调用 $\textit{dfs}(0, -1)$，最后返回答案。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 表示节点的数量。

## Solution Explanation (English)

### Solution 1: DFS

> **Thinking**
>
> A node is good when all of its subtrees have equal size. $n\le 10^5$ forbids recomputing subtrees at every node. One DFS can compare child sizes on the way back and count the node itself.
>
> $\textit{dfs}(a,fa)$ returns the subtree size; $a$ is good if every child returns the same value. Root an unrooted tree at $0$. The time is linear.

First, we construct the adjacency list $g$ of the tree based on the given edges $\textit{edges}$, where $g[a]$ represents all the neighboring nodes of node $a$.

Next, we design a function $\textit{dfs}(a, fa)$ to calculate the number of nodes in the subtree rooted at node $a$ and to accumulate the count of good nodes. Here, $fa$ represents the parent node of node $a$.

The execution process of the function $\textit{dfs}(a, fa)$ is as follows:

1. Initialize variables $\textit{pre} = -1$, $\textit{cnt} = 1$, $ok = 1$, representing the number of nodes in a subtree of node $a$, the total number of nodes in all subtrees of node $a$, and whether node $a$ is a good node, respectively.
2. Traverse all neighboring nodes $b$ of node $a$. If $b$ is not equal to $fa$, recursively call $\textit{dfs}(b, a)$, with the return value being $\textit{cur}$, and add $\textit{cur}$ to $\textit{cnt}$. If $\textit{pre} < 0$, assign $\textit{cur}$ to $\textit{pre}$; otherwise, if $\textit{pre}$ is not equal to $\textit{cur}$, it means the number of nodes in different subtrees of node $a$ is different, and set $ok$ to $0$.
3. Finally, add $ok$ to the answer and return $\textit{cnt}$.

In the main function, we call $\textit{dfs}(0, -1)$ and return the final answer.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ represents the number of nodes.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入树边 edges"]) --> A["构建无向树邻接表 g，初始化 ans = 0"]
    A --> B["从根 0 调用递归函数 dfs(a, fa)"]
    B --> C["遍历邻接点 b ≠ fa 累加子树大小"]
    C --> D["比较所有子节点子树大小是否完全一致"]
    D --> E{"子节点规模全部相等?"}
    E -->|"是"| F["ans += 1 计为好节点"]
    E -->|"否"| G["返回以 a 为根的节点总数"]
    F --> G
    G --> Z(["DFS 结束返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3249 Count the Number of Good Nodes.js](./3249%20Count%20the%20Number%20of%20Good%20Nodes.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-the-number-of-good-nodes/description/
 */

/**
 * @param {number[][]} edges
 * @return {number}
 */
function countGoodNodes(edges) {
    const n = edges.length + 1;
    const g = Array.from({
        length: n
    }, ()=>[]);
    for (const [a, b] of edges){
        g[a].push(b);
        g[b].push(a);
    }
    let ans = 0;
    const dfs = (a, fa)=>{
        let [pre, cnt, ok] = [
            -1,
            1,
            1
        ];
        for (const b of g[a]){
            if (b !== fa) {
                const cur = dfs(b, a);
                cnt += cur;
                if (pre < 0) {
                    pre = cur;
                } else if (pre !== cur) {
                    ok = 0;
                }
            }
        }
        ans += ok;
        return cnt;
    };
    dfs(0, -1);
    return ans;
}
```

### Go

> 源码：[3249 Count the Number of Good Nodes.go](./3249%20Count%20the%20Number%20of%20Good%20Nodes.go)

```go
// @desc see:https://leetcode.com/problems/count-the-number-of-good-nodes/description/

func countGoodNodes(edges [][]int) (ans int) {
	n := len(edges) + 1
	g := make([][]int, n)
	for _, e := range edges {
		a, b := e[0], e[1]
		g[a] = append(g[a], b)
		g[b] = append(g[b], a)
	}
	var dfs func(int, int) int
	dfs = func(a, fa int) int {
		pre, cnt, ok := -1, 1, 1
		for _, b := range g[a] {
			if b != fa {
				cur := dfs(b, a)
				cnt += cur
				if pre < 0 {
					pre = cur
				} else if pre != cur {
					ok = 0
				}
			}
		}
		ans += ok
		return cnt
	}
	dfs(0, -1)
	return
}
```

### Rust

> 源码：[3249 Count the Number of Good Nodes.rs](./3249%20Count%20the%20Number%20of%20Good%20Nodes.rs)

```rust
// @desc see:https://leetcode.com/problems/count-the-number-of-good-nodes/description/

impl Solution {
    fn dfs(graph: &[Vec<u32>], result: &mut u32, node: u32, parent: u32) -> u32 {
        let mut size = 1;

        let mut iter = graph[node as usize]
            .iter()
            .copied()
            .filter(|&child| child != parent)
            .map(|child| Self::dfs(graph, result, child, node))
            .inspect(|&child_size| size += child_size);

        *result += u32::from(iter.next().is_none_or(|first_child_size| {
            let all_same = iter.all(|child_size| child_size == first_child_size);

            iter.for_each(drop);

            all_same
        }));

        size
    }

    pub fn count_good_nodes(edges: Vec<Vec<i32>>) -> i32 {
        let mut graph = vec![Vec::new(); edges.len() + 1].into_boxed_slice();

        for edge in edges {
            let [x, y] = <[_; 2]>::map(edge.try_into().ok().unwrap(), i32::cast_unsigned);

            graph[x as usize].push(y);
            graph[y as usize].push(x);
        }

        let mut result = 0;

        Self::dfs(&graph, &mut result, 0, u32::MAX);

        result.cast_signed()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3249](https://leetcode.cn/problems/count-the-number-of-good-nodes/description/) · [LeetCode #3249](https://leetcode.com/problems/count-the-number-of-good-nodes/description/)。
