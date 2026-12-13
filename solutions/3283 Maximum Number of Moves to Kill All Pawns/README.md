# [3283. 吃掉所有兵需要的最多移动次数 (Maximum Number of Moves to Kill All Pawns)](https://leetcode.cn/problems/maximum-number-of-moves-to-kill-all-pawns/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`位运算`、`广度优先搜索`、`数组`、`数学`、`位掩码`、`博弈`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-number-of-moves-to-kill-all-pawns/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-number-of-moves-to-kill-all-pawns/description/) | 源码：[JavaScript](./3283%20Maximum%20Number%20of%20Moves%20to%20Kill%20All%20Pawns.js) · [Go](./3283%20Maximum%20Number%20of%20Moves%20to%20Kill%20All%20Pawns.go) · [Rust](./3283%20Maximum%20Number%20of%20Moves%20to%20Kill%20All%20Pawns.rs)

## 题目描述

<p>给你一个&nbsp;<code>50 x 50</code>&nbsp;的国际象棋棋盘，棋盘上有 <strong>一个</strong>&nbsp;马和一些兵。给你两个整数&nbsp;<code>kx</code> 和&nbsp;<code>ky</code>&nbsp;，其中&nbsp;<code>(kx, ky)</code>&nbsp;表示马所在的位置，同时还有一个二维数组&nbsp;<code>positions</code>&nbsp;，其中&nbsp;<code>positions[i] = [x<sub>i</sub>, y<sub>i</sub>]</code>&nbsp;表示第 <code>i</code>&nbsp;个兵在棋盘上的位置。</p>

<p>Alice 和 Bob 玩一个回合制游戏，Alice 先手。玩家的一次操作中，可以执行以下操作：</p>

<ul>
	<li>玩家选择一个仍然在棋盘上的兵，然后移动马，通过 <strong>最少</strong>&nbsp;的 <strong>步数</strong> 吃掉这个兵。<strong>注意</strong>&nbsp;，玩家可以选择&nbsp;<strong>任意</strong>&nbsp;一个兵，<strong>不一定</strong>&nbsp;要选择从马的位置出发&nbsp;<strong>最少</strong>&nbsp;移动步数的兵。</li>
	<li><span>在马吃兵的过程中，马 <strong>可能</strong>&nbsp;会经过一些其他兵的位置，但这些兵 <strong>不会</strong>&nbsp;被吃掉。<strong>只有</strong>&nbsp;选中的兵在这个回合中被吃掉。</span></li>
</ul>

<p>Alice 的目标是 <strong>最大化</strong>&nbsp;两名玩家的 <strong>总</strong>&nbsp;移动次数，直到棋盘上不再存在兵，而 Bob 的目标是 <strong>最小化</strong>&nbsp;总移动次数。</p>

<p>假设两名玩家都采用 <strong>最优</strong>&nbsp;策略，请你返回可以达到的 <strong>最大</strong>&nbsp;总移动次数。</p>

<p>在一次&nbsp;<strong>移动</strong>&nbsp;中，如下图所示，马有 8 个可以移动到的位置，每个移动位置都是沿着坐标轴的一个方向前进 2 格，然后沿着垂直的方向前进 1 格。</p>

<p><img src="./images/chess_knight.jpg" style="width: 275px; height: 273px;" /></p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>kx = 1, ky = 1, positions = [[0,0]]</span></p>

<p><span class="example-io"><b>输出：</b>4</span></p>

<p><strong>解释：</strong></p>

<p><img alt="" src="./images/gif3.gif" style="width: 275px; height: 275px;" /></p>

<p>马需要移动 4 步吃掉&nbsp;<code>(0, 0)</code>&nbsp;处的兵。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>kx = 0, ky = 2, positions = [[1,1],[2,2],[3,3]]</span></p>

<p><span class="example-io"><b>输出：</b>8</span></p>

<p><strong>解释：</strong></p>

