# [3493. 属性图 (Properties Graph)](https://leetcode.cn/problems/properties-graph/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`深度优先搜索`、`广度优先搜索`、`并查集`、`图`、`数组`、`哈希表`
>
> [力扣中文题面](https://leetcode.cn/problems/properties-graph/description/) · [LeetCode 英文题面](https://leetcode.com/problems/properties-graph/description/) | 源码：[JavaScript](./3493%20Properties%20Graph.js) · [Go](./3493%20Properties%20Graph.go) · [Rust](./3493%20Properties%20Graph.rs)

## 题目描述

<p>给你一个二维整数数组 <code>properties</code>，其维度为 <code>n x m</code>，以及一个整数 <code>k</code>。</p>

<p>定义一个函数 <code>intersect(a, b)</code>，它返回数组 <code>a</code> 和 <code>b</code> 中<strong> 共有的不同整数的数量 </strong>。</p>

<p>构造一个 <strong>无向图</strong>，其中每个索引 <code>i</code> 对应 <code>properties[i]</code>。如果且仅当 <code>intersect(properties[i], properties[j]) &gt;= k</code>（其中 <code>i</code> 和 <code>j</code> 的范围为 <code>[0, n - 1]</code> 且 <code>i != j</code>），节点 <code>i</code> 和节点 <code>j</code> 之间有一条边。</p>

<p>返回结果图中<strong> 连通分量 </strong>的数量。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">properties = [[1,2],[1,1],[3,4],[4,5],[5,6],[7,7]], k = 1</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<p>生成的图有 3 个连通分量：</p>

<p><img src="./images/1742665594-CDVPWz-image.png" style="width: 279px; height: 171px;" /></p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">properties = [[1,2,3],[2,3,4],[4,3,5]], k = 2</span></p>

<p><strong>输出：</strong> <span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<p>生成的图有 1 个连通分量：</p>

<p><img alt="" src="./images/1742665565-NzYlYH-screenshot-from-2025-02-27-23-58-34.png" style="width: 219px; height: 171px;" /></p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">properties = [[1,1],[1,1]], k = 2</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<p><code>intersect(properties[0], properties[1]) = 1</code>，小于 <code>k</code>。因此在图中 <code>properties[0]</code> 和 <code>properties[1]</code> 之间没有边。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n == properties.length &lt;= 100</code></li>
	<li><code>1 &lt;= m == properties[i].length &lt;= 100</code></li>
	<li><code>1 &lt;= properties[i][j] &lt;= 100</code></li>
	<li><code>1 &lt;= k &lt;= m</code></li>
</ul>

## 解题思路（中文）

### 方法一：哈希表 + DFS

> **思考**
>
> 两点有边当且仅当属性集合交集大小 $\ge k$。 $n,m\le 100$，建图后数连通块。
>
> 列表可能有重复，先转成集合再求交，避免重复值把交集算大。
>
> 两两比较建无向图，再 DFS/BFS 数连通分量。

我们先将每个属性数组转换为一个哈希表，存储在哈希表数组 $ss$ 中。定义一个图 $g$，其中 $g[i]$ 存储了与属性数组 $\textit{properties}[i]$ 有边相连的属性数组的索引。

然后我们遍历所有的属性哈希表，对于每一对属性哈希表 $(i, j)$，其中 $j < i$，我们检查这两个属性哈希表中的交集元素个数是否大于等于 $k$，如果是，则在图 $g$ 中添加一条从 $i$ 到 $j$ 的边，同时在图 $g$ 中添加一条从 $j$ 到 $i$ 的边。

最后，我们使用深度优先搜索计算图 $g$ 的连通分量的数量。

时间复杂度 $O(n^2m)$，空间复杂度 $O(nm)$。其中 $n$ 是属性数组的长度，而 $m$ 是属性数组中的元素个数。

## Solution Explanation (English)

### Solution 1: Hash Table + DFS

> **Thinking**
>
> Two nodes are adjacent iff their property sets share at least $k$ values. $n,m\le 100$, so we build the graph and count components.
>
> Lists may repeat; converting to sets keeps the intersection from being over-counted.
>
> Compare every pair, add undirected edges, and DFS/BFS to count components.

We first convert each attribute array into a hash table and store them in a hash table array $ss$. We define a graph $g$, where $g[i]$ stores the indices of attribute arrays that are connected to $\textit{properties}[i]$.

Then, we iterate through all attribute hash tables. For each pair of attribute hash tables $(i, j)$ where $j < i$, we check whether the number of common elements between them is at least $k$. If so, we add an edge from $i$ to $j$ in the graph $g$, as well as an edge from $j$ to $i$.

Finally, we use Depth-First Search (DFS) to compute the number of connected components in the graph $g$.

The time complexity is $O(n^2m)$, and the space complexity is $O(nm)$, where $n$ is the length of the attribute arrays and $m$ is the number of elements in an attribute array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入属性数组 properties 与 k"]) --> A["将每行属性数组去重转为集合 Set"]
    A --> B["枚举每对节点统计两集合交集元素个数"]
    B --> C{"交集大小 ≥ k?"}
    C -->|"是"| D["在无向图 g 中添加边 (i, j)"]
    C -->|"否"| B
    D --> B
    B -->|"建图完成"| E["DFS 或 BFS 统计图连通分量数"]
    E --> Z(["返回连通块总数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3493 Properties Graph.js](./3493%20Properties%20Graph.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/properties-graph/description/
 */

/**
 * @param {number[][]} properties
 * @param {number} k
 * @return {number}
 */
function numberOfComponents(properties, k) {
    const n = properties.length;
    const ss = Array.from({
        length: n
    }, ()=>new Set());
    const g = Array.from({
        length: n
    }, ()=>[]);
    for(let i = 0; i < n; i++){
        for (const x of properties[i]){
            ss[i].add(x);
        }
    }
    for(let i = 0; i < n; i++){
        for(let j = 0; j < i; j++){
            let cnt = 0;
            for (const x of ss[i]){
                if (ss[j].has(x)) {
                    cnt++;
                }
            }
            if (cnt >= k) {
                g[i].push(j);
                g[j].push(i);
            }
        }
    }
    let ans = 0;
    const vis = Array(n).fill(false);
    const dfs = (i)=>{
        vis[i] = true;
        for (const j of g[i]){
            if (!vis[j]) {
                dfs(j);
            }
        }
    };
    for(let i = 0; i < n; i++){
        if (!vis[i]) {
            dfs(i);
            ans++;
        }
    }
    return ans;
}
```

### Go

> 源码：[3493 Properties Graph.go](./3493%20Properties%20Graph.go)

```go
// @desc see:https://leetcode.com/problems/properties-graph/description/

func numberOfComponents(properties [][]int, k int) (ans int) {
	n := len(properties)
	ss := make([]map[int]struct{}, n)
	g := make([][]int, n)

	for i := 0; i < n; i++ {
		ss[i] = make(map[int]struct{})
		for _, x := range properties[i] {
			ss[i][x] = struct{}{}
		}
	}

	for i := 0; i < n; i++ {
		for j := 0; j < i; j++ {
			cnt := 0
			for x := range ss[i] {
				if _, ok := ss[j][x]; ok {
					cnt++
				}
			}
			if cnt >= k {
				g[i] = append(g[i], j)
				g[j] = append(g[j], i)
			}
		}
	}

	vis := make([]bool, n)
	var dfs func(int)
	dfs = func(i int) {
		vis[i] = true
		for _, j := range g[i] {
			if !vis[j] {
				dfs(j)
			}
		}
	}

	for i := 0; i < n; i++ {
		if !vis[i] {
			dfs(i)
			ans++
		}
	}
	return
}
```

### Rust

> 源码：[3493 Properties Graph.rs](./3493%20Properties%20Graph.rs)

```rust
// @desc see:https://leetcode.com/problems/properties-graph/description/

use std::collections::HashSet;

impl Solution {
    pub fn number_of_components(properties: Vec<Vec<i32>>, k: i32) -> i32 {
        let n = properties.len();
        let k = k as usize;
        let sets: Vec<HashSet<i32>> = properties
            .into_iter()
            .map(|row| row.into_iter().collect())
            .collect();

        let mut parent: Vec<usize> = (0..n).collect();
        fn find(parent: &mut [usize], mut x: usize) -> usize {
            while parent[x] != x {
                parent[x] = parent[parent[x]];
                x = parent[x];
            }
            x
        }

        let mut comps = n as i32;
        for i in 0..n {
            for j in 0..i {
                let ri = find(&mut parent, i);
                let rj = find(&mut parent, j);
                if ri == rj {
                    continue;
                }
                let (small, large) = if sets[i].len() <= sets[j].len() {
                    (&sets[i], &sets[j])
                } else {
                    (&sets[j], &sets[i])
                };
                if small.iter().filter(|x| large.contains(x)).count() >= k {
                    parent[ri] = rj;
                    comps -= 1;
                }
            }
        }

        comps
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3493](https://leetcode.cn/problems/properties-graph/description/) · [LeetCode #3493](https://leetcode.com/problems/properties-graph/description/)。
