# [2101. 引爆最多的炸弹 (Detonate the Maximum Bombs)](https://leetcode.cn/problems/detonate-the-maximum-bombs/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`深度优先搜索`、`广度优先搜索`、`图`、`几何`、`数组`、`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/detonate-the-maximum-bombs/description/) · [LeetCode 英文题面](https://leetcode.com/problems/detonate-the-maximum-bombs/description/) | 源码：[JavaScript](./2101%20Detonate%20the%20Maximum%20Bombs.js) · [Go](./2101%20Detonate%20the%20Maximum%20Bombs.go) · [Rust](./2101%20Detonate%20the%20Maximum%20Bombs.rs)

## 题目描述

<p>给你一个炸弹列表。一个炸弹的 <strong>爆炸范围</strong>&nbsp;定义为以炸弹为圆心的一个圆。</p>

<p>炸弹用一个下标从 <strong>0</strong>&nbsp;开始的二维整数数组&nbsp;<code>bombs</code>&nbsp;表示，其中&nbsp;<code>bombs[i] = [x<sub>i</sub>, y<sub>i</sub>, r<sub>i</sub>]</code>&nbsp;。<code>x<sub>i</sub></code> 和&nbsp;<code>y<sub>i</sub></code>&nbsp;表示第 <code>i</code>&nbsp;个炸弹的 X 和 Y 坐标，<code>r<sub>i</sub></code>&nbsp;表示爆炸范围的 <strong>半径</strong>&nbsp;。</p>

<p>你需要选择引爆 <strong>一个&nbsp;</strong>炸弹。当这个炸弹被引爆时，<strong>所有</strong> 在它爆炸范围内的炸弹都会被引爆，这些炸弹会进一步将它们爆炸范围内的其他炸弹引爆。</p>

<p>给你数组&nbsp;<code>bombs</code>&nbsp;，请你返回在引爆&nbsp;<strong>一个</strong>&nbsp;炸弹的前提下，<strong>最多</strong>&nbsp;能引爆的炸弹数目。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/desmos-eg-3.png" style="width: 300px; height: 300px;"></p>

<pre><b>输入：</b>bombs = [[2,1,3],[6,1,4]]
<b>输出：</b>2
<strong>解释：</strong>
上图展示了 2 个炸弹的位置和爆炸范围。
如果我们引爆左边的炸弹，右边的炸弹不会被影响。
但如果我们引爆右边的炸弹，两个炸弹都会爆炸。
所以最多能引爆的炸弹数目是 max(1, 2) = 2 。
</pre>

<p><strong>示例 2：</strong></p>

<p><img alt="" src="./images/desmos-eg-2.png" style="width: 300px; height: 300px;"></p>

<pre><b>输入：</b>bombs = [[1,1,5],[10,10,5]]
<b>输出：</b>1
<strong>解释：
</strong>引爆任意一个炸弹都不会引爆另一个炸弹。所以最多能引爆的炸弹数目为 1 。
</pre>

<p><strong>示例 3：</strong></p>

<p><img alt="" src="./images/desmos-eg1.png" style="width: 300px; height: 300px;"></p>

<pre><b>输入：</b>bombs = [[1,2,3],[2,3,1],[3,4,2],[4,5,3],[5,6,4]]
<b>输出：</b>5
<strong>解释：</strong>
最佳引爆炸弹为炸弹 0 ，因为：
- 炸弹 0 引爆炸弹 1 和 2 。红色圆表示炸弹 0 的爆炸范围。
- 炸弹 2 引爆炸弹 3 。蓝色圆表示炸弹 2 的爆炸范围。
- 炸弹 3 引爆炸弹 4 。绿色圆表示炸弹 3 的爆炸范围。
所以总共有 5 个炸弹被引爆。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= bombs.length&nbsp;&lt;= 100</code></li>
	<li><code>bombs[i].length == 3</code></li>
	<li><code>1 &lt;= x<sub>i</sub>, y<sub>i</sub>, r<sub>i</sub> &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：BFS

> **思考**
>
> 一次引爆会沿「落在爆炸半径内」的关系连锁下去，需要求从某一枚炸弹出发可达的炸弹数最大值。若把每对炸弹都当作无向关系处理，则会漏掉半径不同所造成的单向可达；若每次引爆都重新扫描全部炸弹，重复计算过多。
>
> $n\le 100$，预先对每对炸弹用距离与半径建有向图 $g$ 只需 $O(n^2)$。从图上任意一点出发的连锁引爆即为有向图上的可达点集，用 BFS 即可在 $O(n^2)$ 内求出。
>
> 为此先枚举有序对建边，再以每一枚炸弹为起点做 BFS；一旦某次搜索覆盖全部 $n$ 枚即可提前返回。