<p><strong><img alt="" src="./images/gif4.gif" style="width: 320px; height: 320px;" /></strong></p>

<ul>
	<li>Alice 选择&nbsp;<code>(2, 2)</code>&nbsp;处的兵，移动马吃掉它需要 2 步：<code>(0, 2) -&gt; (1, 4) -&gt; (2, 2)</code>&nbsp;。</li>
	<li>Bob 选择&nbsp;<code>(3, 3)</code>&nbsp;处的兵，移动马吃掉它需要 2 步：<code>(2, 2) -&gt; (4, 1) -&gt; (3, 3)</code>&nbsp;。</li>
	<li>Alice 选择&nbsp;<code>(1, 1)</code>&nbsp;处的兵，移动马吃掉它需要 4 步：<code>(3, 3) -&gt; (4, 1) -&gt; (2, 2) -&gt; (0, 3) -&gt; (1, 1)</code>&nbsp;。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>kx = 0, ky = 0, positions = [[1,2],[2,4]]</span></p>

<p><span class="example-io"><b>输出：</b>3</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>Alice 选择&nbsp;<code>(2, 4)</code>&nbsp;处的兵，移动马吃掉它需要 2 步：<code>(0, 0) -&gt; (1, 2) -&gt; (2, 4)</code>&nbsp;。注意，<code>(1, 2)</code>&nbsp;处的兵不会被吃掉。</li>
	<li>Bob 选择&nbsp;<code>(1, 2)</code>&nbsp;处的兵，移动马吃掉它需要 1 步：<code>(2, 4) -&gt; (1, 2)</code>&nbsp;。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>0 &lt;= kx, ky &lt;= 49</code></li>
	<li><code>1 &lt;= positions.length &lt;= 15</code></li>
	<li><code>positions[i].length == 2</code></li>
	<li><code>0 &lt;= positions[i][0], positions[i][1] &lt;= 49</code></li>
	<li><code>positions[i]</code>&nbsp;两两互不相同。</li>
	<li>输入保证对于所有&nbsp;<code>0 &lt;= i &lt; positions.length</code>&nbsp;，都有&nbsp;<code>positions[i] != [kx, ky]</code>&nbsp;。</li>
</ul>

## 解题思路（中文）

### 方法一：BFS + 状态压缩 + 记忆化搜索

> **思考**
>
> 马要轮流吃光至多 $15$ 个兵，Alice 最大化总步、Bob 最小化。棋盘 $50\times 50$，对每个兵做一次 BFS 得到马步距离；吃兵顺序是 $15!$ 量级，需状态压缩博弈。
>
> $\textit{dfs}(\textit{last},\textit{state},k)$： $\textit{last}$ 为上一个被吃的兵（初值为马的位置）， $\textit{state}$ 为剩余兵集合， $k$ 为是否 Alice。Alice 取最大、Bob 取最小，边权用预处理的 $\textit{dist}[\textit{last}][x][y]$。记忆化后状态 $O(n 2^n)$。

我们首先预处理出每个兵到棋盘上任意一个位置的马的最短距离，记录在数组 $\textit{dist}$ 中，即 $\textit{dist}[i][x][y]$ 表示第 $i$ 个兵到 $(x, y)$ 位置的马的最短距离。

接下来，我们设计一个函数 $\textit{dfs}(\textit{last}, \textit{state}, k)$，其中 $\textit{last}$ 表示上一个吃掉的兵的编号，而 $\textit{state}$ 表示当前还剩下的兵的状态，而 $k$ 表示当前是 Alice 还是 Bob 的回合。函数的返回值表示当前回合的最大移动次数。那么答案为 $\textit{dfs}(n, 2^n-1, 1)$。这里我们初始时上一个吃掉的兵的编号记为 $n$，这也是马所在的位置。

函数 $\textit{dfs}$ 的具体实现如下：

