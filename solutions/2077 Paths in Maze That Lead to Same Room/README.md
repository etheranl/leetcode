# [2077. 殊途同归 (Paths in Maze That Lead to Same Room) 🔒](https://leetcode.cn/problems/paths-in-maze-that-lead-to-same-room/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`图`
>
> [力扣中文题面](https://leetcode.cn/problems/paths-in-maze-that-lead-to-same-room/description/) · [LeetCode 英文题面](https://leetcode.com/problems/paths-in-maze-that-lead-to-same-room/description/) | 源码：[JavaScript](./2077%20Paths%20in%20Maze%20That%20Lead%20to%20Same%20Room.js) · [Go](./2077%20Paths%20in%20Maze%20That%20Lead%20to%20Same%20Room.go) · [Rust](./2077%20Paths%20in%20Maze%20That%20Lead%20to%20Same%20Room.rs)

## 题目描述

<p>迷宫由 <code>n</code> 个从 <code>1</code> 到 <code>n</code> 的房间组成，有些房间由走廊连接。给定一个二维整数数组 <code>corridors</code>，其中 <code>corridors[i] = [room1<sub>i</sub>, room2<sub>i</sub>]</code>&nbsp;表示有一条走廊连接 <code>room1<sub>i</sub></code> 和<code>room2<sub>i</sub></code>，允许迷宫中的一个人从 <code>room1<sub>i</sub></code> 到 <code>room2<sub>i</sub></code> ，<strong>反之亦然</strong>。</p>

<p>迷宫的设计者想知道迷宫有多让人困惑。迷宫的&nbsp;<strong>混乱分数&nbsp;</strong>是&nbsp;<strong>长度为 3</strong> 的不同的环的数量。</p>

<ul>
	<li>例如, <code>1 → 2 → 3 → 1</code>&nbsp;是长度为 3 的环, 但&nbsp;<code>1 → 2 → 3 → 4</code> 和&nbsp;<code>1 → 2 → 3 → 2 → 1</code> 不是。</li>
</ul>

<p>如果在第一个环中访问的一个或多个房间&nbsp;<strong>不在&nbsp;</strong>第二个环中，则认为两个环是&nbsp;<strong>不同&nbsp;</strong>的。</p>

<p data-group="1-1">返回<em>迷宫的混乱分数</em>。</p>

<p><strong class="example">示例 1:</strong></p>
<img src="./images/image-20211114164827-1.png" style="width: 440px; height: 350px;" />
<pre>
<strong>输入:</strong> n = 5, corridors = [[1,2],[5,2],[4,1],[2,4],[3,1],[3,4]]
<strong>输出:</strong> 2
<strong>解释:</strong>
一个长度为 3 的环为 4→1→3→4，用红色表示。
注意，这是与 3→4→1→3 或 1→3→4→1 相同的环，因为房间是相同的。
另一个长度为 3 的环为 1→2→4→1，用蓝色表示。
因此，有两个长度为 3 的不同的环。
</pre>

<p><strong class="example">示例&nbsp;2:</strong></p>
<img src="./images/image-20211114164851-2.png" style="width: 329px; height: 250px;" />
<pre>
<strong>输入:</strong> n = 4, corridors = [[1,2],[3,4]]
<strong>输出:</strong> 0
<strong>解释:</strong>
没有长度为 3 的环。</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>2 &lt;= n &lt;= 1000</code></li>
	<li><code>1 &lt;= corridors.length &lt;= 5 * 10<sup>4</sup></code></li>
	<li><code>corridors[i].length == 2</code></li>
	<li><code>1 &lt;= room1<sub>i</sub>, room2<sub>i</sub> &lt;= n</code></li>
	<li><code>room1<sub>i</sub> != room2<sub>i</sub></code></li>
	<li>
	<p data-group="1-1">没有重复的走廊。</p>
	</li>
</ul>

## 解题思路（中文）

### 方法一：哈希表

> **思考**
>
> 要数长度为 $3$ 的环。走廊给出无向边，邻接用集合存储以便 $O(1)$ 判边。对每个点枚举其邻居的无序对，若该对也相邻则构成三角形。
>
> 每个环被三个顶点各计一次，答案除以 $3$。

长度为 `3` 的环，由三个顶点、三条边组成。我们假设三个顶点分别为 `a`, `b`, `c`。

那么一定存在 `c <=> a`，`c <=> b` 以及 `a <=> b`，即环中的每个点都与其他两点直接相连。我们可以用哈希表来存放每个点的相邻点。

由于环的长度为 `3`，每个相同的环会被重复统计 `3` 次，因此答案需除以 `3`。

时间复杂度 $O(n^2)$，空间复杂度 $O(n)$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Count 3-cycles. Store undirected edges in adjacency sets for $O(1)$ tests. For each vertex, try unordered pairs of neighbors and keep those that are themselves adjacent.
>
> Each triangle is counted three times, so divide by $3$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入房间数 n 与走廊 corridors"]) --> A["用哈希集合建无向邻接表 graph"]
    A --> B["枚举顶点 i 及其相邻两顶点 a, b"]
    B --> C{"graph[a] 中存在 b?"}
    C -->|"是"| D["构成三元环, 环计数 cycles 加 1"]
    C -->|"否"| B
    D --> B
    B -->|"枚举结束"| E["将重复统计数除以对应倍数得环数"]
    E --> Z(["返回长度为 3 的环总数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2077 Paths in Maze That Lead to Same Room.js](./2077%20Paths%20in%20Maze%20That%20Lead%20to%20Same%20Room.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/paths-in-maze-that-lead-to-same-room/description/
 */

/**
 * @param {number} n
 * @param {number[][]} corridors
 * @return {number}
 */
var numberOfPaths = function(n, corridors) {
  const graph = Array.from({ length: n + 1 }, () => new Set());

  for (const [room1, room2] of corridors) {
    graph[room1].add(room2);
    graph[room2].add(room1);
  }

  let cycles = 0;

  for (let i = 1; i <= n; i++) {
    const neighbors = Array.from(graph[i]);

    for (let j = 0; j < neighbors.length; j++) {
      for (let k = j + 1; k < neighbors.length; k++) {
        const neighbor1 = neighbors[j];
        const neighbor2 = neighbors[k];

        if (neighbor1 > i && neighbor2 > i && graph[neighbor1].has(neighbor2)) {
          cycles++;
        }
      }
    }
  }

  return cycles;
};
```

### Go

> 源码：[2077 Paths in Maze That Lead to Same Room.go](./2077%20Paths%20in%20Maze%20That%20Lead%20to%20Same%20Room.go)

```go
// @desc see:https://leetcode.com/problems/paths-in-maze-that-lead-to-same-room/description/

func numberOfPaths(n int, corridors [][]int) int {
	g := make([]map[int]bool, n+1)
	for i := range g {
		g[i] = make(map[int]bool)
	}
	for _, c := range corridors {
		a, b := c[0], c[1]
		g[a][b] = true
		g[b][a] = true
	}
	ans := 0
	for c := 1; c <= n; c++ {
		nxt := []int{}
		for v := range g[c] {
			nxt = append(nxt, v)
		}
		m := len(nxt)
		for i := 0; i < m; i++ {
			for j := i + 1; j < m; j++ {
				a, b := nxt[i], nxt[j]
				if g[b][a] {
					ans++
				}
			}
		}
	}
	return ans / 3
}
```

### Rust

> 源码：[2077 Paths in Maze That Lead to Same Room.rs](./2077%20Paths%20in%20Maze%20That%20Lead%20to%20Same%20Room.rs)

```rust
// @desc see:https://leetcode.com/problems/paths-in-maze-that-lead-to-same-room/description/

use std::collections::HashSet;

impl Solution {
    pub fn number_of_paths(n: i32, corridors: Vec<Vec<i32>>) -> i32 {
        let n = n as usize;
        let mut g = vec![HashSet::new(); n + 1];
        for c in &corridors {
            let a = c[0] as usize;
            let b = c[1] as usize;
            g[a].insert(b);
            g[b].insert(a);
        }
        let mut ans = 0;
        for c in 1..=n {
            let nxt: Vec<usize> = g[c].iter().copied().collect();
            let m = nxt.len();
            for i in 0..m {
                for j in (i + 1)..m {
                    if g[nxt[j]].contains(&nxt[i]) {
                        ans += 1;
                    }
                }
            }
        }
        ans / 3
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- 题目来源：[力扣中文 #2077](https://leetcode.cn/problems/paths-in-maze-that-lead-to-same-room/description/) · [LeetCode #2077](https://leetcode.com/problems/paths-in-maze-that-lead-to-same-room/description/)。
