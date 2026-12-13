# [1617. 统计子树中城市之间最大距离 (Count Subtrees With Max Distance Between Cities)](https://leetcode.cn/problems/count-subtrees-with-max-distance-between-cities/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`位运算`、`树`、`动态规划`、`位掩码`、`枚举`
>
> [力扣中文题面](https://leetcode.cn/problems/count-subtrees-with-max-distance-between-cities/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-subtrees-with-max-distance-between-cities/description/) | 源码：[JavaScript](./1617%20Count%20Subtrees%20With%20Max%20Distance%20Between%20Cities.js) · [Go](./1617%20Count%20Subtrees%20With%20Max%20Distance%20Between%20Cities.go) · [Rust](./1617%20Count%20Subtrees%20With%20Max%20Distance%20Between%20Cities.rs)

## 题目描述

<p>给你 <code>n</code> 个城市，编号为从 <code>1</code> 到 <code>n</code> 。同时给你一个大小为 <code>n-1</code> 的数组 <code>edges</code> ，其中 <code>edges[i] = [u<sub>i</sub>, v<sub>i</sub>]</code> 表示城市 <code>u<sub>i</sub></code> 和 <code>v<sub>i</sub></code><sub> </sub>之间有一条双向边。题目保证任意城市之间只有唯一的一条路径。换句话说，所有城市形成了一棵 <strong>树</strong> 。</p>

<p>一棵 <strong>子树</strong> 是城市的一个子集，且子集中任意城市之间可以通过子集中的其他城市和边到达。两个子树被认为不一样的条件是至少有一个城市在其中一棵子树中存在，但在另一棵子树中不存在。</p>

<p>对于 <code>d</code> 从 <code>1</code> 到 <code>n-1</code> ，请你找到城市间 <strong>最大距离</strong> 恰好为 <code>d</code> 的所有子树数目。</p>

<p>请你返回一个大小为 <code>n-1</code> 的数组，其中第<em> </em><code>d</code><em> </em>个元素（<strong>下标从 1 开始</strong>）是城市间 <strong>最大距离</strong> 恰好等于 <code>d</code> 的子树数目。</p>

<p><strong>请注意</strong>，两个城市间距离定义为它们之间需要经过的边的数目。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<p><strong><img alt="" src="./images/p1.png" style="width: 161px; height: 181px;" /></strong></p>

<pre>
<b>输入：</b>n = 4, edges = [[1,2],[2,3],[2,4]]
<b>输出：</b>[3,4,0]
<strong>解释：
</strong>子树 {1,2}, {2,3} 和 {2,4} 最大距离都是 1 。
子树 {1,2,3}, {1,2,4}, {2,3,4} 和 {1,2,3,4} 最大距离都为 2 。
不存在城市间最大距离为 3 的子树。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>n = 2, edges = [[1,2]]
<b>输出：</b>[1]
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<b>输入：</b>n = 3, edges = [[1,2],[2,3]]
<b>输出：</b>[2,1]
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 <= n <= 15</code></li>
	<li><code>edges.length == n-1</code></li>
	<li><code>edges[i].length == 2</code></li>
	<li><code>1 <= u<sub>i</sub>, v<sub>i</sub> <= n</code></li>
	<li>题目保证 <code>(u<sub>i</sub>, v<sub>i</sub>)</code> 所表示的边互不相同。</li>
</ul>

## 解题思路（中文）

### 方法一：二进制枚举 + BFS 或 DFS

> **思考**
>
> 城市数 $n \le 15$，子集只有 $2^n$ 个。一个子集构成子树当且仅当诱导子图连通；其最大距离即该子树直径。
>
> 连通性可用一次 DFS/BFS 看是否走完整点集：把掩码中访问过的位置清掉，结束时掩码为零则连通。直径则用树上两次搜索：先任取一点找到最远点，再从该点出发得最长路径。
>
> 跳过单点掩码，对每个至少两点的 $\textit{mask}$ 做上述检验，将直径 $mx$ 计入 $\textit{ans}[mx-1]$。

我们注意到 $n \leq 15$，因此可以考虑使用二进制枚举的方法枚举所有的子树。而子树中节点的最大距离，其实就是子树中两个节点之间的最长路径，也即是树的直径，求解树的直径一般可以使用 DFS 或 BFS，先找到树直径的一个端点，然后再从该端点出发，找到树的另一个端点，这两个端点之间的路径长度就是树的直径。

接下来，我们详细说明具体的代码实现。

我们先根据数组 $\textit{edges}$ 构建出邻接表 $g$，其中 $g[u]$ 表示节点 $u$ 的所有邻接节点。

用一个二进制数 $\textit{mask}$ 表示子树，其中 $\textit{mask}$ 的第 $i$ 位为 $1$ 表示节点 $i$ 在子树中，否则表示节点 $i$ 不在子树中。每个节点都有两种状态，即在子树中或不在子树中，有 $n$ 个节点，因此一共有 $2^n$ 种状态。

接下来，我们在 $[1,..2^n-1]$ 的范围内枚举子树 $\textit{mask}$，对于每个子树：

如果 $\textit{mask}$ 的二进制表示中只有一个二进制位为 $1$，即 $\textit{mask} \in [1,2,4,8,\cdots,2^{n-1}]$，则跳过该 $\textit{mask}$，因为这些 $\textit{mask}$ 表示的子树只有一个节点，不符合题意；

否则，我们找到 $\textit{mask}$ 的二进制表示中最高位的二进制位为 $1$ 的位置，记为 $\textit{cur}$。然后从节点 $\textit{cur}$ 出发，通过深度优先搜索或者广度优先搜索，找到树直径的一个端点 $\textit{nxt}$，然后我们再从节点 $\textit{nxt}$ 出发，同样通过深度优先搜索或者广度优先搜索，过程中记录下最大距离 $mx$。

当走到最深的节点时，即可得知树的直径。此时我们更新答案数组 $\textit{ans}$，将 $\textit{ans}[mx-1]$ 的值加 $1$。注意，这里是 $mx-1$，因为题目中的最大距离是从 $1$ 开始计数的。

最后，枚举完所有的子树，返回答案数组 $\textit{ans}$ 即可。

时间复杂度 $O(2^n n)$，空间复杂度 $O(n)$。其中 $n$ 为节点个数。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> $n \le 15$ cities give $2^n$ subsets. A subset is a subtree iff the induced subgraph is connected; the maximum distance is that tree's diameter.
>
> Connectivity is a DFS/BFS that clears visited bits of the mask — a zero mask means every chosen city was reached. Diameter is the usual two searches: farthest from an arbitrary start, then farthest from that vertex.
>
> Skip single-bit masks. For every other $\textit{mask}$, run the test and add one to $\textit{ans}[mx-1]$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入树边 edges 与点数 n"]) --> A["建邻接表并枚举含至少两点的掩码 mask"]
    A --> B["从 mask 首点 DFS 验证是否覆盖全部点"]
    B --> C{"子图是否连通?"}
    C -->|"否"| A
    C -->|"是"| D["树上两次 DFS 求子树直径 mx"]
    D --> E["计数数组 ans[mx - 1] 加 1"]
    E --> F{"所有 mask 枚举完毕?"}
    F -->|"否"| A
    F -->|"是"| Z(["返回计数数组 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1617 Count Subtrees With Max Distance Between Cities.js](./1617%20Count%20Subtrees%20With%20Max%20Distance%20Between%20Cities.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-subtrees-with-max-distance-between-cities/description/
 */

/**
 * @param {number} n
 * @param {number[][]} edges
 * @return {number[]}
 */
function countSubgraphsForEachDiameter(n, edges) {
    const g = Array.from({
        length: n
    }, ()=>[]);
    for (const [u, v] of edges){
        g[u - 1].push(v - 1);
        g[v - 1].push(u - 1);
    }
    const ans = new Array(n - 1).fill(0);
    let [mx, msk, nxt] = [
        0,
        0,
        0
    ];
    const dfs = (u, d)=>{
        if (mx < d) {
            mx = d;
            nxt = u;
        }
        msk ^= 1 << u;
        for (const v of g[u]){
            if (msk >> v & 1) {
                dfs(v, d + 1);
            }
        }
    };
    for(let mask = 1; mask < 1 << n; ++mask){
        if ((mask & mask - 1) === 0) {
            continue;
        }
        msk = mask;
        mx = 0;
        const cur = 31 - numberOfLeadingZeros(msk);
        dfs(cur, 0);
        if (msk === 0) {
            msk = mask;
            mx = 0;
            dfs(nxt, 0);
            ++ans[mx - 1];
        }
    }
    return ans;
}
function numberOfLeadingZeros(i) {
    if (i == 0) return 32;
    let n = 1;
    if (i >>> 16 == 0) {
        n += 16;
        i <<= 16;
    }
    if (i >>> 24 == 0) {
        n += 8;
        i <<= 8;
    }
    if (i >>> 28 == 0) {
        n += 4;
        i <<= 4;
    }
    if (i >>> 30 == 0) {
        n += 2;
        i <<= 2;
    }
    n -= i >>> 31;
    return n;
}
```

### Go

> 源码：[1617 Count Subtrees With Max Distance Between Cities.go](./1617%20Count%20Subtrees%20With%20Max%20Distance%20Between%20Cities.go)

```go
// @desc see:https://leetcode.com/problems/count-subtrees-with-max-distance-between-cities/description/

func countSubgraphsForEachDiameter(n int, edges [][]int) []int {
	g := make([][]int, n)
	for _, e := range edges {
		u, v := e[0]-1, e[1]-1
		g[u] = append(g[u], v)
		g[v] = append(g[v], u)
	}
	ans := make([]int, n-1)
	var msk, nxt, mx int
	var dfs func(int, int)
	dfs = func(u, d int) {
		msk ^= 1 << u
		if mx < d {
			mx, nxt = d, u
		}
		for _, v := range g[u] {
			if msk>>v&1 == 1 {
				dfs(v, d+1)
			}
		}
	}
	for mask := 1; mask < 1<<n; mask++ {
		if mask&(mask-1) == 0 {
			continue
		}
		msk, mx = mask, 0
		cur := bits.Len(uint(msk)) - 1
		dfs(cur, 0)
		if msk == 0 {
			msk, mx = mask, 0
			dfs(nxt, 0)
			ans[mx-1]++
		}
	}
	return ans
}
```

### Rust

> 源码：[1617 Count Subtrees With Max Distance Between Cities.rs](./1617%20Count%20Subtrees%20With%20Max%20Distance%20Between%20Cities.rs)

```rust
// @desc see:https://leetcode.com/problems/count-subtrees-with-max-distance-between-cities/description/

enum ChildrenDepths {
    None,
    Single(u8),
    Multiple(u8, u8),
}

impl Solution {
    fn dfs(graph: &[u16; 16], visited: &mut u16, node: u8) -> (u8, u8) {
        let mut children = graph[usize::from(node)];
        let mut max_distance = 0;
        let mut max_depth = 0;
        let mut children_depths = ChildrenDepths::None;

        while children != 0 {
            let child = children.trailing_zeros() as _;

            children &= children - 1;

            let probe = 1_u16 << child;

            if *visited & probe == 0 {
                *visited |= probe;

                let (child_max_distance, child_depth) = Self::dfs(graph, visited, child);

                max_distance = max_distance.max(child_max_distance);
                max_depth = max_depth.max(child_depth + 1);

                children_depths = match children_depths {
                    ChildrenDepths::None => ChildrenDepths::Single(child_depth),
                    ChildrenDepths::Single(depth) => {
                        if child_depth > depth {
                            ChildrenDepths::Multiple(child_depth, depth)
                        } else {
                            ChildrenDepths::Multiple(depth, child_depth)
                        }
                    }
                    ChildrenDepths::Multiple(existing_depth_1, existing_depth_2) => {
                        if child_depth > existing_depth_2 {
                            if child_depth > existing_depth_1 {
                                ChildrenDepths::Multiple(child_depth, existing_depth_1)
                            } else {
                                ChildrenDepths::Multiple(existing_depth_1, child_depth)
                            }
                        } else {
                            continue;
                        }
                    }
                }
            }
        }

        (
            max_distance.max(match children_depths {
                ChildrenDepths::None => 0,
                ChildrenDepths::Single(depth) => depth + 1,
                ChildrenDepths::Multiple(depth_1, depth_2) => depth_1 + depth_2 + 2,
            }),
            max_depth,
        )
    }

    pub fn count_subgraphs_for_each_diameter(n: i32, edges: Vec<Vec<i32>>) -> Vec<i32> {
        let n = n.cast_unsigned() as usize;
        let mut graph = [0_u16; 16];

        for edge in edges {
            let [from, to] = edge.try_into().ok().unwrap();
            let from = from - 1;
            let to = to - 1;

            graph[from.cast_unsigned() as usize] |= 1 << to;
            graph[to.cast_unsigned() as usize] |= 1 << from;
        }

        let mut result = vec![0; n - 1];

        for subset in 3_u16..(1 << n) {
            if !subset.is_power_of_two() {
                let mut subgraph = graph;

                for neighbor in &mut subgraph[..n] {
                    *neighbor &= subset;
                }

                let node = subset.trailing_zeros() as _;
                let mut visited = 1_u16 << node;
                let candidate_max_distance = Self::dfs(&subgraph, &mut visited, node).0;

                if visited == subset {
                    result[usize::from(candidate_max_distance) - 1] += 1;
                }
            }
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1617](https://leetcode.cn/problems/count-subtrees-with-max-distance-between-cities/description/) · [LeetCode #1617](https://leetcode.com/problems/count-subtrees-with-max-distance-between-cities/description/)。
