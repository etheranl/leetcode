# [2497. 图中最大星和 (Maximum Star Sum of a Graph)](https://leetcode.cn/problems/maximum-star-sum-of-a-graph/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`图`、`数组`、`排序`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-star-sum-of-a-graph/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-star-sum-of-a-graph/description/) | 源码：[JavaScript](./2497%20Maximum%20Star%20Sum%20of%20a%20Graph.js) · [Go](./2497%20Maximum%20Star%20Sum%20of%20a%20Graph.go) · [Rust](./2497%20Maximum%20Star%20Sum%20of%20a%20Graph.rs)

## 题目描述

<p>给你一个&nbsp;<code>n</code>&nbsp;个点的无向图，节点从&nbsp;<code>0</code>&nbsp;到&nbsp;<code>n - 1</code>&nbsp;编号。给你一个长度为 <code>n</code>&nbsp;下标从&nbsp;<strong>0</strong>&nbsp;开始的整数数组&nbsp;<code>vals</code>&nbsp;，其中&nbsp;<code>vals[i]</code>&nbsp;表示第&nbsp;<code>i</code>&nbsp;个节点的值。</p>

<p>同时给你一个二维整数数组&nbsp;<code>edges</code>&nbsp;，其中&nbsp;<code>edges[i] = [a<sub>i</sub>, b<sub>i</sub>]</code>&nbsp;表示节点&nbsp;<code>a<sub>i</sub></code> 和&nbsp;<code>b<sub>i</sub></code>&nbsp;之间有一条双向边。</p>

<p><strong>星图</strong>&nbsp;是给定图中的一个子图，它包含一个中心节点和&nbsp;<code>0</code>&nbsp;个或更多个邻居。换言之，星图是给定图中一个边的子集，且这些边都有一个公共节点。</p>

<p>下图分别展示了有 <code>3</code>&nbsp;个和 <code>4</code>&nbsp;个邻居的星图，蓝色节点为中心节点。</p>

<p><img alt="" src="./images/max-star-sum-descdrawio.png" style="width: 400px; height: 179px;"></p>

<p><strong>星和</strong> 定义为星图中所有节点值的和。</p>

<p>给你一个整数&nbsp;<code>k</code>&nbsp;，请你返回 <strong>至多</strong>&nbsp;包含 <code>k</code>&nbsp;条边的星图中的 <strong>最大星和</strong>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/max-star-sum-example1drawio.png" style="width: 300px; height: 291px;"></p>

<pre><b>输入：</b>vals = [1,2,3,4,10,-10,-20], edges = [[0,1],[1,2],[1,3],[3,4],[3,5],[3,6]], k = 2
<b>输出：</b>16
<b>解释：</b>上图展示了输入示例。
最大星和对应的星图在上图中用蓝色标出。中心节点是 3 ，星图中还包含邻居 1 和 4 。
无法得到一个和大于 16 且边数不超过 2 的星图。
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>vals = [-5], edges = [], k = 0
<b>输出：</b>-5
<b>解释：</b>只有一个星图，就是节点 0 自己。
所以我们返回 -5 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == vals.length</code></li>
	<li><code>1 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>-10<sup>4</sup> &lt;= vals[i] &lt;= 10<sup>4</sup></code></li>
	<li><code>0 &lt;= edges.length &lt;= min(n * (n - 1) / 2</code><code>, 10<sup>5</sup>)</code></li>
	<li><code>edges[i].length == 2</code></li>
	<li><code>0 &lt;= a<sub>i</sub>, b<sub>i</sub> &lt;= n - 1</code></li>
	<li><code>a<sub>i</sub> != b<sub>i</sub></code></li>
	<li><code>0 &lt;= k &lt;= n - 1</code></li>
</ul>

## 解题思路（中文）

### 方法一：排序 + 模拟

> **思考**
>
> 星图是中心加至多 $k$ 条边。负权邻居不必选。 $n \le 10^5$，把正权邻居按降序排序，每个中心取前 $k$ 个之和加自身，再在所有中心上取最大。

我们先将输入的边集合转换成邻接表，其中 $g[i]$ 表示节点 $i$ 的邻居节点的值列表，且按照值的降序排列。

