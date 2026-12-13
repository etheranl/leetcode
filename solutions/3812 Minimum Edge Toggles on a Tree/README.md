# [3812. 翻转树上最少边 (Minimum Edge Toggles on a Tree)](https://leetcode.cn/problems/minimum-edge-toggles-on-a-tree/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`图`、`拓扑排序`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-edge-toggles-on-a-tree/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-edge-toggles-on-a-tree/description/) | 源码：[JavaScript](./3812%20Minimum%20Edge%20Toggles%20on%20a%20Tree.js) · [Go](./3812%20Minimum%20Edge%20Toggles%20on%20a%20Tree.go) · [Rust](./3812%20Minimum%20Edge%20Toggles%20on%20a%20Tree.rs)

## 题目描述

<p>给你一棵包含 <code>n</code> 个节点的 <strong>无向树</strong>，节点编号从 0 到 <code>n - 1</code>。该树由长度为 <code>n - 1</code> 的二维整数数组 <code>edges</code> 表示，其中 <code>edges[i] = [a<sub>i</sub>, b<sub>i</sub>]</code> 表示树中节点 <code>a<sub>i</sub></code> 和 <code>b<sub>i</sub></code> 之间存在一条边。</p>

<p>另外给你两个长度为 <code>n</code> 的 <strong>二进制</strong> 字符串 <code>start</code> 和 <code>target</code>。对于每个节点 <code>x</code>，<code>start[x]</code> 是其初始颜色，而 <code>target[x]</code> 是其目标颜色。</p>

<p>在一次操作中，你可以选择下标为 <code>i</code> 的一条边并 <strong>翻转</strong> 它的两个端点。也就是说，如果这条边是 <code>[u, v]</code>，那么节点 <code>u</code> 和 <code>v</code> 的颜色 <strong>各自</strong> 从 <code>'0'</code> 变为 <code>'1'</code>，或者从 <code>'1'</code> 变为 <code>'0'</code>。</p>

<p>返回一个边下标数组，执行这些边对应的操作可以将 <code>start</code> 转换为 <code>target</code>。在所有有效序列中找出&nbsp;<strong>长度最短</strong> 的序列，以 <strong>升序</strong> 返回边下标。</p>

<p>如果无法将 <code>start</code> 转换为 <code>target</code>，则返回一个仅包含单个元素 -1 的数组。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<p><strong class="example"><img alt="" src="./images/example1.png" style="width: 271px; height: 51px;" /></strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 3, edges = [[0,1],[1,2]], start = "010", target = "100"</span></p>

<p><strong>输出：</strong> <span class="example-io">[0]</span></p>

<p><strong>解释：</strong></p>

<p>翻转下标为 0 的边，这会改变节点 0 和 1 的颜色。<br />
字符串从 <code>"010"</code> 变为 <code>"100"</code>，与目标匹配。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<p><strong class="example"><img alt="" src="./images/example2.png" style="width: 411px; height: 208px;" /></strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 7, edges = [[0,1],[1,2],[2,3],[3,4],[3,5],[1,6]], start = "0011000", target = "0010001"</span></p>

<p><strong>输出：</strong> <span class="example-io">[1,2,5]</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>翻转下标为 1 的边，改变节点 1 和 2 的颜色。</li>
	<li>翻转下标为 2 的边，改变节点 2 和 3 的颜色。</li>
	<li>翻转下标为 5 的边，改变节点 1 和 6 的颜色。</li>
</ul>

<p>执行这些操作后，结果字符串变为 <code>"0010001"</code>，与目标匹配。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<p><strong class="example"><img alt="" src="./images/example3.png" style="width: 161px; height: 51px;" /></strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 2, edges = [[0,1]], start = "00", target = "01"</span></p>

<p><strong>输出：</strong> <span class="example-io">[-1]</span></p>

<p><strong>解释：</strong></p>

