# [2421. 好路径的数目 (Number of Good Paths)](https://leetcode.cn/problems/number-of-good-paths/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`树`、`并查集`、`图`、`数组`、`哈希表`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-good-paths/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-good-paths/description/) | 源码：[JavaScript](./2421%20Number%20of%20Good%20Paths.js) · [Go](./2421%20Number%20of%20Good%20Paths.go) · [Rust](./2421%20Number%20of%20Good%20Paths.rs)

## 题目描述

<p>给你一棵 <code>n</code>&nbsp;个节点的树（连通无向无环的图），节点编号从&nbsp;<code>0</code>&nbsp;到&nbsp;<code>n - 1</code>&nbsp;且恰好有&nbsp;<code>n - 1</code>&nbsp;条边。</p>

<p>给你一个长度为 <code>n</code>&nbsp;下标从 <strong>0</strong>&nbsp;开始的整数数组&nbsp;<code>vals</code>&nbsp;，分别表示每个节点的值。同时给你一个二维整数数组&nbsp;<code>edges</code>&nbsp;，其中&nbsp;<code>edges[i] = [a<sub>i</sub>, b<sub>i</sub>]</code>&nbsp;表示节点&nbsp;<code>a<sub>i</sub></code> 和&nbsp;<code>b<sub>i</sub></code><sub>&nbsp;</sub>之间有一条&nbsp;<strong>无向</strong>&nbsp;边。</p>

<p>一条 <strong>好路径</strong>&nbsp;需要满足以下条件：</p>

<ol>
	<li>开始节点和结束节点的值 <strong>相同</strong>&nbsp;。</li>
	<li>开始节点和结束节点中间的所有节点值都 <strong>小于等于</strong>&nbsp;开始节点的值（也就是说开始节点的值应该是路径上所有节点的最大值）。</li>
</ol>

<p>请你返回不同好路径的数目。</p>

<p>注意，一条路径和它反向的路径算作 <strong>同一</strong>&nbsp;路径。比方说，&nbsp;<code>0 -&gt; 1</code>&nbsp;与&nbsp;<code>1 -&gt; 0</code>&nbsp;视为同一条路径。单个节点也视为一条合法路径。</p>

<p>&nbsp;</p>

<p><strong>示例&nbsp;1：</strong></p>

<p><img alt="" src="./images/f9caaac15b383af9115c5586779dec5.png" style="width: 400px; height: 333px;"></p>

<pre><b>输入：</b>vals = [1,3,2,1,3], edges = [[0,1],[0,2],[2,3],[2,4]]
<b>输出：</b>6
<b>解释：</b>总共有 5 条单个节点的好路径。
还有 1 条好路径：1 -&gt; 0 -&gt; 2 -&gt; 4 。
（反方向的路径 4 -&gt; 2 -&gt; 0 -&gt; 1 视为跟 1 -&gt; 0 -&gt; 2 -&gt; 4 一样的路径）
注意 0 -&gt; 2 -&gt; 3 不是一条好路径，因为 vals[2] &gt; vals[0] 。
</pre>

<p><strong>示例 2：</strong></p>

<p><img alt="" src="./images/149d3065ec165a71a1b9aec890776ff.png" style="width: 273px; height: 350px;"></p>

<pre><b>输入：</b>vals = [1,1,2,2,3], edges = [[0,1],[1,2],[2,3],[2,4]]
<b>输出：</b>7
<strong>解释：</strong>总共有 5 条单个节点的好路径。
还有 2 条好路径：0 -&gt; 1 和 2 -&gt; 3 。
</pre>

<p><strong>示例 3：</strong></p>

<p><img alt="" src="./images/31705e22af3d9c0a557459bc7d1b62d.png" style="width: 100px; height: 88px;"></p>

<pre><b>输入：</b>vals = [1], edges = []
<b>输出：</b>1
<b>解释：</b>这棵树只有一个节点，所以只有一条好路径。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == vals.length</code></li>
	<li><code>1 &lt;= n &lt;= 3 * 10<sup>4</sup></code></li>
	<li><code>0 &lt;= vals[i] &lt;= 10<sup>5</sup></code></li>
	<li><code>edges.length == n - 1</code></li>
	<li><code>edges[i].length == 2</code></li>
	<li><code>0 &lt;= a<sub>i</sub>, b<sub>i</sub> &lt; n</code></li>
	<li><code>a<sub>i</sub> != b<sub>i</sub></code></li>
	<li><code>edges</code>&nbsp;表示一棵合法的树。</li>
</ul>

## 解题思路（中文）

### 方法一：排序 + 并查集

