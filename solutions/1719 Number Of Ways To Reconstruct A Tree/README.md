# [1719. 重构一棵树的方案数 (Number Of Ways To Reconstruct A Tree)](https://leetcode.cn/problems/number-of-ways-to-reconstruct-a-tree/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`树`、`图`、`数组`、`哈希表`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-ways-to-reconstruct-a-tree/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-ways-to-reconstruct-a-tree/description/) | 源码：[JavaScript](./1719%20Number%20Of%20Ways%20To%20Reconstruct%20A%20Tree.js) · [Go](./1719%20Number%20Of%20Ways%20To%20Reconstruct%20A%20Tree.go) · [Rust](./1719%20Number%20Of%20Ways%20To%20Reconstruct%20A%20Tree.rs)

## 题目描述

<p>给你一个数组 <code>pairs</code> ，其中 <code>pairs[i] = [x<sub>i</sub>, y<sub>i</sub>]</code> ，并且满足：</p>

<ul>
	<li><code>pairs</code> 中没有重复元素</li>
	<li><code>x<sub>i</sub> < y<sub>i</sub></code></li>
</ul>

<p>令 <code>ways</code> 为满足下面条件的有根树的方案数：</p>

<ul>
	<li>树所包含的所有节点值都在 <code>pairs</code> 中。</li>
	<li>一个数对 <code>[x<sub>i</sub>, y<sub>i</sub>]</code> 出现在 <code>pairs</code> 中 <strong>当且仅当</strong><strong> </strong><code>x<sub>i</sub></code> 是 <code>y<sub>i</sub></code> 的祖先或者 <code>y<sub>i</sub></code> 是 <code>x<sub>i</sub></code><sub> </sub>的祖先。</li>
	<li><strong>注意：</strong>构造出来的树不一定是二叉树。</li>
</ul>

<p>两棵树被视为不同的方案当存在至少一个节点在两棵树中有不同的父节点。</p>

<p>请你返回：</p>

<ul>
	<li>如果 <code>ways == 0</code> ，返回 <code>0</code> 。</li>
	<li>如果 <code>ways == 1</code> ，返回 <code>1</code> 。</li>
	<li>如果 <code>ways > 1</code> ，返回 <code>2</code> 。</li>
</ul>

<p>一棵 <strong>有根树</strong> 指的是只有一个根节点的树，所有边都是从根往外的方向。</p>

<p>我们称从根到一个节点路径上的任意一个节点（除去节点本身）都是该节点的 <strong>祖先</strong> 。根节点没有祖先。</p>

<p> </p>

<p><strong>示例 1：</strong></p>
<img src="./images/trees2.png" style="width: 208px; height: 221px;" />
<pre>
<b>输入：</b>pairs = [[1,2],[2,3]]
<b>输出：</b>1
<b>解释：</b>如上图所示，有且只有一个符合规定的有根树。
</pre>

<p><strong>示例 2：</strong></p>
<img alt="" src="./images/tree.png" style="width: 234px; height: 241px;" />
<pre>
<b>输入：</b>pairs = [[1,2],[2,3],[1,3]]
<b>输出：</b>2
<b>解释：</b>有多个符合规定的有根树，其中三个如上图所示。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<b>输入：</b>pairs = [[1,2],[2,3],[2,4],[1,5]]
<b>输出：</b>0
<b>解释：</b>没有符合规定的有根树。</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= pairs.length <= 10<sup>5</sup></code></li>
	<li><code>1 <= x<sub>i </sub>< y<sub>i</sub> <= 500</code></li>
	<li><code>pairs</code> 中的元素互不相同。</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 数对给出祖先关系：边出现当且仅当一方是另一方的祖先。需要判断这样的有根树有 $0$、 $1$ 还是多于 $1$ 棵。
