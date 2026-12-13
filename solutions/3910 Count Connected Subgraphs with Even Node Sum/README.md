# [3910. 统计节点和为偶数的连通子图 (Count Connected Subgraphs with Even Node Sum)](https://leetcode.cn/problems/count-connected-subgraphs-with-even-node-sum/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`位运算`、`深度优先搜索`、`广度优先搜索`、`并查集`、`图`、`数组`、`枚举`
>
> [力扣中文题面](https://leetcode.cn/problems/count-connected-subgraphs-with-even-node-sum/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-connected-subgraphs-with-even-node-sum/description/) | 源码：[JavaScript](./3910%20Count%20Connected%20Subgraphs%20with%20Even%20Node%20Sum.js) · [Go](./3910%20Count%20Connected%20Subgraphs%20with%20Even%20Node%20Sum.go) · [Rust](./3910%20Count%20Connected%20Subgraphs%20with%20Even%20Node%20Sum.rs)

## 题目描述

<p>给你一个无向图，有 <code>n</code> 个节点，编号从 0 到 <code>n - 1</code>。节点 <code>i</code> 的 <strong>值</strong> 为 <code>nums[i]</code>，可以是 0 或 1。图的边由一个二维数组 <code>edges</code> 给出，其中 <code>edges[i] = [u<sub>i</sub>, v<sub>i</sub>]</code> 表示节点 <code>u<sub>i</sub></code> 和节点 <code>v<sub>i</sub></code> 之间的一条边。</p>

<p>对于图中节点的 <strong>非空子集</strong> <code>s</code>，我们考虑由 <code>s</code> 生成的 <strong>诱导子图</strong> 如下：</p>

<ul>
	<li>我们只保留 <code>s</code> 中的节点。</li>
	<li>我们只保留两个端点都在 <code>s</code> 中的边。</li>
</ul>

<p>返回一个整数，表示图中满足以下条件的节点的 <strong>非空</strong> 子集 <code>s</code> 的数量：</p>

<ul>
	<li><code>s</code> 的 <strong>诱导子图</strong> 是 <strong>连通的</strong>。</li>
	<li><code>s</code> 中节点 <strong>值</strong> 的 <strong>总和</strong> 是 <strong>偶数</strong>。</li>
</ul>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,0,1], edges = [[0,1],[1,2]]</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<table style="border: 1px solid black;">
	<thead>
		<tr>
			<th style="border: 1px solid black;"><code>s</code></th>
			<th style="border: 1px solid black;">是否连通？</th>
			<th style="border: 1px solid black;">节点值总和</th>
			<th style="border: 1px solid black;">和是否为偶数？</th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td style="border: 1px solid black;"><code>[0]</code></td>
			<td style="border: 1px solid black;">是</td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">否</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;"><code>[1]</code></td>
			<td style="border: 1px solid black;">是</td>
			<td style="border: 1px solid black;">0</td>
			<td style="border: 1px solid black;">是</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;"><code>[2]</code></td>
			<td style="border: 1px solid black;">是</td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">否</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;"><code>[0,1]</code></td>
			<td style="border: 1px solid black;">是</td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">否</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;"><code>[0,2]</code></td>
			<td style="border: 1px solid black;">否，节点 0 和节点 2 不连通。</td>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">否</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;"><code>[1,2]</code></td>
			<td style="border: 1px solid black;">是</td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">否</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;"><code>[0,1,2]</code></td>
			<td style="border: 1px solid black;">是</td>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">是</td>
		</tr>
	</tbody>
</table>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1], edges = []</span></p>

<p><strong>输出：</strong> <span class="example-io">0</span></p>

<p><strong>解释：</strong></p>

<table style="border: 1px solid black;">
	<thead>
		<tr>
			<th style="border: 1px solid black;"><code>s</code></th>
			<th style="border: 1px solid black;">是否连通？</th>
			<th style="border: 1px solid black;">节点值总和</th>
			<th style="border: 1px solid black;">和是否为偶数？</th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td style="border: 1px solid black;"><code>[0]</code></td>
			<td style="border: 1px solid black;">是</td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">否</td>
		</tr>
	</tbody>
</table>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n == nums.length &lt;= 13</code></li>
	<li><code>nums[i]</code> 是 0 或 1。</li>
	<li><code>0 &lt;= edges.length &lt;= n * (n - 1) / 2</code></li>
	<li><code>edges[i] = [u<sub>i</sub>, v<sub>i</sub>]</code></li>
	<li><code>0 &lt;= u<sub>i</sub> &lt; v<sub>i</sub> &lt; n</code></li>
	<li>所有边都是 <strong>互不相同</strong> 的。</li>