我们定义一个长度为 $n$ 的数组 $g$，其中 $g[i]$ 表示炸弹 $i$ 的爆炸范围内可以引爆的所有炸弹的下标。

然后，我们遍历所有炸弹，对于两个炸弹 $(x_1, y_1, r_1)$ 和 $(x_2, y_2, r_2)$，我们计算它们之间的距离 $\textit{dist} = \sqrt{(x_1 - x_2)^2 + (y_1 - y_2)^2}$。如果 $\textit{dist} \leq r_1$，那么炸弹 $i$ 的爆炸范围内可以引爆炸弹 $j$，我们就将 $j$ 添加到 $g[i]$ 中。如果 $\textit{dist} \leq r_2$，那么炸弹 $j$ 的爆炸范围内可以引爆炸弹 $i$，我们就将 $i$ 添加到 $g[j]$ 中。

接下来，我们遍历所有炸弹，对于每个炸弹 $k$，我们使用广度优先搜索计算炸弹 $k$ 的爆炸范围内可以引爆的所有炸弹的下标，并记录下来。如果这些炸弹的数量等于 $n$，那么我们就可以引爆所有炸弹，直接返回 $n$。否则，我们记录下来这些炸弹的数量，并返回最大值。

时间复杂度 $O(n^3)$，空间复杂度 $O(n^2)$。其中 $n$ 为炸弹的数量。

## Solution Explanation (English)

### Solution 1: BFS

> **Thinking**
>
> Detonation propagates along the “inside radius” relation, so we need the largest reachable set starting from one bomb. Treating the relation as undirected would miss one-way reachability when radii differ; rescanning all bombs on every detonation repeats the same distance work.
>
> With $n\le 100$, building a directed graph $g$ from every pair costs $O(n^2)$. A chain detonation is then a reachability search, which BFS solves in $O(n^2)$ per source.
>
> We therefore add edges by pairwise distance checks, then BFS from each bomb, returning $n$ as soon as some search visits every vertex.

We define an array $g$ of length $n$, where $g[i]$ represents the indices of all bombs that can be triggered by bomb $i$ within its explosion range.

Next, we iterate over all bombs. For two bombs $(x_1, y_1, r_1)$ and $(x_2, y_2, r_2)$, we calculate the distance between them $\textit{dist} = \sqrt{(x_1 - x_2)^2 + (y_1 - y_2)^2}$. If $\textit{dist} \leq r_1$, then bomb $i$ can trigger bomb $j$ within its explosion range, so we add $j$ to $g[i]$. If $\textit{dist} \leq r_2$, then bomb $j$ can trigger bomb $i$ within its explosion range, so we add $i$ to $g[j]$.

Next, we iterate over all bombs. For each bomb $k$, we use breadth-first search to calculate the indices of all bombs that can be triggered by bomb $k$ within its explosion range and record them. If the number of these bombs equals $n$, then we can trigger all bombs and directly return $n$. Otherwise, we record the number of these bombs and return the maximum value.

