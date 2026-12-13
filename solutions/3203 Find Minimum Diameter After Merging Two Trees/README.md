# [3203. 合并两棵树后的最小直径 (Find Minimum Diameter After Merging Two Trees)](https://leetcode.cn/problems/find-minimum-diameter-after-merging-two-trees/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`广度优先搜索`、`图`
>
> [力扣中文题面](https://leetcode.cn/problems/find-minimum-diameter-after-merging-two-trees/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-minimum-diameter-after-merging-two-trees/description/) | 源码：[JavaScript](./3203%20Find%20Minimum%20Diameter%20After%20Merging%20Two%20Trees.js) · [Go](./3203%20Find%20Minimum%20Diameter%20After%20Merging%20Two%20Trees.go) · [Rust](./3203%20Find%20Minimum%20Diameter%20After%20Merging%20Two%20Trees.rs)

## 题目描述

<p>给你两棵 <strong>无向</strong>&nbsp;树，分别有&nbsp;<code>n</code> 和&nbsp;<code>m</code>&nbsp;个节点，节点编号分别为&nbsp;<code>0</code>&nbsp;到&nbsp;<code>n - 1</code>&nbsp;和&nbsp;<code>0</code>&nbsp;到&nbsp;<code>m - 1</code>&nbsp;。给你两个二维整数数组&nbsp;<code>edges1</code> 和&nbsp;<code>edges2</code>&nbsp;，长度分别为&nbsp;<code>n - 1</code> 和&nbsp;<code>m - 1</code>&nbsp;，其中&nbsp;<code>edges1[i] = [a<sub>i</sub>, b<sub>i</sub>]</code>&nbsp;表示在第一棵树中节点&nbsp;<code>a<sub>i</sub></code> 和&nbsp;<code>b<sub>i</sub></code>&nbsp;之间有一条边，<code>edges2[i] = [u<sub>i</sub>, v<sub>i</sub>]</code>&nbsp;表示在第二棵树中节点&nbsp;<code>u<sub>i</sub></code> 和&nbsp;<code>v<sub>i</sub></code>&nbsp;之间有一条边。</p>

<p>你必须在第一棵树和第二棵树中分别选一个节点，并用一条边连接它们。</p>

<p>请你返回添加边后得到的树中，<strong>最小直径</strong>&nbsp;为多少。</p>

<p>一棵树的 <strong>直径</strong>&nbsp;指的是树中任意两个节点之间的最长路径长度。</p>

<p>&nbsp;</p>

<p><b>示例 1：</b><img alt="" src="./images/example11-transformed.png" style="width: 1000px; height: 494px;" /></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>edges1 = [[0,1],[0,2],[0,3]], edges2 = [[0,1]]</span></p>

<p><span class="example-io"><b>输出：</b>3</span></p>

<p><strong>解释：</strong></p>

<p>将第一棵树中的节点 0 与第二棵树中的任意节点连接，得到一棵直径为 3 的树。</p>
</div>

<p><strong class="example">示例 2：<img alt="" src="./images/example211.png" style="width: 1000px; height: 492px;" /></strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>edges1 = [[0,1],[0,2],[0,3],[2,4],[2,5],[3,6],[2,7]], edges2 = [[0,1],[0,2],[0,3],[2,4],[2,5],[3,6],[2,7]]</span></p>

<p><span class="example-io"><b>输出：</b>5</span></p>

<p><strong>解释：</strong></p>

<p>将第一棵树中的节点 0 和第二棵树中的节点 0 连接，可以得到一棵直径为 5 的树。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n, m &lt;= 10<sup>5</sup></code></li>
	<li><code>edges1.length == n - 1</code></li>
	<li><code>edges2.length == m - 1</code></li>
	<li><code>edges1[i].length == edges2[i].length == 2</code></li>
	<li><code>edges1[i] = [a<sub>i</sub>, b<sub>i</sub>]</code></li>
	<li><code>0 &lt;= a<sub>i</sub>, b<sub>i</sub> &lt; n</code></li>
	<li><code>edges2[i] = [u<sub>i</sub>, v<sub>i</sub>]</code></li>
	<li><code>0 &lt;= u<sub>i</sub>, v<sub>i</sub> &lt; m</code></li>
	<li>输入保证&nbsp;<code>edges1</code> 和&nbsp;<code>edges2</code>&nbsp;分别表示一棵合法的树。</li>
</ul>

## 解题思路（中文）

### 方法一：两次 DFS

> **思考**
>
> 需要在两棵树之间加一条边，使新树直径最小。 $n,m\le 10^5$，若枚举连接端点再求直径，则次数为 $nm$ 量级，无法接受。
>
> 新直径只有两类：仍落在某一棵原树内，即 $\max(d_1,d_2)$；或穿过新边，此时最优是把两边的中心附近连起来，长度为两棵树半径之和再加 $1$。因此只要求出两棵树的直径。树上任取一点走最远到达 $a$，再从 $a$ 走最远到达 $b$， $a$ 到 $b$ 即为直径，两次 DFS 即可，总时间线性。

我们记 $d_1$ 和 $d_2$ 分别为两棵树的直径，那么合并后的树的直径有以下两种情况：

1. 合并后的树的直径为原始的一棵树的直径，即 $\max(d_1, d_2)$；
2. 合并后的树的直径经过原始的两棵树。我们分别计算原始的两棵树的半径 $r_1 = \lceil \frac{d_1}{2} \rceil$ 和 $r_2 = \lceil \frac{d_2}{2} \rceil$，那么合并后的树的直径为 $r_1 + r_2 + 1$。

我们取这两种情况的最大值即可。

在计算树的直径时，我们可以使用两次 DFS。首先我们任选一点出发，找到距离该点最远的点，记为 $a$。然后从点 $a$ 出发，找到距离点 $a$ 最远的点，记为 $b$。可以证明，点 $a$ 和点 $b$ 之间的路径即为树的直径。

时间复杂度 $O(n + m)$，空间复杂度 $O(n + m)$。其中 $n$ 和 $m$ 分别为两棵树的节点数。

## Solution Explanation (English)

### Solution 1: Two DFS Passes

> **Thinking**
>
> We must add one edge between two trees to minimize the new diameter. With $n,m\le 10^5$, trying every pair of endpoints and recomputing the diameter is $nm$ work and is not viable.
>
> The new diameter is one of two kinds: it stays inside an original tree, hence $\max(d_1,d_2)$; or it crosses the new edge, in which case the optimum joins points near the two centers and has length equal to the sum of the two radii plus one. It remains only to compute each diameter. From an arbitrary node walk to a farthest node $a$, then from $a$ to a farthest node $b$; the $a$– $b$ path is a diameter. Two DFS passes per tree are linear.

We denote $d_1$ and $d_2$ as the diameters of the two trees, respectively. Then, the diameter of the merged tree can be one of the following two cases:

1. The diameter of the merged tree is the diameter of one of the original trees, i.e., $\max(d_1, d_2)$;
2. The diameter of the merged tree passes through both of the original trees. We calculate the radii of the original two trees as $r_1 = \lceil \frac{d_1}{2} \rceil$ and $r_2 = \lceil \frac{d_2}{2} \rceil$, respectively. Then, the diameter of the merged tree is $r_1 + r_2 + 1$.

We take the maximum of these two cases.

When calculating the diameter of a tree, we can use two DFS passes. First, we arbitrarily select a node and start a DFS from this node to find the farthest node from it, denoted as node $a$. Then, we start another DFS from node $a$ to find the farthest node from node $a$, denoted as node $b$. It can be proven that the path between node $a$ and node $b$ is the diameter of the tree.

The time complexity is $O(n + m)$, and the space complexity is $O(n + m)$, where $n$ and $m$ are the number of nodes in the two trees, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入两棵树的边集 edges1, edges2"]) --> A["两次 DFS 求第一棵树直径 d1"]
    A --> B["两次 DFS 求第二棵树直径 d2"]
    B --> C["计算跨树最小连接直径 ceil(d1/2) + ceil(d2/2) + 1"]
    C --> D["与原直径 d1, d2 取三者最大值"]
    D --> Z(["返回合并后最小直径"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3203 Find Minimum Diameter After Merging Two Trees.js](./3203%20Find%20Minimum%20Diameter%20After%20Merging%20Two%20Trees.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-minimum-diameter-after-merging-two-trees/description/
 */

/**
 * @param {number[][]} edges1
 * @param {number[][]} edges2
 * @return {number}
 */
function minimumDiameterAfterMerge(edges1, edges2) {
    const d1 = treeDiameter(edges1);
    const d2 = treeDiameter(edges2);
    return Math.max(d1, d2, Math.ceil(d1 / 2) + Math.ceil(d2 / 2) + 1);
}
function treeDiameter(edges) {
    const n = edges.length + 1;
    const g = Array.from({
        length: n
    }, ()=>[]);
    for (const [a, b] of edges){
        g[a].push(b);
        g[b].push(a);
    }
    let [ans, a] = [
        0,
        0
    ];
    const dfs = (i, fa, t)=>{
        for (const j of g[i]){
            if (j !== fa) {
                dfs(j, i, t + 1);
            }
        }
        if (ans < t) {
            ans = t;
            a = i;
        }
    };
    dfs(0, -1, 0);
    dfs(a, -1, 0);
    return ans;
}
```

### Go

> 源码：[3203 Find Minimum Diameter After Merging Two Trees.go](./3203%20Find%20Minimum%20Diameter%20After%20Merging%20Two%20Trees.go)

```go
// @desc see:https://leetcode.com/problems/find-minimum-diameter-after-merging-two-trees/description/

func minimumDiameterAfterMerge(edges1 [][]int, edges2 [][]int) int {
	d1 := treeDiameter(edges1)
	d2 := treeDiameter(edges2)
	return max(d1, d2, (d1+1)/2+(d2+1)/2+1)
}

func treeDiameter(edges [][]int) (ans int) {
	n := len(edges) + 1
	g := make([][]int, n)
	for _, e := range edges {
		a, b := e[0], e[1]
		g[a] = append(g[a], b)
		g[b] = append(g[b], a)
	}
	a := 0
	var dfs func(i, fa, t int)
	dfs = func(i, fa, t int) {
		for _, j := range g[i] {
			if j != fa {
				dfs(j, i, t+1)
			}
		}
		if ans < t {
			ans = t
			a = i
		}
	}
	dfs(0, -1, 0)
	dfs(a, -1, 0)
	return
}
```

### Rust

> 源码：[3203 Find Minimum Diameter After Merging Two Trees.rs](./3203%20Find%20Minimum%20Diameter%20After%20Merging%20Two%20Trees.rs)

```rust
// @desc see:https://leetcode.com/problems/find-minimum-diameter-after-merging-two-trees/description/

impl Solution {
    pub fn minimum_diameter_after_merge(edges1: Vec<Vec<i32>>, edges2: Vec<Vec<i32>>) -> i32 {
        let d1 = Self::tree_diameter(&edges1);
        let d2 = Self::tree_diameter(&edges2);
        d1.max(d2).max((d1 + 1) / 2 + (d2 + 1) / 2 + 1)
    }

    fn tree_diameter(edges: &Vec<Vec<i32>>) -> i32 {
        let n = edges.len() + 1;
        let mut g = vec![vec![]; n];
        for e in edges {
            let a = e[0] as usize;
            let b = e[1] as usize;
            g[a].push(b);
            g[b].push(a);
        }
        let mut ans = 0;
        let mut a = 0;
        fn dfs(g: &Vec<Vec<usize>>, i: usize, fa: isize, t: i32, ans: &mut i32, a: &mut usize) {
            for &j in &g[i] {
                if j as isize != fa {
                    dfs(g, j, i as isize, t + 1, ans, a);
                }
            }
            if *ans < t {
                *ans = t;
                *a = i;
            }
        }
        dfs(&g, 0, -1, 0, &mut ans, &mut a);
        dfs(&g, a, -1, 0, &mut ans, &mut a);
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3203](https://leetcode.cn/problems/find-minimum-diameter-after-merging-two-trees/description/) · [LeetCode #3203](https://leetcode.com/problems/find-minimum-diameter-after-merging-two-trees/description/)。