</ul>

## 解题思路（中文）

### 方法一：二进制枚举 + DFS

> **思考**
>
> 连通诱导子图的数量在一般图上难以直接计数，但 $n\le 13$，全部非空子集只有 $2^n-1\le 8191$ 个，可以逐个检验。
>
> 先按位权和筛掉奇数和；对偶数和子集，用位掩码 $\textit{vis}$ 标记「不在子集中」的点，再从子集中任一点 DFS，只在子集内走边。若最终 $\textit{vis}$ 填满全部 $n$ 位，则诱导子图连通。
>
> 邻接表保证 DFS 为 $O(n+m)$，总时间 $O(2^n(n+m))$。

我们注意到，题目中节点的数量不超过 $13$，因此我们可以枚举节点的所有非空子集 $s$，对于每个子集，我们可以计算出其节点值的总和，并判断其诱导子图是否连通。

具体地，我们可以使用一个整数 $\textit{sub}$ 来表示子集 $s$，其中 $\textit{sub}$ 的第 $i$ 位为 $1$ 表示节点 $i$ 在子集中，为 $0$ 表示节点 $i$ 不在子集中。对于每个子集，我们首先计算出其节点值的总和，如果总和为奇数，则跳过该子集；否则，我们使用 DFS 来判断其诱导子图是否连通。我们可以使用一个整数 $\textit{vis}$ 来表示已经访问过的节点，初始时 $\textit{vis}$ 的第 $i$ 位为 $1$ 表示节点 $i$ 不在子集中，为 $0$ 表示节点 $i$ 在子集中。我们从子集 $s$ 中的任意一个节点开始 DFS，访问其所有相邻节点，并将访问过的节点在 $\textit{vis}$ 中标记为 $1$。最后，如果 $\textit{vis}$ 的所有位都为 $1$，则说明子集 $s$ 的诱导子图是连通的，我们将答案加 $1$。

时间复杂度 $O(2^n(n + m))$，空间复杂度 $O(n + m)$。其中 $n$ 和 $m$ 分别是节点数和边数。

## Solution Explanation (English)

### Solution 1: Bitmask Enumeration + DFS

> **Thinking**
>
> Counting connected induced subgraphs is hard in general, but $n\le 13$ leaves only $2^n-1\le 8191$ nonempty subsets, which we can test one by one.
>
> Drop odd node-sums first. For an even subset, mark nodes outside it in a bitmask $\textit{vis}$, then DFS from any included vertex, staying inside the subset. If $\textit{vis}$ ends with all $n$ bits set, the induced subgraph is connected.
>
> Adjacency lists keep each DFS $O(n+m)$, so the total is $O(2^n(n+m))$.

Notice that the number of nodes in the problem does not exceed $13$, so we can enumerate all non-empty subsets $s$ of nodes. For each subset, we calculate the total sum of node values and check whether its induced subgraph is connected.

Specifically, we can use an integer $\textit{sub}$ to represent the subset $s$, where the $i$-th bit of $\textit{sub}$ is $1$ if node $i$ is in the subset, and $0$ otherwise. For each subset, we first compute the sum of its node values. If the sum is odd, we skip this subset; otherwise, we use DFS to check whether the induced subgraph is connected. We can use an integer $\textit{vis}$ to represent the visited nodes: initially, the $i$-th bit of $\textit{vis}$ is $1$ if node $i$ is not in the subset, and $0$ if node $i$ is in the subset. We start DFS from any node in subset $s$, visit all its adjacent nodes, and mark visited nodes in $\textit{vis}$ as $1$. Finally, if all bits in $\textit{vis}$ are $1$, it means the induced subgraph of subset $s$ is connected, so we increment the answer by $1$.