The time complexity is $O(n^3)$, and the space complexity is $O(n^2)$, where $n$ is the number of bombs.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入炸弹数组 bombs"]) --> A["枚举有序对建有向图 g: 距离 ≤ r_i 则 i → j"]
    A --> B["以每枚炸弹 i 为起点做 BFS 并记录 visited"]
    B --> C["出队 u 并遍历邻接未引爆炸弹 v 入队"]
    C --> D["更新最大可达引爆数 ans"]
    D --> E{"ans 等于 n 或起点已枚举完?"}
    E -->|"否"| B
    E -->|"是"| Z(["返回最大引爆数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2101 Detonate the Maximum Bombs.js](./2101%20Detonate%20the%20Maximum%20Bombs.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/detonate-the-maximum-bombs/description/
 */

/**
 * @param {number[][]} bombs
 * @return {number}
 */
function maximumDetonation(bombs) {
    const n = bombs.length;
    const g = Array.from({
        length: n
    }, ()=>[]);
    for(let i = 0; i < n - 1; ++i){
        const [x1, y1, r1] = bombs[i];
        for(let j = i + 1; j < n; ++j){
            const [x2, y2, r2] = bombs[j];
            const d = Math.hypot(x1 - x2, y1 - y2);
            if (d <= r1) {
                g[i].push(j);
            }
            if (d <= r2) {
                g[j].push(i);
            }
        }
    }
    let ans = 0;
    for(let k = 0; k < n; ++k){
        const vis = new Set([
            k
        ]);
        const q = [
            k
        ];
        for (const i of q){
            for (const j of g[i]){
                if (!vis.has(j)) {
                    vis.add(j);
                    q.push(j);
                }
            }
        }
        if (vis.size === n) {
            return n;
        }
        ans = Math.max(ans, vis.size);
    }
    return ans;
}
```

### Go

> 源码：[2101 Detonate the Maximum Bombs.go](./2101%20Detonate%20the%20Maximum%20Bombs.go)

```go
// @desc see:https://leetcode.com/problems/detonate-the-maximum-bombs/description/

func maximumDetonation(bombs [][]int) (ans int) {
	n := len(bombs)
	g := make([][]int, n)
	for i, p1 := range bombs[:n-1] {
		for j := i + 1; j < n; j++ {
			p2 := bombs[j]
			dist := math.Hypot(float64(p1[0]-p2[0]), float64(p1[1]-p2[1]))
			if dist <= float64(p1[2]) {
				g[i] = append(g[i], j)
			}
			if dist <= float64(p2[2]) {
				g[j] = append(g[j], i)
			}
		}
	}
	for k := 0; k < n; k++ {
		q := []int{k}
		vis := make([]bool, n)
		vis[k] = true
		cnt := 0
		for len(q) > 0 {
			i := q[0]
			q = q[1:]
			cnt++
			for _, j := range g[i] {
				if !vis[j] {
					vis[j] = true
					q = append(q, j)
				}
			}
		}
		if cnt == n {
			return n
		}
		ans = max(ans, cnt)
	}
	return
}
```

### Rust

> 源码：[2101 Detonate the Maximum Bombs.rs](./2101%20Detonate%20the%20Maximum%20Bombs.rs)

```rust
// @desc see:https://leetcode.com/problems/detonate-the-maximum-bombs/description/

use std::cell::Cell;
use std::iter;

struct Node {
    visited: Cell<bool>,
    children: Vec<u8>,
}

struct Context {
    graph: Box<[Node]>,
    count: Cell<u8>,
}

impl Solution {
    fn dfs(context: &Context, node: &Node) {
        node.visited.set(true);
        context.count.set(context.count.get() + 1);

        for &child in &node.children {
            let child = &context.graph[usize::from(child)];

            if !child.visited.get() {
                Self::dfs(context, child);
            }
        }
    }

    pub fn maximum_detonation(bombs: Vec<Vec<i32>>) -> i32 {
        let mut graph = iter::repeat_with(|| Node {
            visited: Cell::new(false),
            children: Vec::new(),
        })
        .take(bombs.len())
        .collect::<Box<_>>();

        let mut iter = (0_u8..)
            .zip(&bombs)
            .map(|(i, bomb)| (i, <&[_; 3]>::try_from(bomb.as_slice()).ok().unwrap()));

        while let Some((i, &[left_x, left_y, left_r])) = iter.next() {
            let left_r_squared = i64::from(left_r).pow(2);

            for (j, &[right_x, right_y, right_r]) in iter.clone() {
                let d_squared = i64::from(right_x - left_x).pow(2) + i64::from(right_y - left_y).pow(2);
                let right_r_squared = i64::from(right_r).pow(2);

                if d_squared <= left_r_squared {
                    graph[usize::from(i)].children.push(j);
                }

                if d_squared <= right_r_squared {
                    graph[usize::from(j)].children.push(i);
                }
            }
        }

        let context = Context {
            graph,
            count: Cell::new(0),
        };

        let mut result = 0;

        for node in 0..context.graph.len() as u8 {
            let node = &context.graph[usize::from(node)];

            if !node.visited.get() {
                for node in &*context.graph {
                    node.visited.set(false);
                }

                context.count.set(0);

                Self::dfs(&context, node);

                result = result.max(context.count.get());
            }
        }

        i32::from(result)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2101](https://leetcode.cn/problems/detonate-the-maximum-bombs/description/) · [LeetCode #2101](https://leetcode.com/problems/detonate-the-maximum-bombs/description/)。