然后我们遍历每个节点 $i$，计算以 $i$ 为中心节点的星图的最大星和，即 $\textit{vals}[i] + \sum_{j=0}^{k-1} g[i][j]$，并且更新最大星和。

最后返回最大星和即可。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 为节点数。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> A star is a center plus at most $k$ edges. Negative neighbors can be skipped. At $n\le 10^5$, sort positive neighbor values descending, add the first $k$ to the center, and take the best center.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入节点权值 vals、edges、k"]) --> A["建无向图时仅保留正权邻居值入邻接表 g"]
    A --> B["遍历每个节点 i 作为星图中心"]
    B --> C["将 g[i] 邻居权值降序排序"]
    C --> D["取前至多 k 个正权值之和加上 vals[i]"]
    D --> E["更新全局最大星和 ans"]
    E -->|"继续遍历"| B
    B -->|"遍历结束"| Z(["返回最大星和 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2497 Maximum Star Sum of a Graph.js](./2497%20Maximum%20Star%20Sum%20of%20a%20Graph.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-star-sum-of-a-graph/description/
 */

/**
 * @param {number[]} vals
 * @param {number[][]} edges
 * @param {number} k
 * @return {number}
 */
var maxStarSum = function(vals, edges, k) {
  const n = vals.length;
  const g = Array.from({ length: n }, () => []);
  for (const [a, b] of edges) {
    if (vals[b] > 0) g[a].push(vals[b]);
    if (vals[a] > 0) g[b].push(vals[a]);
  }
  let ans = -Infinity;
  for (let i = 0; i < n; i++) {
    const neighbors = g[i];
    neighbors.sort((a, b) => b - a);
    let sum = vals[i];
    const limit = Math.min(k, neighbors.length);
    for (let j = 0; j < limit; j++) {
      sum += neighbors[j];
    }
    if (sum > ans) ans = sum;
  }
  return ans;
};
```

### Go

> 源码：[2497 Maximum Star Sum of a Graph.go](./2497%20Maximum%20Star%20Sum%20of%20a%20Graph.go)

```go
// @desc see:https://leetcode.com/problems/maximum-star-sum-of-a-graph/description/

func maxStarSum(vals []int, edges [][]int, k int) (ans int) {
	n := len(vals)
	g := make([][]int, n)
	for _, e := range edges {
		a, b := e[0], e[1]
		if vals[b] > 0 {
			g[a] = append(g[a], vals[b])
		}
		if vals[a] > 0 {
			g[b] = append(g[b], vals[a])
		}
	}
	for _, e := range g {
		sort.Sort(sort.Reverse(sort.IntSlice(e)))
	}
	ans = math.MinInt32
	for i, v := range vals {
		for j := 0; j < min(len(g[i]), k); j++ {
			v += g[i][j]
		}
		ans = max(ans, v)
	}
	return
}
```

### Rust

> 源码：[2497 Maximum Star Sum of a Graph.rs](./2497%20Maximum%20Star%20Sum%20of%20a%20Graph.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-star-sum-of-a-graph/description/

use std::cmp::Reverse;
use std::ops::Add;

impl Solution {
    pub fn max_star_sum(vals: Vec<i32>, edges: Vec<Vec<i32>>, k: i32) -> i32 {
        let k = k.cast_unsigned() as usize;
        let mut nodes = vec![Vec::new(); vals.len()];

        for edge in edges {
            let (from, to) = <(_, _)>::from(<[_; 2]>::map(edge.try_into().ok().unwrap(), |x| {
                x.cast_unsigned() as usize
            }));

            for (left, right) in [(from, to), (to, from)] {
                let node = &mut nodes[left];
                let right_val = vals[right];

                if right_val > 0 {
                    node.push(right_val);
                }
            }
        }

        vals.into_iter()
            .zip(nodes)
            .fold(i32::MIN, |result, (val, mut neighbors)| {
                if neighbors.len() > k {
                    neighbors.select_nth_unstable_by_key(k, |&x| Reverse(x.cast_unsigned()));
                    neighbors.truncate(k);
                }

                result.max(neighbors.into_iter().fold(val, i32::add))
            })
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2497](https://leetcode.cn/problems/maximum-star-sum-of-a-graph/description/) · [LeetCode #2497](https://leetcode.com/problems/maximum-star-sum-of-a-graph/description/)。