>
> 度数（邻接对数）越大的点越靠近根。将点按度数升序排列后，每个点的父候选是度数不更小且与之相邻的点。
>
> 检验该候选是否覆盖当前点的全部邻接；多个点无法找到父则不能成树。若存在度数相同的父子，则方案多于一；否则恰好一棵。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Pairs encode ancestry: an edge exists iff one node is an ancestor of the other. We must report whether $0$, $1$, or more than one rooted tree fits.
>
> Larger pair-degree means closer to the root. Sort nodes by degree; a node's parent candidate is a neighbour of no-smaller degree.
>
> The candidate must be adjacent to every neighbour of the node. More than one node without a parent is impossible. Equal degrees on a parent-child pair yield multiple trees; otherwise exactly one.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入祖先关系数对 pairs"]) --> A["构建无向邻接集合 graph 并按度数升序排节点"]
    A --> B["为每个点 x 在度数 ≥ deg[x] 的邻居中选度数最小者作父"]
    B --> C{"能找到父节点且非根节点?"}
    C -->|"除根外找不到"| D(["无法构成树，返回 0"])
    C -->|"校验父节点邻接是否包含 x 的全部邻居"| E{"包含全部邻居?"}
    E -->|"否"| D
    E -->|"是"| F["若父节点度数等于 x，标记方案数 ≥ 2"]
    F --> Z(["无冲突则返回 2（有等度父子）或 1"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1719 Number Of Ways To Reconstruct A Tree.js](./1719%20Number%20Of%20Ways%20To%20Reconstruct%20A%20Tree.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-ways-to-reconstruct-a-tree/description/
 */

/**
 * @param {number[][]} pairs
 * @return {number}
 */
var checkWays = function(pairs) {
  const graph = new Map();
  for (const [x, y] of pairs) {
    if (!graph.has(x)) graph.set(x, new Set());
    if (!graph.has(y)) graph.set(y, new Set());
    graph.get(x).add(y);
    graph.get(y).add(x);
  }

  const nodes = [...graph.keys()].sort((a, b) => graph.get(b).size - graph.get(a).size);
  const n = nodes.length;
  if (n === 1) return 1;

  const root = nodes[0];
  if (graph.get(root).size !== n - 1) return 0;

  let equalDegreeCount = 0;
  for (let i = 1; i < n; i++) {
    const node = nodes[i];
    let found = false;

    for (let j = i - 1; j >= 0; j--) {
      const ancestor = nodes[j];
      if (graph.get(node).has(ancestor)) {
        for (const neighbor of graph.get(node)) {
          if (neighbor !== ancestor && !graph.get(ancestor).has(neighbor)) {
            return 0;
          }
        }
        if (graph.get(node).size === graph.get(ancestor).size) {
          equalDegreeCount++;
        }
        found = true;
        break;
      }
    }

    if (!found) return 0;
  }

  return equalDegreeCount > 0 ? 2 : 1;
};
```

### Go

> 源码：[1719 Number Of Ways To Reconstruct A Tree.go](./1719%20Number%20Of%20Ways%20To%20Reconstruct%20A%20Tree.go)

```go
// @desc see:https://leetcode.com/problems/number-of-ways-to-reconstruct-a-tree/description/

func checkWays(pairs [][]int) int {
	g := make([][]bool, 510)
	v := make([][]int, 510)
	for i := range g {
		g[i] = make([]bool, 510)
	}
	for _, p := range pairs {
		x, y := p[0], p[1]
		g[x][y] = true
		g[y][x] = true
		v[x] = append(v[x], y)
		v[y] = append(v[y], x)
	}
	var nodes []int
	for i := 1; i <= 500; i++ {
		if len(v[i]) > 0 {
			nodes = append(nodes, i)
			g[i][i] = true
		}
	}
	sort.Slice(nodes, func(i, j int) bool {
		return len(v[nodes[i]]) < len(v[nodes[j]])
	})
	equal := false
	root := 0
	for i, x := range nodes {
		j := i + 1
		for ; j < len(nodes) && !g[x][nodes[j]]; j++ {
		}
		if j < len(nodes) {
			y := nodes[j]
			if len(v[x]) == len(v[y]) {
				equal = true
			}
			for _, z := range v[x] {
				if !g[y][z] {
					return 0
				}
			}
		} else {
			root++
		}
	}
	if root > 1 {
		return 0
	}
	if equal {
		return 2
	}
	return 1
}
```

### Rust

> 源码：[1719 Number Of Ways To Reconstruct A Tree.rs](./1719%20Number%20Of%20Ways%20To%20Reconstruct%20A%20Tree.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-ways-to-reconstruct-a-tree/description/

impl Solution {
    // Credit: https://leetcode.com/problems/number-of-ways-to-reconstruct-a-tree/solutions/3200062/just-a-runnable-solution/
    pub fn check_ways(pairs: Vec<Vec<i32>>) -> i32 {
        let mut adj: std::collections::HashMap<i32, std::collections::HashSet<i32>> =
            std::collections::HashMap::new();
        for pair in pairs.iter() {
            adj.entry(pair[0]).or_default().insert(pair[1]);
            adj.entry(pair[1]).or_default().insert(pair[0]);
        }
        let mut q: std::collections::BinaryHeap<(usize, i32)> = std::collections::BinaryHeap::new();
        for (x, arr) in adj.iter() {
            q.push((arr.len(), *x));
        }
        let n = q.len();
        let mut multiple = false;
        let mut seen: std::collections::HashSet<i32> = std::collections::HashSet::new();
        while let Some((sz, v)) = q.pop() {
            let mut u = 0;
            let mut usz = n + 1;
            if !seen.is_empty() {
                for x in adj.get(&v).unwrap() {
                    if adj.get(x).unwrap().len() < usz && seen.contains(x) {
                        u = *x;
                        usz = adj.get(x).unwrap().len();
                    }
                }
            }
            seen.insert(v);
            if u == 0 {
                if sz != (n - 1) {
                    return 0;
                }
                continue;
            }
            for x in adj.get(&v).unwrap() {
                if *x == u {
                    continue;
                }
                if !adj.get(&u).unwrap().contains(x) {
                    return 0;
                }
            }
            if usz == sz {
                multiple = true;
            }
        }
        if multiple { 2 } else { 1 }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [tan-wei/leetcode-rust](https://github.com/tan-wei/leetcode-rust)。
- 题目来源：[力扣中文 #1719](https://leetcode.cn/problems/number-of-ways-to-reconstruct-a-tree/description/) · [LeetCode #1719](https://leetcode.com/problems/number-of-ways-to-reconstruct-a-tree/description/)。