- 如果 $\textit{state} = 0$，表示没有兵了，返回 $0$；
- 如果 $k = 1$，表示当前是 Alice 的回合，我们需要找到一个兵，使得吃掉这个兵后的移动次数最大，即 $\textit{dfs}(i, \textit{state} \oplus 2^i, k \oplus 1) + \textit{dist}[\textit{last}][x][y]$；
- 如果 $k = 0$，表示当前是 Bob 的回合，我们需要找到一个兵，使得吃掉这个兵后的移动次数最小，即 $\textit{dfs}(i, \textit{state} \oplus 2^i, k \oplus 1) + \textit{dist}[\textit{last}][x][y]$。

为了避免重复计算，我们使用记忆化搜索，即使用哈希表记录已经计算过的状态。

时间复杂度 $O(nm^2 + 2^n n^2)$，空间复杂度 $O(nm^2 + 2^n n)$。其中 $n$ 和 $m$ 分别为兵的数量和棋盘的大小。

## Solution Explanation (English)

### Solution 1: BFS + State Compression + Memoization

> **Thinking**
>
> A knight eats at most $15$ pawns, Alice maximizing total steps and Bob minimizing. The board is $50\times 50$; BFS from each pawn gives knight distances. The $15!$ orders need a subset game.
>
> $\textit{dfs}(\textit{last},\textit{state},k)$: $\textit{last}$ is the last eaten pawn (initially the knight), $\textit{state}$ the remaining set, $k$ whose turn. Alice maxes, Bob mins, using $\textit{dist}[\textit{last}][x][y]$. Memoized states are $O(n 2^n)$.

First, we preprocess the shortest distance for each pawn to any position on the chessboard and record it in the array $\textit{dist}$, where $\textit{dist}[i][x][y]$ represents the shortest distance for the $i$-th pawn to the position $(x, y)$.

Next, we design a function $\textit{dfs}(\textit{last}, \textit{state}, k)$, where $\textit{last}$ represents the number of the last pawn eaten, $\textit{state}$ represents the current state of the remaining pawns, and $k$ represents whether it is Alice's or Bob's turn. The function returns the maximum number of moves for the current turn. The answer is $\textit{dfs}(n, 2^n-1, 1)$. Here, initially, the number of the last pawn eaten is $n$, which is also the position of the knight.

The specific implementation of the function $\textit{dfs}$ is as follows:

- If $\textit{state} = 0$, it means there are no pawns left, return $0$;
- If $k = 1$, it means it is Alice's turn. We need to find a pawn such that the number of moves after eating this pawn is maximized, i.e., $\textit{dfs}(i, \textit{state} \oplus 2^i, k \oplus 1) + \textit{dist}[\textit{last}][x][y]$;
- If $k = 0$, it means it is Bob's turn. We need to find a pawn such that the number of moves after eating this pawn is minimized, i.e., $\textit{dfs}(i, \textit{state} \oplus 2^i, k \oplus 1) + \textit{dist}[\textit{last}][x][y]$.

To avoid repeated calculations, we use memoization, i.e., using a hash table to record the states that have already been calculated.

