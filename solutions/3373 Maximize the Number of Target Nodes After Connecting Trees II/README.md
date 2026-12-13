# [3373. 连接两棵树后最大目标节点数目 II (Maximize the Number of Target Nodes After Connecting Trees II)](https://leetcode.cn/problems/maximize-the-number-of-target-nodes-after-connecting-trees-ii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`广度优先搜索`
>
> [力扣中文题面](https://leetcode.cn/problems/maximize-the-number-of-target-nodes-after-connecting-trees-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximize-the-number-of-target-nodes-after-connecting-trees-ii/description/) | 源码：[JavaScript](./3373%20Maximize%20the%20Number%20of%20Target%20Nodes%20After%20Connecting%20Trees%20II.js) · [Go](./3373%20Maximize%20the%20Number%20of%20Target%20Nodes%20After%20Connecting%20Trees%20II.go) · [Rust](./3373%20Maximize%20the%20Number%20of%20Target%20Nodes%20After%20Connecting%20Trees%20II.rs)

## 题目描述

<p>有两棵 <strong>无向</strong>&nbsp;树，分别有&nbsp;<code>n</code> 和&nbsp;<code>m</code>&nbsp;个树节点。两棵树中的节点编号分别为<code>[0, n - 1]</code> 和&nbsp;<code>[0, m - 1]</code>&nbsp;中的整数。</p>

<p>给你两个二维整数&nbsp;<code>edges1</code> 和&nbsp;<code>edges2</code>&nbsp;，长度分别为&nbsp;<code>n - 1</code> 和&nbsp;<code>m - 1</code>&nbsp;，其中&nbsp;<code>edges1[i] = [a<sub>i</sub>, b<sub>i</sub>]</code>&nbsp;表示第一棵树中节点&nbsp;<code>a<sub>i</sub></code> 和&nbsp;<code>b<sub>i</sub></code>&nbsp;之间有一条边，<code>edges2[i] = [u<sub>i</sub>, v<sub>i</sub>]</code>&nbsp;表示第二棵树中节点&nbsp;<code>u<sub>i</sub></code> 和&nbsp;<code>v<sub>i</sub></code>&nbsp;之间有一条边。</p>

<p>如果节点 <code>u</code>&nbsp;和节点 <code>v</code>&nbsp;之间路径的边数是偶数，那么我们称节点 <code>u</code>&nbsp;是节点 <code>v</code>&nbsp;的 <strong>目标节点</strong>&nbsp;。<strong>注意</strong>&nbsp;，一个节点一定是它自己的 <strong>目标节点</strong>&nbsp;。</p>

<p>请你返回一个长度为&nbsp;<code>n</code> 的整数数组&nbsp;<code>answer</code>&nbsp;，<code>answer[i]</code>&nbsp;表示将第一棵树中的一个节点与第二棵树中的一个节点连接一条边后，第一棵树中节点 <code>i</code>&nbsp;的 <strong>目标节点</strong>&nbsp;数目的 <strong>最大值</strong>&nbsp;。</p>

<p><strong>注意</strong>&nbsp;，每个查询相互独立。意味着进行下一次查询之前，你需要先把刚添加的边给删掉。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>edges1 = [[0,1],[0,2],[2,3],[2,4]], edges2 = [[0,1],[0,2],[0,3],[2,7],[1,4],[4,5],[4,6]]</span></p>

<p><span class="example-io"><b>输出：</b>[8,7,7,8,8]</span></p>

<p><b>解释：</b></p>

<ul>
	<li>对于&nbsp;<code>i = 0</code>&nbsp;，连接第一棵树中的节点 0 和第二棵树中的节点 0 。</li>
	<li>对于&nbsp;<code>i = 1</code>&nbsp;，连接第一棵树中的节点 1 和第二棵树中的节点 4&nbsp;。</li>
	<li>对于&nbsp;<code>i = 2</code>&nbsp;，连接第一棵树中的节点 2 和第二棵树中的节点 7&nbsp;。</li>
	<li>对于&nbsp;<code>i = 3</code>&nbsp;，连接第一棵树中的节点 3 和第二棵树中的节点 0&nbsp;。</li>
	<li>对于&nbsp;<code>i = 4</code>&nbsp;，连接第一棵树中的节点 4&nbsp;和第二棵树中的节点 4 。</li>
</ul>

<p><img alt="" src="./images/3982-1.png" style="width: 600px; height: 169px;" /></p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>edges1 = [[0,1],[0,2],[0,3],[0,4]], edges2 = [[0,1],[1,2],[2,3]]</span></p>

<p><span class="example-io"><b>输出：</b>[3,6,6,6,6]</span></p>

<p><b>解释：</b></p>

<p>对于每个&nbsp;<code>i</code>&nbsp;，连接第一棵树中的节点&nbsp;<code>i</code>&nbsp;和第二棵树中的任意一个节点。</p>
<img alt="" src="./images/3928-2.png" style="height: 281px; width: 500px;" /></div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= n, m &lt;= 10<sup>5</sup></code></li>
	<li><code>edges1.length == n - 1</code></li>
	<li><code>edges2.length == m - 1</code></li>
	<li><code>edges1[i].length == edges2[i].length == 2</code></li>
	<li><code>edges1[i] = [a<sub>i</sub>, b<sub>i</sub>]</code></li>
	<li><code>0 &lt;= a<sub>i</sub>, b<sub>i</sub> &lt; n</code></li>
	<li><code>edges2[i] = [u<sub>i</sub>, v<sub>i</sub>]</code></li>
	<li><code>0 &lt;= u<sub>i</sub>, v<sub>i</sub> &lt; m</code></li>
	<li>输入保证&nbsp;<code>edges1</code>&nbsp;和&nbsp;<code>edges2</code>&nbsp;都表示合法的树。</li>
</ul>

## 解题思路（中文）

### 方法一：DFS

> **思考**
>
> 与 I 相比 $k$ 固定为按奇偶计数，且 $n,m \le 10^5$，不能再对每个点 DFS。
>
> 目标节点是与 $i$ 同色（深度奇偶相同）的点，再加上第二棵树中较大的那一色。树是二分的，两次染色即可得到两色规模。
>
> 第一棵每个点的答案为 $\textit{cnt1}[\textit{c1}[i]]$ 加上第二棵两色的最大值。

节点 $i$ 的目标节点数可以分成两部分计算：

- 第一棵树中与节点 $i$ 的深度奇偶性相同的节点数；
- 第二棵树中深度奇偶性相同的节点数的最大值。

我们先通过深度优先搜索，计算出第二棵树中深度奇偶性相同的节点数，记为 $\textit{cnt2}$，然后再计算第一棵树中与节点 $i$ 的深度奇偶性相同的节点数，记为 $\textit{cnt1}$，那么节点 $i$ 的目标节点数就是 $\max(\textit{cnt2}) + \textit{cnt1}$。

时间复杂度 $O(n + m)$，空间复杂度 $O(n + m)$。其中 $n$ 和 $m$ 分别是第一棵树和第二棵树的节点数。

## Solution Explanation (English)

### Solution 1: DFS

> **Thinking**
>
> Unlike part I, distance is replaced by parity and $n,m \le 10^5$, so per-node DFS is too slow.
>
> Targets are nodes of the same color as $i$, plus the larger color class of the second tree. A tree is bipartite, so two colorings yield both class sizes.
>
> The answer at $i$ is $\textit{cnt1}[\textit{c1}[i]]$ plus the larger class of the second tree.

The number of target nodes for node $i$ can be divided into two parts:

- The number of nodes in the first tree with the same depth parity as node $i$.
- The maximum number of nodes in the second tree with the same depth parity.

First, we use Depth-First Search (DFS) to calculate the number of nodes in the second tree with the same depth parity, denoted as $\textit{cnt2}$. Then, we calculate the number of nodes in the first tree with the same depth parity as node $i$, denoted as $\textit{cnt1}$. Therefore, the number of target nodes for node $i$ is $\max(\textit{cnt2}) + \textit{cnt1}$.

The time complexity is $O(n + m)$, and the space complexity is $O(n + m)$, where $n$ and $m$ are the number of nodes in the first and second trees, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入两棵树 edges1 与 edges2"]) --> A["DFS 黑白染色树 1，统计颜色计数 cnt1"]
    A --> B["DFS 黑白染色树 2，统计颜色计数 cnt2"]
    B --> C["取树 2 较大色块规模 mx = max(cnt2)"]
    C --> D["遍历树 1 的每个节点 i"]
    D --> E["计算 ans[i] = cnt1[color[i]] + mx"]
    E --> Z(["返回结果数组 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3373 Maximize the Number of Target Nodes After Connecting Trees II.js](./3373%20Maximize%20the%20Number%20of%20Target%20Nodes%20After%20Connecting%20Trees%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximize-the-number-of-target-nodes-after-connecting-trees-ii/description/
 */

/**
 * @param {number[][]} edges1
 * @param {number[][]} edges2
 * @return {number[]}
 */
function maxTargetNodes(edges1, edges2) {
    const g1 = build(edges1);
    const g2 = build(edges2);
    const [n, m] = [
        g1.length,
        g2.length
    ];
    const c1 = Array(n).fill(0);
    const c2 = Array(m).fill(0);
    const cnt1 = [
        0,
        0
    ];
    const cnt2 = [
        0,
        0
    ];
    dfs(g2, 0, -1, c2, 0, cnt2);
    dfs(g1, 0, -1, c1, 0, cnt1);
    const t = Math.max(...cnt2);
    const ans = Array(n);
    for(let i = 0; i < n; i++){
        ans[i] = t + cnt1[c1[i]];
    }
    return ans;
}
function build(edges) {
    const n = edges.length + 1;
    const g = Array.from({
        length: n
    }, ()=>[]);
    for (const [a, b] of edges){
        g[a].push(b);
        g[b].push(a);
    }
    return g;
}
function dfs(g, a, fa, c, d, cnt) {
    c[a] = d;
    cnt[d]++;
    for (const b of g[a]){
        if (b !== fa) {
            dfs(g, b, a, c, d ^ 1, cnt);
        }
    }
}
```

### Go

> 源码：[3373 Maximize the Number of Target Nodes After Connecting Trees II.go](./3373%20Maximize%20the%20Number%20of%20Target%20Nodes%20After%20Connecting%20Trees%20II.go)

```go
// @desc see:https://leetcode.com/problems/maximize-the-number-of-target-nodes-after-connecting-trees-ii/description/

func maxTargetNodes(edges1 [][]int, edges2 [][]int) []int {
	g1 := build(edges1)
	g2 := build(edges2)
	n, m := len(g1), len(g2)
	c1 := make([]int, n)
	c2 := make([]int, m)
	cnt1 := make([]int, 2)
	cnt2 := make([]int, 2)

	dfs(g2, 0, -1, c2, 0, cnt2)
	dfs(g1, 0, -1, c1, 0, cnt1)

	t := max(cnt2[0], cnt2[1])
	ans := make([]int, n)
	for i := 0; i < n; i++ {
		ans[i] = t + cnt1[c1[i]]
	}
	return ans
}

func build(edges [][]int) [][]int {
	n := len(edges) + 1
	g := make([][]int, n)
	for _, e := range edges {
		a, b := e[0], e[1]
		g[a] = append(g[a], b)
		g[b] = append(g[b], a)
	}
	return g
}

func dfs(g [][]int, a, fa int, c []int, d int, cnt []int) {
	c[a] = d
	cnt[d]++
	for _, b := range g[a] {
		if b != fa {
			dfs(g, b, a, c, d^1, cnt)
		}
	}
}
```

### Rust

> 源码：[3373 Maximize the Number of Target Nodes After Connecting Trees II.rs](./3373%20Maximize%20the%20Number%20of%20Target%20Nodes%20After%20Connecting%20Trees%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/maximize-the-number-of-target-nodes-after-connecting-trees-ii/description/

impl Solution {
    pub fn max_target_nodes(edges1: Vec<Vec<i32>>, edges2: Vec<Vec<i32>>) -> Vec<i32> {
        fn build(edges: &Vec<Vec<i32>>) -> Vec<Vec<i32>> {
            let n = edges.len() + 1;
            let mut g = vec![vec![]; n];
            for e in edges {
                let a = e[0] as usize;
                let b = e[1] as usize;
                g[a].push(b as i32);
                g[b].push(a as i32);
            }
            g
        }

        fn dfs(g: &Vec<Vec<i32>>, a: usize, fa: i32, c: &mut Vec<i32>, d: i32, cnt: &mut Vec<i32>) {
            c[a] = d;
            cnt[d as usize] += 1;
            for &b in &g[a] {
                if b != fa {
                    dfs(g, b as usize, a as i32, c, d ^ 1, cnt);
                }
            }
        }

        let g1 = build(&edges1);
        let g2 = build(&edges2);
        let n = g1.len();
        let m = g2.len();

        let mut c1 = vec![0; n];
        let mut c2 = vec![0; m];
        let mut cnt1 = vec![0; 2];
        let mut cnt2 = vec![0; 2];

        dfs(&g2, 0, -1, &mut c2, 0, &mut cnt2);
        dfs(&g1, 0, -1, &mut c1, 0, &mut cnt1);

        let t = cnt2[0].max(cnt2[1]);
        let mut ans = vec![0; n];
        for i in 0..n {
            ans[i] = t + cnt1[c1[i] as usize];
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3373](https://leetcode.cn/problems/maximize-the-number-of-target-nodes-after-connecting-trees-ii/description/) · [LeetCode #3373](https://leetcode.com/problems/maximize-the-number-of-target-nodes-after-connecting-trees-ii/description/)。