<p>不存在可以将 <code>"00"</code> 转换为 <code>"01"</code> 的边翻转序列。因此，我们返回 <code>[-1]</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= n == start.length == target.length &lt;= 10<sup>5</sup></code></li>
	<li><code>edges.length == n - 1</code></li>
	<li><code>edges[i] = [a<sub>i</sub>, b<sub>i</sub>]</code></li>
	<li><code>0 &lt;= a<sub>i</sub>, b<sub>i</sub> &lt; n</code></li>
	<li><code>start[i]</code> 是 <code>'0'</code> 或 <code>'1'</code>。</li>
	<li><code>target[i]</code> 是 <code>'0'</code> 或 <code>'1'</code>。</li>
	<li>输入数据保证 <code>edges</code> 构成一棵有效的树。</li>
</ul>

## 解题思路（中文）

### 方法一：DFS

> **思考**
>
> 翻转一条边会同时改变两端颜色。 $n \le 10^5$，不能枚举边子集。树无环，子树内的需求可自底向上确定。
>
> 叶子若与目标不符，必须翻转连向父亲的边。该翻转又改变父亲的需求，于是需求沿树向上传递。
>
> DFS 返回子树是否仍需翻转与父亲的边：子树中被选用的边会把当前节点的需求取反。
>
> 若根仍有未消化的需求，则无解；否则把选用的边下标排序即为最短合法序列。

我们定义一个邻接表 $g$ 来表示这棵树，其中 $g[a]$ 存储节点 $a$ 的所有相邻节点及对应的边的下标。

设计一个函数 $\textit{dfs}(a, fa)$，表示从节点 $a$ 出发，父节点为 $fa$ 的子树中，是否需要翻转节点 $a$ 与 $fa$ 之间的边。函数 $\textit{dfs}(a, fa)$ 的执行逻辑如下：

1. 初始化一个布尔变量 $\textit{rev}$，表示节点 $a$ 是否需要翻转。初始值为 $\textit{start}[a] \ne \textit{target}[a]$。
2. 遍历节点 $a$ 的所有相邻节点 $b$ 及对应的边下标 $i$：
    - 如果 $b \ne fa$，则递归调用 $\textit{dfs}(b, a)$。
    - 如果递归调用返回值为真，表示子树需要翻转边 $[a, b]$，则将边下标 $i$ 添加到答案列表中，并将 $\textit{rev}$ 取反。
3. 返回 $\textit{rev}$。

最后，调用 $\textit{dfs}(0, -1)$，如果返回值为真，表示无法将 $\textit{start}$ 转换为 $\textit{target}$，则返回 $[-1]$。否则，对答案列表进行排序并返回。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 是树的节点数。

## Solution Explanation (English)

### Solution 1: DFS

> **Thinking**
>
> Toggling an edge flips both endpoints. $n \le 10^5$ rules out subset search. On a tree the need inside a subtree is determined bottom-up.
>
> A leaf that mismatches the target must toggle the edge to its parent, which then flips the parent's remaining need, so the demand travels upward.
>
> DFS returns whether the subtree still needs the parent edge: each chosen child edge negates the current node's demand.
>
> If the root still needs a flip, there is no solution; otherwise the sorted chosen edge indices form a shortest valid sequence.

We define an adjacency list $g$ to represent the tree, where $g[a]$ stores all adjacent nodes of node $a$ and the indices of the corresponding edges.

We design a function $\textit{dfs}(a, fa)$, which indicates whether the edge between node $a$ and $fa$ needs to be toggled in the subtree rooted at node $a$ with parent $fa$. The logic of the function $\textit{dfs}(a, fa)$ is as follows:

1. Initialize a boolean variable $\textit{rev}$, indicating whether node $a$ needs to be toggled. The initial value is $\textit{start}[a] \ne \textit{target}[a]$.
2. Iterate through all adjacent nodes $b$ of node $a$ and the corresponding edge index $i$:
    - If $b \ne fa$, recursively call $\textit{dfs}(b, a)$.
    - If the recursive call returns true, it means the edge $[a, b]$ in the subtree needs to be toggled. We add the edge index $i$ to the answer list and toggle $\textit{rev}$.
3. Return $\textit{rev}$.