The time complexity is $O(nm^2 + 2^n n^2)$, and the space complexity is $O(nm^2 + 2^n n)$, where $n$ and $m$ represent the number of pawns and the size of the chessboard, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入马起点与兵坐标 positions"]) --> A["对马与各兵分别 BFS 预处理两两最少马步 dist"]
    A --> B["定义状压记忆化搜索 dfs(last, state, turn)"]
    B --> C{"state 存在未吃兵?"}
    C -->|"否"| D["基线返回 0 步"]
    C -->|"是"| E["枚举兵 i，计算 dist[last][i] + dfs(i, 移除 i, 换手)"]
    E --> F["Alice 回合取 max，Bob 回合取 min 并写入缓存"]
    F --> Z(["返回完整博弈最值"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3283 Maximum Number of Moves to Kill All Pawns.js](./3283%20Maximum%20Number%20of%20Moves%20to%20Kill%20All%20Pawns.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-number-of-moves-to-kill-all-pawns/description/
 */

/**
 * @param {number} kx
 * @param {number} ky
 * @param {number[][]} positions
 * @return {number}
 */
var maxMoves = function(kx, ky, positions) {
  const n = positions.length;
  const M = 50;
  const dx = [1, 1, 2, 2, -1, -1, -2, -2];
  const dy = [2, -2, 1, -1, 2, -2, 1, -1];

  const dist = Array.from({ length: n + 1 }, () => new Int32Array(n));
  const board = new Int16Array(M * M);
  const queue = new Int32Array(M * M);

  for (let i = 0; i <= n; i++) {
    const sx = i < n ? positions[i][0] : kx;
    const sy = i < n ? positions[i][1] : ky;
    board.fill(-1);
    const start = sx * M + sy;
    board[start] = 0;
    queue[0] = start;
    let head = 0;
    let tail = 1;
    while (head < tail) {
      const cur = queue[head++];
      const cx = (cur / M) | 0;
      const cy = cur % M;
      const nd = board[cur] + 1;
      for (let d = 0; d < 8; d++) {
        const nx = cx + dx[d];
        const ny = cy + dy[d];
        if (nx >= 0 && nx < M && ny >= 0 && ny < M) {
          const nid = nx * M + ny;
          if (board[nid] === -1) {
            board[nid] = nd;
            queue[tail++] = nid;
          }
        }
      }
    }
    for (let j = 0; j < n; j++) {
      dist[i][j] = board[positions[j][0] * M + positions[j][1]];
    }
  }

  const totalStates = 1 << n;
  const memo = new Int32Array((n + 1) * totalStates).fill(-1);

  function dfs(last, state, isAlice) {
    if (state === 0) return 0;
    const key = (last << n) | state;
    if (memo[key] !== -1) return memo[key];

    let best = isAlice ? 0 : 1e9;
    let mask = state;
    while (mask > 0) {
      const bit = mask & -mask;
      const i = 31 - Math.clz32(bit);
      mask ^= bit;
      const cand = dist[last][i] + dfs(i, state ^ bit, isAlice ^ 1);
      if (isAlice) {
        if (cand > best) best = cand;
      } else {
        if (cand < best) best = cand;
      }
    }
    memo[key] = best;
    return best;
  }

  return dfs(n, totalStates - 1, 1);
};
```

### Go

> 源码：[3283 Maximum Number of Moves to Kill All Pawns.go](./3283%20Maximum%20Number%20of%20Moves%20to%20Kill%20All%20Pawns.go)

```go
// @desc see:https://leetcode.com/problems/maximum-number-of-moves-to-kill-all-pawns/description/

func maxMoves(kx int, ky int, positions [][]int) int {
	n := len(positions)
	const m = 50
	dx := []int{1, 1, 2, 2, -1, -1, -2, -2}
	dy := []int{2, -2, 1, -1, 2, -2, 1, -1}
	dist := make([][][]int, n+1)
	for i := range dist {
		dist[i] = make([][]int, m)
		for j := range dist[i] {
			dist[i][j] = make([]int, m)
			for k := range dist[i][j] {
				dist[i][j][k] = -1
			}
		}
	}

	for i := 0; i <= n; i++ {
		x := kx
		y := ky
		if i < n {
			x = positions[i][0]
			y = positions[i][1]
		}
		q := [][2]int{[2]int{x, y}}
		dist[i][x][y] = 0

		for step := 1; len(q) > 0; step++ {
			for k := len(q); k > 0; k-- {
				p := q[0]
				q = q[1:]
				x1, y1 := p[0], p[1]
				for j := 0; j < 8; j++ {
					x2 := x1 + dx[j]
					y2 := y1 + dy[j]
					if x2 >= 0 && x2 < m && y2 >= 0 && y2 < m && dist[i][x2][y2] == -1 {
						dist[i][x2][y2] = step
						q = append(q, [2]int{x2, y2})
					}
				}
			}
		}
	}
	f := make([][][]int, n+1)
	for i := range f {
		f[i] = make([][]int, 1<<n)
		for j := range f[i] {
			f[i][j] = make([]int, 2)
			for k := range f[i][j] {
				f[i][j][k] = -1
			}
		}
	}
	var dfs func(last, state, k int) int
	dfs = func(last, state, k int) int {
		if state == 0 {
			return 0
		}
		if f[last][state][k] != -1 {
			return f[last][state][k]
		}

		var res int
		if k == 0 {
			res = math.MaxInt32
		}

		for i, p := range positions {
			x, y := p[0], p[1]
			if (state>>i)&1 == 1 {
				t := dfs(i, state^(1<<i), k^1) + dist[last][x][y]
				if k == 1 {
					res = max(res, t)
				} else {
					res = min(res, t)
				}
			}
		}
		f[last][state][k] = res
		return res
	}

	return dfs(n, (1<<n)-1, 1)
}
```

### Rust

> 源码：[3283 Maximum Number of Moves to Kill All Pawns.rs](./3283%20Maximum%20Number%20of%20Moves%20to%20Kill%20All%20Pawns.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-number-of-moves-to-kill-all-pawns/description/

use std::collections::VecDeque;

impl Solution {
    pub fn max_moves(kx: i32, ky: i32, positions: Vec<Vec<i32>>) -> i32 {
        const M: usize = 50;
        const DIRS: [(isize, isize); 8] = [
            (1, 2),
            (1, -2),
            (2, 1),
            (2, -1),
            (-1, 2),
            (-1, -2),
            (-2, 1),
            (-2, -1),
        ];

        let n = positions.len();
        let mut dist = vec![vec![vec![-1i32; M]; M]; n + 1];

        for i in 0..=n {
            let (sx, sy) = if i < n {
                (positions[i][0] as usize, positions[i][1] as usize)
            } else {
                (kx as usize, ky as usize)
            };
            let mut q = VecDeque::new();
            q.push_back((sx, sy));
            dist[i][sx][sy] = 0;

            let mut step = 1;
            while !q.is_empty() {
                for _ in 0..q.len() {
                    let (x1, y1) = q.pop_front().unwrap();
                    for &(dx, dy) in &DIRS {
                        let x2 = x1 as isize + dx;
                        let y2 = y1 as isize + dy;
                        if x2 >= 0 && x2 < M as isize && y2 >= 0 && y2 < M as isize {
                            let (nx, ny) = (x2 as usize, y2 as usize);
                            if dist[i][nx][ny] == -1 {
                                dist[i][nx][ny] = step;
                                q.push_back((nx, ny));
                            }
                        }
                    }
                }
                step += 1;
            }
        }

        fn dfs(
            last: usize,
            state: usize,
            turn: usize,
            positions: &[Vec<i32>],
            dist: &[Vec<Vec<i32>>],
            memo: &mut [Vec<[i32; 2]>],
        ) -> i32 {
            if state == 0 {
                return 0;
            }
            if memo[last][state][turn] != -1 {
                return memo[last][state][turn];
            }
            let mut res = if turn == 0 { i32::MAX } else { 0 };
            for (i, p) in positions.iter().enumerate() {
                if ((state >> i) & 1) == 1 {
                    let t = dfs(i, state ^ (1 << i), turn ^ 1, positions, dist, memo)
                        + dist[last][p[0] as usize][p[1] as usize];
                    if turn == 1 {
                        res = res.max(t);
                    } else {
                        res = res.min(t);
                    }
                }
            }
            memo[last][state][turn] = res;
            res
        }

        let mut memo = vec![vec![[-1i32; 2]; 1 << n]; n + 1];
        dfs(n, (1 << n) - 1, 1, &positions, &dist, &mut memo)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3283](https://leetcode.cn/problems/maximum-number-of-moves-to-kill-all-pawns/description/) · [LeetCode #3283](https://leetcode.com/problems/maximum-number-of-moves-to-kill-all-pawns/description/)。