> **思考**
>
> 好路径要求两端点的值不小于路径上任一点。 $n \le 3\times 10^4$，枚举路径不可行。若按点值从小到大加入，则新点一定是当前连通块中的最大值，块内以该值为端点的路径均为好路径。
>
> 按 $\textit{vals}$ 排序后并查集合并：仅与值不超过当前点的邻居合并，贡献为两块中值为 $v$ 的点数之积。单点路径先计入 $n$。

要保证路径起点（终点）大于等于路径上的所有点，因此我们可以考虑先把所有点按值从小到大排序，然后再进行遍历，添加到连通块中，具体如下：

当遍历到点 $a$ 时， 对于小于等于 $\textit{vals}[a]$ 的邻接点 $b$ 来说，若二者不在同一个连通块，则可以合并，并且可以以点 $a$ 所在的连通块中所有值为 $\textit{vals}[a]$ 的点为起点，以点 $b$ 所在的连通块中所有值为 $\textit{vals}[a]$ 的点为终点，两种点的个数的乘积即为加入点 $a$ 时对答案的贡献。

时间复杂度 $O(n \log n)$。

## Solution Explanation (English)

### Solution 1: Sorting + Union Find

> **Thinking**
>
> A good path has endpoints no smaller than every node on it. Listing paths fails at $n\le 3\times 10^4$. Adding nodes in increasing value makes the new node a maximum in its component, so paths whose both ends equal that value are exactly the good ones created now.
>
> Sort by $\textit{vals}$ and union-find: merge only neighbors whose values are at most the current one; add the product of the counts of value $v$ in the two components. Start from $n$ single-node paths.

To ensure that the starting point (or endpoint) of the path is greater than or equal to all points on the path, we can consider sorting all points from small to large first, then traverse and add them to the connected component, specifically as follows:

When traversing to point $a$, for the adjacent point $b$ that is less than or equal to $\textit{vals}[a]$, if they are not in the same connected component, they can be merged. And we can use all points in the connected component where point $a$ is located with a value of $\textit{vals}[a]$ as the starting point, and all points in the connected component where point $b$ is located with a value of $\textit{vals}[a]$ as the endpoint. The product of the number of the two types of points is the contribution to the answer when adding point $a$.

