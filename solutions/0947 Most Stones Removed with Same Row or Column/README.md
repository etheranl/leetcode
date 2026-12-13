# [947. 移除最多的同行或同列石头 (Most Stones Removed with Same Row or Column)](https://leetcode.cn/problems/most-stones-removed-with-same-row-or-column/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`深度优先搜索`、`并查集`、`图`、`哈希表`、`二分图`
>
> [力扣中文题面](https://leetcode.cn/problems/most-stones-removed-with-same-row-or-column/description/) · [LeetCode 英文题面](https://leetcode.com/problems/most-stones-removed-with-same-row-or-column/description/) | 源码：[JavaScript](./947%20Most%20Stones%20Removed%20with%20Same%20Row%20or%20Column.js) · [Go](./947%20Most%20Stones%20Removed%20with%20Same%20Row%20or%20Column.go) · [Rust](./947%20Most%20Stones%20Removed%20with%20Same%20Row%20or%20Column.rs)

## 题目描述

<p><code>n</code> 块石头放置在二维平面中的一些整数坐标点上。每个坐标点上最多只能有一块石头。</p>

<p>如果一块石头的 <strong>同行或者同列</strong> 上有其他石头存在，那么就可以移除这块石头。</p>

<p>给你一个长度为 <code>n</code> 的数组 <code>stones</code> ，其中 <code>stones[i] = [x<sub>i</sub>, y<sub>i</sub>]</code> 表示第 <code>i</code> 块石头的位置，返回 <strong>可以移除的石子</strong> 的最大数量。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>stones = [[0,0],[0,1],[1,0],[1,2],[2,1],[2,2]]
<strong>输出：</strong>5
<strong>解释：</strong>一种移除 5 块石头的方法如下所示：
1. 移除石头 [2,2] ，因为它和 [2,1] 同行。
2. 移除石头 [2,1] ，因为它和 [0,1] 同列。
3. 移除石头 [1,2] ，因为它和 [1,0] 同行。
4. 移除石头 [1,0] ，因为它和 [0,0] 同列。
5. 移除石头 [0,1] ，因为它和 [0,0] 同行。
石头 [0,0] 不能移除，因为它没有与另一块石头同行/列。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>stones = [[0,0],[0,2],[1,1],[2,0],[2,2]]
<strong>输出：</strong>3
<strong>解释：</strong>一种移除 3 块石头的方法如下所示：
1. 移除石头 [2,2] ，因为它和 [2,0] 同行。
2. 移除石头 [2,0] ，因为它和 [0,0] 同列。
3. 移除石头 [0,2] ，因为它和 [0,0] 同行。
石头 [0,0] 和 [1,1] 不能移除，因为它们没有与另一块石头同行/列。</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>stones = [[0,0]]
<strong>输出：</strong>0
<strong>解释：</strong>[0,0] 是平面上唯一一块石头，所以不可以移除它。</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= stones.length <= 1000</code></li>
	<li><code>0 <= x<sub>i</sub>, y<sub>i</sub> <= 10<sup>4</sup></code></li>
	<li>不会有两块石头放在同一个坐标点上</li>
</ul>

## 解题思路（中文）

### 方法一：并查集

> **思考**
>
> 同行或同列的石头可互相到达，一个连通块最后只能留一块，故答案为 $n$ 减去连通块数。两两检查是否同行同列并入并查集，成功合并的次数即为可移除数。

我们可以用并查集维护石头之间的关系。如果两块石头在同一行或同一列，我们就认为它们之间有关系，可以通过并查集将它们连接起来。最后，我们统计并查集中有多少个连通分量，这个数值就是可以剩余的石头的数量，那么总共可以移除的石头数量就是石头总数减去剩余的石头数量。我们也可以在合并的时候，记录成功合并的次数，这个次数就是可以移除的石头的数量。

时间复杂度 $O(n^2 \alpha(n))$，空间复杂度 $O(n)$。其中 $n$ 为石头的数量。

## Solution Explanation (English)

### Solution 1: Union-Find

> **Thinking**
>
> Stones that share a row or column can reach each other. One stone remains per component, so the answer is $n$ minus the number of components. Union every pair that shares a row or column; each successful union is one removable stone.

We can use a union-find data structure to maintain the relationships between stones. If two stones are in the same row or column, we consider them to be connected and use the union-find to link them together. In the end, we count how many connected components there are in the union-find, which corresponds to the number of stones that can remain. Therefore, the total number of stones that can be removed is the total number of stones minus the number of stones that can remain. We can also record the number of successful unions during the merge process, which equals the number of stones that can be removed.

The time complexity is $O(n^2 \alpha(n))$, and the space complexity is $O(n)$, where $n$ is the number of stones.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入石头坐标 stones"]) --> A["初始化含 n 个节点的并查集"]
    A --> B["枚举石头对 (i, j)"]
    B --> C{"同行或同列 (x1==x2 或 y1==y2)?"}
    C -->|"是"| D["并查集合并 i 与 j, 合并成功计数加 1"]
    C -->|"否"| B
    D --> Z(["返回成功合并次数 (n 减连通块数)"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[947 Most Stones Removed with Same Row or Column.js](./947%20Most%20Stones%20Removed%20with%20Same%20Row%20or%20Column.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/most-stones-removed-with-same-row-or-column/description/
 */

/**
 * @param {number[][]} stones
 * @return {number}
 */
function removeStones(stones) {
    const n = stones.length;
    const g = Array.from({ length: n }, () => []);

    for (let i = 0; i < n; i++) {
        const [y, x] = stones[i];
        for (let j = i + 1; j < n; j++) {
            if (y === stones[j][0] || x === stones[j][1]) {
                g[i].push(j);
                g[j].push(i);
            }
        }
    }

    const bfs = i => {
        const seen = new Set();

        let q = [i];
        while (q.length) {
            const qNext = [];

            for (const i of q) {
                if (seen.has(i)) continue;
                seen.add(i);
                set.delete(i);
                qNext.push(...g[i]);
            }

            q = qNext;
        }
    };

    const set = new Set(Array.from({ length: n }, (_, i) => i));
    let ans = n;
    for (const i of set) {
        bfs(i);
        ans--;
    }

    return ans;
}
```

### Go

> 源码：[947 Most Stones Removed with Same Row or Column.go](./947%20Most%20Stones%20Removed%20with%20Same%20Row%20or%20Column.go)

```go
// @desc see:https://leetcode.com/problems/most-stones-removed-with-same-row-or-column/description/

type unionFind struct {
	p, size []int
}

func newUnionFind(n int) *unionFind {
	p := make([]int, n)
	size := make([]int, n)
	for i := range p {
		p[i] = i
		size[i] = 1
	}
	return &unionFind{p, size}
}

func (uf *unionFind) find(x int) int {
	if uf.p[x] != x {
		uf.p[x] = uf.find(uf.p[x])
	}
	return uf.p[x]
}

func (uf *unionFind) union(a, b int) bool {
	pa, pb := uf.find(a), uf.find(b)
	if pa == pb {
		return false
	}
	if uf.size[pa] > uf.size[pb] {
		uf.p[pb] = pa
		uf.size[pa] += uf.size[pb]
	} else {
		uf.p[pa] = pb
		uf.size[pb] += uf.size[pa]
	}
	return true
}

func removeStones(stones [][]int) (ans int) {
	n := len(stones)
	uf := newUnionFind(n)
	for i, s1 := range stones {
		for j, s2 := range stones[:i] {
			if s1[0] == s2[0] || s1[1] == s2[1] {
				if uf.union(i, j) {
					ans++
				}
			}
		}
	}
	return
}
```

### Rust

> 源码：[947 Most Stones Removed with Same Row or Column.rs](./947%20Most%20Stones%20Removed%20with%20Same%20Row%20or%20Column.rs)

```rust
// @desc see:https://leetcode.com/problems/most-stones-removed-with-same-row-or-column/description/

use std::collections::{HashMap, VecDeque};
use std::mem;

impl Solution {
    pub fn remove_stones(stones: Vec<Vec<i32>>) -> i32 {
        let n = stones.len();
        let mut graph = vec![Vec::new(); n];
        let mut connections = HashMap::with_capacity(n * 2);

        for (i, stone) in stones.iter().enumerate() {
            let [x, y] = stone.as_slice().try_into().unwrap();

            for key in [x, !y] {
                connections
                    .entry(key)
                    .and_modify(|prev| {
                        let prev = mem::replace(prev, i);

                        graph[prev].push(i);
                        graph[i].push(prev);
                    })
                    .or_insert(i);
            }
        }

        let mut components = 0;
        let mut queue = VecDeque::new();
        let mut visited = vec![false; n];

        for i in 0..n {
            if let value @ false = &mut visited[i] {
                *value = true;
                components += 1;

                let mut node = i;

                loop {
                    for &next in &graph[node] {
                        if let next_value @ false = &mut visited[next] {
                            *next_value = true;
                            queue.push_back(next);
                        }
                    }

                    if let Some(next) = queue.pop_front() {
                        node = next;
                    } else {
                        break;
                    }
                }
            }
        }

        (n - components) as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #947](https://leetcode.cn/problems/most-stones-removed-with-same-row-or-column/description/) · [LeetCode #947](https://leetcode.com/problems/most-stones-removed-with-same-row-or-column/description/)。