The time complexity is $O(2^n(n + m))$, and the space complexity is $O(n + m)$, where $n$ and $m$ are the number of nodes and edges, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入点权 nums 与边集 edges"]) --> A["建立图邻接表 g，枚举 1 到 2^n - 1 的点集掩码 mask"]
    A --> B{"mask 对应子集点权和为偶数?"}
    B -->|"否"| A
    B -->|"是"| C["将非子集点预标记为已访问，从子集任一点起在 mask 内 DFS"]
    C --> D{"DFS 结束后所有 n 个节点均已标记访问?"}
    D -->|"是"| E["诱导子图连通，答案 ans 加 1"]
    D -->|"否"| A
    E --> A
    A -->|"所有子集枚举完"| Z(["返回满足条件的连通子图数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3910 Count Connected Subgraphs with Even Node Sum.js](./3910%20Count%20Connected%20Subgraphs%20with%20Even%20Node%20Sum.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-connected-subgraphs-with-even-node-sum/description/
 */

/**
 * @param {number[]} nums
 * @param {number[][]} edges
 * @return {number}
 */
function evenSumSubgraphs(nums, edges) {
    const n = nums.length;
    const g = Array.from({
        length: n
    }, ()=>[]);
    for (const [u, v] of edges){
        g[u].push(v);
        g[v].push(u);
    }
    const m = (1 << n) - 1;
    let ans = 0;
    let vis = 0;
    const dfs = (u)=>{
        vis |= 1 << u;
        for (const v of g[u]){
            if ((vis >> v & 1) === 0) {
                dfs(v);
            }
        }
    };
    for(let sub = 1; sub <= m; sub++){
        let s = 0;
        for(let i = 0; i < n; i++){
            if (sub >> i & 1) {
                s += nums[i];
            }
        }
        if (s % 2 !== 0) {
            continue;
        }
        vis = m ^ sub;
        dfs(sub.toString(2).length - 1);
        if (vis === m) {
            ans++;
        }
    }
    return ans;
}
```

### Go

> 源码：[3910 Count Connected Subgraphs with Even Node Sum.go](./3910%20Count%20Connected%20Subgraphs%20with%20Even%20Node%20Sum.go)

```go
// @desc see:https://leetcode.com/problems/count-connected-subgraphs-with-even-node-sum/description/

func evenSumSubgraphs(nums []int, edges [][]int) int {
	n := len(nums)
	g := make([][]int, n)
	for _, e := range edges {
		g[e[0]] = append(g[e[0]], e[1])
		g[e[1]] = append(g[e[1]], e[0])
	}
	m := (1 << n) - 1
	ans := 0
	var vis int

	var dfs func(int)
	dfs = func(u int) {
		vis |= 1 << u
		for _, v := range g[u] {
			if (vis >> v & 1) == 0 {
				dfs(v)
			}
		}
	}

	for sub := 1; sub <= m; sub++ {
		s := 0
		for i := 0; i < n; i++ {
			if sub>>i&1 == 1 {
				s += nums[i]
			}
		}
		if s%2 != 0 {
			continue
		}
		vis = m ^ sub
		dfs(bits.Len(uint(sub)) - 1)
		if vis == m {
			ans++
		}
	}
	return ans
}
```

### Rust

> 源码：[3910 Count Connected Subgraphs with Even Node Sum.rs](./3910%20Count%20Connected%20Subgraphs%20with%20Even%20Node%20Sum.rs)

```rust
// @desc see:https://leetcode.com/problems/count-connected-subgraphs-with-even-node-sum/description/

impl Solution {
    pub fn even_sum_subgraphs(nums: Vec<i32>, edges: Vec<Vec<i32>>) -> i32 {
        let n = nums.len();
        let mut g = vec![0usize; n];
        for e in edges {
            let u = e[0] as usize;
            let v = e[1] as usize;
            g[u] |= 1 << v;
            g[v] |= 1 << u;
        }

        fn dfs(u: usize, g: &[usize], vis: &mut usize) {
            *vis |= 1 << u;
            let mut rem = g[u] & !*vis;
            while rem != 0 {
                let v = rem.trailing_zeros() as usize;
                if (*vis >> v) & 1 == 0 {
                    dfs(v, g, vis);
                }
                rem &= rem - 1;
            }
        }

        let m = (1usize << n) - 1;
        let mut ans = 0;
        for sub in 1..=m {
            let mut s = 0_i64;
            for i in 0..n {
                if (sub >> i) & 1 == 1 {
                    s += nums[i] as i64;
                }
            }
            if s % 2 != 0 {
                continue;
            }
            let mut vis = m ^ sub;
            let start = sub.trailing_zeros() as usize;
            dfs(start, &g, &mut vis);
            if vis == m {
                ans += 1;
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3910](https://leetcode.cn/problems/count-connected-subgraphs-with-even-node-sum/description/) · [LeetCode #3910](https://leetcode.com/problems/count-connected-subgraphs-with-even-node-sum/description/)。