The time complexity is $O(n \log n)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入点权 vals 与树边 edges"]) --> A["初始化并查集与邻接表，单点路径初值 ans = n"]
    A --> B["按点权 vals 从小到大将节点分组排序"]
    B --> C["遍历同权值组，将各点与权值 ≤ 当前值的邻居合并"]
    C --> D["按并查集根节点统计当前组内同权点数量 cnt"]
    D --> E["各连通块累加好路径贡献 cnt × (cnt - 1) / 2"]
    E --> Z(["所有分组处理完毕，返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2421 Number of Good Paths.js](./2421%20Number%20of%20Good%20Paths.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-good-paths/description/
 */

/**
 * @param {number[]} vals
 * @param {number[][]} edges
 * @return {number}
 */
var numberOfGoodPaths = function(vals, edges) {
  const n = vals.length;
  const graph = Array.from({length: n}, () => []);
  for (const [u, v] of edges) {
    graph[u].push(v);
    graph[v].push(u);
  }

  const parent = new Array(n).fill(-1);
  const rank = new Array(n).fill(0);
  function find(x) {
    if (parent[x] === -1) return x;
    return parent[x] = find(parent[x]);
  }

  function union(x, y) {
    let px = find(x);
    let py = find(y);
    if (px === py) return;
    if (rank[px] < rank[py]) [px, py] = [py, px];
    parent[py] = px;
    if (rank[px] === rank[py]) rank[px]++;
  }

  const valueGroups = new Map();
  for (let i = 0; i < n; i++) {
    if (!valueGroups.has(vals[i])) {
      valueGroups.set(vals[i], []);
    }
    valueGroups.get(vals[i]).push(i);
  }

  let result = 0;
  for (const value of [...valueGroups.keys()].sort((a, b) => a - b)) {
    const nodes = valueGroups.get(value);

    for (const node of nodes) {
      for (const neighbor of graph[node]) {
        if (vals[neighbor] <= value) {
          union(node, neighbor);
        }
      }
    }

    const groupCount = new Map();
    for (const node of nodes) {
      const root = find(node);
      groupCount.set(root, (groupCount.get(root) || 0) + 1);
    }

    for (const count of groupCount.values()) {
      result += (count * (count + 1)) / 2;
    }
  }

  return result;
};
```

### Go

> 源码：[2421 Number of Good Paths.go](./2421%20Number%20of%20Good%20Paths.go)

```go
// @desc see:https://leetcode.com/problems/number-of-good-paths/description/

func numberOfGoodPaths(vals []int, edges [][]int) int {
	n := len(vals)
	p := make([]int, n)
	size := map[int]map[int]int{}
	type pair struct{ v, i int }
	arr := make([]pair, n)
	for i, v := range vals {
		p[i] = i
		if size[i] == nil {
			size[i] = map[int]int{}
		}
		size[i][v] = 1
		arr[i] = pair{v, i}
	}

	var find func(x int) int
	find = func(x int) int {
		if p[x] != x {
			p[x] = find(p[x])
		}
		return p[x]
	}

	sort.Slice(arr, func(i, j int) bool { return arr[i].v < arr[j].v })
	g := make([][]int, n)
	for _, e := range edges {
		a, b := e[0], e[1]
		g[a] = append(g[a], b)
		g[b] = append(g[b], a)
	}
	ans := n
	for _, e := range arr {
		v, a := e.v, e.i
		for _, b := range g[a] {
			if vals[b] > v {
				continue
			}
			pa, pb := find(a), find(b)
			if pa != pb {
				ans += size[pb][v] * size[pa][v]
				p[pa] = pb
				size[pb][v] += size[pa][v]
			}
		}
	}
	return ans
}
```

### Rust

> 源码：[2421 Number of Good Paths.rs](./2421%20Number%20of%20Good%20Paths.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-good-paths/description/

use std::cell::Cell;
use std::cmp::Ordering;
use std::ptr;

struct Node {
    parent: Cell<u32>,
    rank: Cell<u32>,
    max_value: Cell<u32>,
    max_value_count: Cell<u32>,
}

impl Solution {
    fn get_node(union_find: &[Node], node: &Node) -> usize {
        (ptr::from_ref(node) as usize - union_find.as_ptr() as usize) / size_of::<Node>()
    }

    fn find_root<'a>(union_find: &'a [Node], node: &'a Node) -> &'a Node {
        let parent = node.parent.get();

        union_find.get(parent as usize).map_or(node, |parent_node| {
            let root = Self::find_root(union_find, parent_node);

            node.parent.set(Self::get_node(union_find, root) as _);

            root
        })
    }

    fn union(union_find: &[Node], left_node: &Node, right_node: &Node, result: &mut u32) {
        let left_root = Self::find_root(union_find, left_node);
        let right_root = Self::find_root(union_find, right_node);
        let left_rank = left_root.rank.get();
        let right_rank = right_root.rank.get();

        let (child, parent) = if left_rank < right_rank {
            (left_root, right_root)
        } else {
            if left_rank == right_rank {
                left_root.rank.set(left_rank + 1);
            }

            (right_root, left_root)
        };

        match child.max_value.cmp(&parent.max_value) {
            Ordering::Less => {}
            Ordering::Equal => {
                let child_max_value_count = child.max_value_count.get();
                let parent_max_value_count = parent.max_value_count.get();

                *result += child_max_value_count * parent_max_value_count;

                parent
                    .max_value_count
                    .set(parent_max_value_count + child_max_value_count);
            }
            Ordering::Greater => {
                parent.max_value.set(child.max_value.get());
                parent.max_value_count.set(child.max_value_count.get());
            }
        }

        child.parent.set(Self::get_node(union_find, parent) as _);
    }

    pub fn number_of_good_paths(vals: Vec<i32>, edges: Vec<Vec<i32>>) -> i32 {
        let mut edges = edges
            .into_iter()
            .map(|edge| {
                let [x, y] = <[_; 2]>::map(edge.try_into().ok().unwrap(), i32::cast_unsigned);

                (
                    u32::max(vals[x as usize].cast_unsigned(), vals[y as usize].cast_unsigned()),
                    x,
                    y,
                )
            })
            .collect::<Box<_>>();

        edges.sort_unstable_by_key(|&(val, ..)| val);

        let union_find = vals
            .into_iter()
            .map(|val| Node {
                parent: Cell::new(u32::MAX),
                rank: Cell::new(0),
                max_value: Cell::new(val.cast_unsigned()),
                max_value_count: Cell::new(1),
            })
            .collect::<Box<_>>();

        let mut result = union_find.len() as u32;

        for &(_, x, y) in &*edges {
            Self::union(
                &union_find,
                &union_find[x as usize],
                &union_find[y as usize],
                &mut result,
            );
        }

        result as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2421](https://leetcode.cn/problems/number-of-good-paths/description/) · [LeetCode #2421](https://leetcode.com/problems/number-of-good-paths/description/)。
