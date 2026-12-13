# [1036. 逃离大迷宫 (Escape a Large Maze)](https://leetcode.cn/problems/escape-a-large-maze/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`深度优先搜索`、`广度优先搜索`、`数组`、`哈希表`、`双向搜索`
>
> [力扣中文题面](https://leetcode.cn/problems/escape-a-large-maze/description/) · [LeetCode 英文题面](https://leetcode.com/problems/escape-a-large-maze/description/) | 源码：[JavaScript](./1036%20Escape%20a%20Large%20Maze.js) · [Go](./1036%20Escape%20a%20Large%20Maze.go) · [Rust](./1036%20Escape%20a%20Large%20Maze.rs)

## 题目描述

<p>在一个 10<sup>6</sup> x 10<sup>6</sup> 的网格中，每个网格上方格的坐标为 <code>(x, y)</code> 。</p>

<p>现在从源方格 <code>source = [s<sub>x</sub>, s<sub>y</sub>]</code> 开始出发，意图赶往目标方格 <code>target = [t<sub>x</sub>, t<sub>y</sub>]</code> 。数组 <code>blocked</code> 是封锁的方格列表，其中每个 <code>blocked[i] = [x<sub>i</sub>, y<sub>i</sub>]</code> 表示坐标为 <code>(x<sub>i</sub>, y<sub>i</sub>)</code> 的方格是禁止通行的。</p>

<p>每次移动，都可以走到网格中在四个方向上相邻的方格，只要该方格 <strong>不</strong> 在给出的封锁列表 <code>blocked</code> 上。同时，不允许走出网格。</p>

<p>只有在可以通过一系列的移动从源方格 <code>source</code> 到达目标方格 <code>target</code> 时才返回 <code>true</code>。否则，返回 <code>false</code>。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>blocked = [[0,1],[1,0]], source = [0,0], target = [0,2]
<strong>输出：</strong>false
<strong>解释：</strong>
从源方格无法到达目标方格，因为我们无法在网格中移动。
无法向北或者向东移动是因为方格禁止通行。
无法向南或者向西移动是因为不能走出网格。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>blocked = [], source = [0,0], target = [999999,999999]
<strong>输出：</strong>true
<strong>解释：</strong>
因为没有方格被封锁，所以一定可以到达目标方格。
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>0 <= blocked.length <= 200</code></li>
	<li><code>blocked[i].length == 2</code></li>
	<li><code>0 <= x<sub>i</sub>, y<sub>i</sub> < 10<sup>6</sup></code></li>
	<li><code>source.length == target.length == 2</code></li>
	<li><code>0 <= s<sub>x</sub>, s<sub>y</sub>, t<sub>x</sub>, t<sub>y</sub> < 10<sup>6</sup></code></li>
	<li><code>source != target</code></li>
	<li>题目数据保证 <code>source</code> 和 <code>target</code> 不在封锁列表内</li>
</ul>

## 解题思路（中文）

### 方法一：DFS

> **思考**
>
> 网格为 $10^6\times 10^6$，不能建图。障碍至多 $200$ 个，它们围住的区域面积不超过 $|\textit{blocked}|^2/2$，因此从一点出发只要走到足够多的格子，就说明没有被围死。
>
> 分别从起点与终点做深度优先：碰到对方则通路存在；访问数超过该上界则已绕出包围。两侧都能走出去（或相遇）才算可逃。
>
> 障碍放入集合以便 $O(1)$ 判断，搜索空间与障碍规模的平方同阶。

题目相当于在一个 $10^6 \times 10^6$ 的网格中，给定源点和目标点，以及一小部分被封锁的点，问是否可以从源点到达目标点。

由于被封锁的点数量很少，最终能封锁的区域大小不超过 $|\textit{blocked}|^2 / 2$，因此，我们可以从源点和目标点出发，进行深度优先搜索，直到搜索到目标点或者搜索到的点数超过 $|\textit{blocked}|^2 / 2$，如果都满足，则返回 $\textit{true}$。否则返回 $\textit{false}$。

时间复杂度 $O(m)$，空间复杂度 $O(m)$。其中 $m$ 是被封锁的区域的大小，本题中 $m \leq |\textit{blocked}|^2 / 2 = 200^2 / 2 = 20000$。

## Solution Explanation (English)

### Solution 1: DFS

> **Thinking**
>
> A $10^6\times 10^6$ grid cannot be materialized. At most $200$ blocked cells enclose an area of at most $|\textit{blocked}|^2/2$, so visiting more cells than that from a source means it is not trapped.
>
> DFS from the source and from the target: meeting the other point succeeds; exceeding the area bound means we escaped the enclosure. Both sides must escape (or meet).
>
> Blocked cells sit in a set for $O(1)$ tests; the search size is quadratic in the number of obstacles.

The problem can be interpreted as determining whether it is possible to move from a source point to a target point in a $10^6 \times 10^6$ grid, given a small number of blocked points.

Since the number of blocked points is small, the maximum area that can be blocked is no more than $|\textit{blocked}|^2 / 2$. Therefore, we can perform a depth-first search (DFS) starting from both the source and the target points. The search continues until either the target point is reached or the number of visited points exceeds $|\textit{blocked}|^2 / 2$. If either condition is satisfied, return $\textit{true}$. Otherwise, return $\textit{false}$.

The time complexity is $O(m)$, and the space complexity is $O(m)$, where $m$ is the size of the blocked region. In this problem, $m \leq |\textit{blocked}|^2 / 2 = 200^2 / 2 = 20000$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 blocked, source, target"]) --> A["障碍存入集合 s, 计算最大可围面积 m = len^2 / 2"]
    A --> B["从 source 启动限量 DFS 检验能否冲出或直达 target"]
    B --> C{"起点搜索成功?"}
    C -->|"否"| D(["被围死返回 false"])
    C -->|"是"| E["从 target 启动限量 DFS 检验能否冲出或直达 source"]
    E --> F{"终点搜索也成功?"}
    F -->|"是"| G(["返回 true"])
    F -->|"否"| D
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1036 Escape a Large Maze.js](./1036%20Escape%20a%20Large%20Maze.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/escape-a-large-maze/description/
 */

/**
 * @param {number[][]} blocked
 * @param {number[]} source
 * @param {number[]} target
 * @return {boolean}
 */
function isEscapePossible(blocked, source, target) {
    const n = 10 ** 6;
    const m = blocked.length ** 2 >> 1;
    const dirs = [
        -1,
        0,
        1,
        0,
        -1
    ];
    const s = new Set();
    const f = (i, j)=>i * n + j;
    for (const [x, y] of blocked){
        s.add(f(x, y));
    }
    const dfs = (sx, sy, tx, ty, vis)=>{
        vis.add(f(sx, sy));
        if (vis.size > m) {
            return true;
        }
        for(let k = 0; k < 4; k++){
            const x = sx + dirs[k], y = sy + dirs[k + 1];
            if (x >= 0 && x < n && y >= 0 && y < n) {
                if (x === tx && y === ty) {
                    return true;
                }
                const key = f(x, y);
                if (!s.has(key) && !vis.has(key) && dfs(x, y, tx, ty, vis)) {
                    return true;
                }
            }
        }
        return false;
    };
    return dfs(source[0], source[1], target[0], target[1], new Set()) && dfs(target[0], target[1], source[0], source[1], new Set());
}
```

### Go

> 源码：[1036 Escape a Large Maze.go](./1036%20Escape%20a%20Large%20Maze.go)

```go
// @desc see:https://leetcode.com/problems/escape-a-large-maze/description/

func isEscapePossible(blocked [][]int, source []int, target []int) bool {
	const n = 1_000_000
	m := len(blocked) * len(blocked) / 2
	dirs := [5]int{-1, 0, 1, 0, -1}

	f := func(i, j int) int64 {
		return int64(i*n + j)
	}

	s := make(map[int64]bool)
	for _, b := range blocked {
		s[f(b[0], b[1])] = true
	}

	var dfs func(sx, sy, tx, ty int, vis map[int64]bool) bool
	dfs = func(sx, sy, tx, ty int, vis map[int64]bool) bool {
		key := f(sx, sy)
		vis[key] = true
		if len(vis) > m {
			return true
		}
		for k := 0; k < 4; k++ {
			x, y := sx+dirs[k], sy+dirs[k+1]
			if x >= 0 && x < n && y >= 0 && y < n {
				if x == tx && y == ty {
					return true
				}
				key := f(x, y)
				if !s[key] && !vis[key] && dfs(x, y, tx, ty, vis) {
					return true
				}
			}
		}
		return false
	}

	sx, sy := source[0], source[1]
	tx, ty := target[0], target[1]
	return dfs(sx, sy, tx, ty, map[int64]bool{}) && dfs(tx, ty, sx, sy, map[int64]bool{})
}
```

### Rust

> 源码：[1036 Escape a Large Maze.rs](./1036%20Escape%20a%20Large%20Maze.rs)

```rust
// @desc see:https://leetcode.com/problems/escape-a-large-maze/description/

use std::collections::HashSet;

impl Solution {
    pub fn is_escape_possible(blocked: Vec<Vec<i32>>, source: Vec<i32>, target: Vec<i32>) -> bool {
        const N: i64 = 1_000_000;
        let m = (blocked.len() * blocked.len()) as i64 / 2;

        let f = |i: i64, j: i64| -> i64 { i * N + j };

        let mut s: HashSet<i64> = HashSet::new();
        for b in &blocked {
            s.insert(f(b[0] as i64, b[1] as i64));
        }

        fn dfs(
            sx: i64,
            sy: i64,
            tx: i64,
            ty: i64,
            s: &HashSet<i64>,
            m: i64,
            vis: &mut HashSet<i64>,
        ) -> bool {
            static DIRS: [i64; 5] = [-1, 0, 1, 0, -1];
            let key = sx * 1_000_000 + sy;
            vis.insert(key);
            if vis.len() as i64 > m {
                return true;
            }
            for k in 0..4 {
                let x = sx + DIRS[k];
                let y = sy + DIRS[k + 1];
                let key = x * 1_000_000 + y;
                if x >= 0 && x < 1_000_000 && y >= 0 && y < 1_000_000 {
                    if x == tx && y == ty {
                        return true;
                    }
                    if !s.contains(&key) && vis.insert(key) && dfs(x, y, tx, ty, s, m, vis) {
                        return true;
                    }
                }
            }
            false
        }

        dfs(
            source[0] as i64,
            source[1] as i64,
            target[0] as i64,
            target[1] as i64,
            &s,
            m,
            &mut HashSet::new(),
        ) && dfs(
            target[0] as i64,
            target[1] as i64,
            source[0] as i64,
            source[1] as i64,
            &s,
            m,
            &mut HashSet::new(),
        )
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1036](https://leetcode.cn/problems/escape-a-large-maze/description/) · [LeetCode #1036](https://leetcode.com/problems/escape-a-large-maze/description/)。