Finally, we call $\textit{dfs}(0, -1)$. If the return value is true, it means it is impossible to convert $\textit{start}$ to $\textit{target}$, so we return $[-1]$. Otherwise, we sort the answer list and return it.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the number of nodes in the tree.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入树边、起始色 start 与目标色 target"]) --> A["建立带边下标的无向图邻接表"]
    A --> B["自底向上执行后序 DFS 传递子树翻转需求"]
    B --> C{"当前节点颜色仍与目标不符?"}
    C -->|"是"| D["选中连向父节点的边下标并翻转父节点需求"]
    C -->|"否"| E["向上返回无需翻转"]
    D --> F{"根节点是否仍有未消化需求?"}
    E --> F
    F -->|"是"| G(["返回 [-1]"])
    F -->|"否"| Z(["排序并返回选中的边下标序列"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3812 Minimum Edge Toggles on a Tree.js](./3812%20Minimum%20Edge%20Toggles%20on%20a%20Tree.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-edge-toggles-on-a-tree/description/
 */

/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {string} start
 * @param {string} target
 * @return {number[]}
 */
function minimumFlips(n, edges, start, target) {
    const g = Array.from({
        length: n
    }, ()=>[]);
    for(let i = 0; i < n - 1; i++){
        const [a, b] = edges[i];
        g[a].push([
            b,
            i
        ]);
        g[b].push([
            a,
            i
        ]);
    }
    const ans = [];
    const dfs = (a, fa)=>{
        let rev = start[a] !== target[a];
        for (const [b, i] of g[a]){
            if (b !== fa && dfs(b, a)) {
                ans.push(i);
                rev = !rev;
            }
        }
        return rev;
    };
    if (dfs(0, -1)) {
        return [
            -1
        ];
    }
    ans.sort((x, y)=>x - y);
    return ans;
}
```

### Go

> 源码：[3812 Minimum Edge Toggles on a Tree.go](./3812%20Minimum%20Edge%20Toggles%20on%20a%20Tree.go)

```go
// @desc see:https://leetcode.com/problems/minimum-edge-toggles-on-a-tree/description/

func minimumFlips(n int, edges [][]int, start string, target string) []int {
	g := make([][]struct{ to, idx int }, n)
	for i := 0; i < n-1; i++ {
		a, b := edges[i][0], edges[i][1]
		g[a] = append(g[a], struct{ to, idx int }{b, i})
		g[b] = append(g[b], struct{ to, idx int }{a, i})
	}
	ans := []int{}
	var dfs func(a, fa int) bool
	dfs = func(a, fa int) bool {
		rev := start[a] != target[a]
		for _, p := range g[a] {
			b, i := p.to, p.idx
			if b != fa && dfs(b, a) {
				ans = append(ans, i)
				rev = !rev
			}
		}
		return rev
	}
	if dfs(0, -1) {
		return []int{-1}
	}
	sort.Ints(ans)
	return ans
}
```

### Rust

> 源码：[3812 Minimum Edge Toggles on a Tree.rs](./3812%20Minimum%20Edge%20Toggles%20on%20a%20Tree.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-edge-toggles-on-a-tree/description/

impl Solution {
    pub fn minimum_flips(n: i32, edges: Vec<Vec<i32>>, start: String, target: String) -> Vec<i32> {
        let n = n as usize;
        let mut g = vec![Vec::new(); n];
        for (i, e) in edges.iter().enumerate() {
            let (a, b) = (e[0] as usize, e[1] as usize);
            g[a].push((b, i));
            g[b].push((a, i));
        }

        let mut parent = vec![usize::MAX; n];
        let mut parent_edge = vec![0usize; n];
        let mut order = Vec::with_capacity(n);
        let mut stack = vec![0usize];
        parent[0] = 0;
        while let Some(u) = stack.pop() {
            order.push(u);
            for &(v, idx) in &g[u] {
                if v != parent[u] {
                    parent[v] = u;
                    parent_edge[v] = idx;
                    stack.push(v);
                }
            }
        }

        let mut diff: Vec<bool> = start.bytes().zip(target.bytes()).map(|(a, b)| a != b).collect();
        let mut ans = Vec::new();
        for u in order.into_iter().rev() {
            if u != 0 && diff[u] {
                ans.push(parent_edge[u] as i32);
                diff[parent[u]] = !diff[parent[u]];
            }
        }
        if diff[0] {
            return vec![-1];
        }
        ans.sort_unstable();
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3812](https://leetcode.cn/problems/minimum-edge-toggles-on-a-tree/description/) · [LeetCode #3812](https://leetcode.com/problems/minimum-edge-toggles-on-a-tree/description/)。
