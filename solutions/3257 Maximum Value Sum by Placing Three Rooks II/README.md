# [3257. 放三个车的价值之和最大 II (Maximum Value Sum by Placing Three Rooks II)](https://leetcode.cn/problems/maximum-value-sum-by-placing-three-rooks-ii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`、`枚举`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-value-sum-by-placing-three-rooks-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-value-sum-by-placing-three-rooks-ii/description/) | 源码：[JavaScript](./3257%20Maximum%20Value%20Sum%20by%20Placing%20Three%20Rooks%20II.js) · [Go](./3257%20Maximum%20Value%20Sum%20by%20Placing%20Three%20Rooks%20II.go) · [Rust](./3257%20Maximum%20Value%20Sum%20by%20Placing%20Three%20Rooks%20II.rs)

## 题目描述

<p>给你一个&nbsp;<code>m x n</code>&nbsp;的二维整数数组&nbsp;<code>board</code>&nbsp;，它表示一个国际象棋棋盘，其中&nbsp;<code>board[i][j]</code>&nbsp;表示格子 <code>(i, j)</code>&nbsp;的 <strong>价值</strong>&nbsp;。</p>

<p>处于 <strong>同一行</strong>&nbsp;或者 <strong>同一列</strong>&nbsp;车会互相 <strong>攻击</strong>&nbsp;。你需要在棋盘上放三个车，确保它们两两之间都&nbsp;<b>无法互相攻击</b>&nbsp;。</p>

<p>请你返回满足上述条件下，三个车所在格子 <strong>值</strong>&nbsp;之和 <strong>最大</strong>&nbsp;为多少。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>board = </span>[[-3,1,1,1],[-3,1,-3,1],[-3,2,1,1]]</p>

<p><b>输出：</b>4</p>

<p><strong>解释：</strong></p>

<p><img alt="" src="https://fastly.jsdelivr.net/gh/doocs/leetcode@main/solution/3200-3299/3257.Maximum%20Value%20Sum%20by%20Placing%20Three%20Rooks%20II/images/rooks2.png" style="width: 294px; height: 450px;" /></p>

<p>我们可以将车分别放在格子&nbsp;<code>(0, 2)</code>&nbsp;，<code>(1, 3)</code>&nbsp;和&nbsp;<code>(2, 1)</code>&nbsp;处，价值之和为&nbsp;<code>1 + 1 + 2 = 4</code>&nbsp;。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>board = [[1,2,3],[4,5,6],[7,8,9]]</span></p>

<p><span class="example-io"><b>输出：</b>15</span></p>

<p><strong>解释：</strong></p>

<p>我们可以将车分别放在格子&nbsp;<code>(0, 0)</code>&nbsp;，<code>(1, 1)</code>&nbsp;和&nbsp;<code>(2, 2)</code>&nbsp;处，价值之和为&nbsp;<code>1 + 5 + 9 = 15</code>&nbsp;。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>board = [[1,1,1],[1,1,1],[1,1,1]]</span></p>

<p><span class="example-io"><b>输出：</b>3</span></p>

<p><strong>解释：</strong></p>

<p>我们可以将车分别放在格子&nbsp;<code>(0, 2)</code>&nbsp;，<code>(1, 1)</code>&nbsp;和&nbsp;<code>(2, 0)</code>&nbsp;处，价值之和为&nbsp;<code>1 + 1 + 1 = 3</code>&nbsp;。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>3 &lt;= m == board.length &lt;= 500</code></li>
	<li><code>3 &lt;= n == board[i].length &lt;= 500</code></li>
	<li><code>-10<sup>9</sup> &lt;= board[i][j] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 与 I 相同，但边长达 $500$，即使每行留常数个候选，枚举行三元组仍偏紧，需要按列再筛最大，或对全局最大格点做有限枚举。
>
> 核心仍是三枚车行列互异，候选从「每行/每列前几大」中取，避免扫描整盘。题面暂无实现代码，思考依此缩小候选后再验证冲突。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Same as I, but the side length is $500$, so even a few candidates per row make row-triple enumeration tight. We further keep top cells per column, or enumerate only globally large cells.
>
> The rooks still need distinct rows and columns; candidates come from the top few of each row or column. There is no implementation in the tree yet; the reasoning is to shrink candidates, then check conflicts.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入大尺寸棋盘 board"]) --> A["每行仅保留前 3 大格点，并按列筛最大候选"]
    A --> B["缩小全盘候选格点至有限集合"]
    B --> C["枚举三枚车的候选格点组合"]
    C --> D{"三枚车行号互异且列号互异?"}
    D -->|"是"| E["更新最大价值和 ans"]
    D -->|"否"| C
    E --> C
    C -->|"枚举结束"| Z(["返回全局最大价值和 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3257 Maximum Value Sum by Placing Three Rooks II.js](./3257%20Maximum%20Value%20Sum%20by%20Placing%20Three%20Rooks%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-value-sum-by-placing-three-rooks-ii/description/
 */

/**
 * @param {number[][]} board
 * @return {number}
 */
var maximumValueSum = function(board) {
  const m = board.length;
  const n = board[0].length;
  const colTop = Array.from({ length: n }, () => []);

  for (let i = 0; i < m; i++) {
    const row = board[i];
    let v1 = -Infinity, c1 = -1;
    let v2 = -Infinity, c2 = -1;
    let v3 = -Infinity, c3 = -1;
    for (let j = 0; j < n; j++) {
      const v = row[j];
      if (v >= v1) {
        v3 = v2; c3 = c2;
        v2 = v1; c2 = c1;
        v1 = v; c1 = j;
      } else if (v >= v2) {
        v3 = v2; c3 = c2;
        v2 = v; c2 = j;
      } else if (v > v3) {
        v3 = v; c3 = j;
      }
    }
    const top3 = [[v1, i, c1], [v2, i, c2], [v3, i, c3]];
    for (let t = 0; t < 3; t++) {
      const entry = top3[t];
      const arr = colTop[entry[2]];
      arr.push(entry);
      for (let p = arr.length - 1; p > 0 && arr[p][0] > arr[p - 1][0]; p--) {
        const tmp = arr[p];
        arr[p] = arr[p - 1];
        arr[p - 1] = tmp;
      }
      if (arr.length > 3) arr.pop();
    }
  }

  const all = [];
  for (let j = 0; j < n; j++) {
    const arr = colTop[j];
    for (let t = 0; t < arr.length; t++) all.push(arr[t]);
  }
  all.sort((a, b) => b[0] - a[0]);
  const lim = Math.min(all.length, 11);

  let ans = -Infinity;
  for (let a = 0; a < lim; a++) {
    const [va, ra, ca] = all[a];
    for (let b = a + 1; b < lim; b++) {
      const [vb, rb, cb] = all[b];
      if (ra === rb || ca === cb) continue;
      for (let c = b + 1; c < lim; c++) {
        const [vc, rc, cc] = all[c];
        if (rc === ra || rc === rb || cc === ca || cc === cb) continue;
        const s = va + vb + vc;
        if (s > ans) ans = s;
      }
    }
  }
  return ans;
};
```

### Go

> 源码：[3257 Maximum Value Sum by Placing Three Rooks II.go](./3257%20Maximum%20Value%20Sum%20by%20Placing%20Three%20Rooks%20II.go)

```go
// @desc see:https://leetcode.com/problems/maximum-value-sum-by-placing-three-rooks-ii/description/

import (
	"math"
	"math/bits"
	"slices"
)
func maxScore(grid [][]int) int {
	pos := map[int]int{}
	for i, row := range grid {
		for _, x := range row {
			// 保存所有包含 x 的行号（压缩成二进制数）
			pos[x] |= 1 << i
		}
	}

	allNums := make([]int, 0, len(pos))
	for x := range pos {
		allNums = append(allNums, x)
	}
	slices.Sort(allNums) // 下面从大到小递归

	n := len(allNums)
	memo := make([][]int, n)
	for i := range memo {
		memo[i] = make([]int, 1<<len(grid))
		for j := range memo[i] {
			memo[i][j] = -1 // -1 表示没有计算过
		}
	}
	var dfs func(i, j int) int
	dfs = func(i, j int) int {
		if i < 0 {
			return 0
		}
		p := &memo[i][j]
		if *p != -1 { // 之前计算过
			return *p
		}
		// 枚举选第 k 行的 x
		// 如果循环结束后 res > 0，就不再递归不选的情况
		res := 0
		x := allNums[i]
		for t, lb := pos[x], 0; t > 0; t ^= lb {
			lb = t & -t    // lb = 1<<k，其中 k 是行号
			if j&lb == 0 { // 没选过第 k 行的数
				res = max(res, dfs(i-1, j|lb)+x)
			}
		}
		if res == 0 {
			// 不选 x
			res = dfs(i-1, j)
		}
		*p = res // 记忆化
		return res
	}
	return dfs(n-1, 0)
}

func maxScoreFlow(grid [][]int) int {
	pos := map[int]int{}
	for i, row := range grid {
		for _, x := range row {
			// 保存所有包含 x 的行号（压缩成二进制数）
			pos[x] |= 1 << i
		}
	}

	k := len(pos)
	m := len(grid)
	// rid 为反向边在邻接表中的下标
	type neighbor struct{ to, rid, cap, cost int }
	g := make([][]neighbor, k+m+2)
	addEdge := func(from, to, cap, cost int) {
		g[from] = append(g[from], neighbor{to, len(g[to]), cap, cost})
		g[to] = append(g[to], neighbor{from, len(g[from]) - 1, 0, -cost})
	}
	S := k + m
	T := k + m + 1
	i := 0
	for x, posMask := range pos {
		for t := uint(posMask); t > 0; t &= t - 1 {
			j := bits.TrailingZeros(t)
			addEdge(i, k+j, 1, 0)
		}
		addEdge(S, i, 1, -x)
		i++
	}
	for j := range grid {
		addEdge(k+j, T, 1, 0)
	}

	// 下面是费用流模板
	dis := make([]int, len(g))
	type vi struct{ v, i int }
	fa := make([]vi, len(g))
	inQ := make([]bool, len(g))
	spfa := func() bool {
		for i := range dis {
			dis[i] = math.MaxInt
		}
		dis[S] = 0
		inQ[S] = true
		q := []int{S}
		for len(q) > 0 {
			v := q[0]
			q = q[1:]
			inQ[v] = false
			for i, e := range g[v] {
				if e.cap == 0 {
					continue
				}
				w := e.to
				newD := dis[v] + e.cost
				if newD < dis[w] {
					dis[w] = newD
					fa[w] = vi{v, i}
					if !inQ[w] {
						inQ[w] = true
						q = append(q, w)
					}
				}
			}
		}
		// 循环结束后所有 inQ[v] 都为 false，无需重置
		return dis[T] < math.MaxInt
	}

	minCost := 0
	for spfa() {
		minF := math.MaxInt
		for v := T; v != S; {
			p := fa[v]
			minF = min(minF, g[p.v][p.i].cap)
			v = p.v
		}
		for v := T; v != S; {
			p := fa[v]
			e := &g[p.v][p.i]
			e.cap -= minF
			g[v][e.rid].cap += minF
			v = p.v
		}
		minCost += dis[T] * minF
	}
	return -minCost
}

func maxScore1(grid [][]int) int {
	pos := map[int]int{}
	for i, row := range grid {
		for _, x := range row {
			// 保存所有包含 x 的行号（压缩成二进制数）
			pos[x] |= 1 << i
		}
	}

	f := make([]int, 1<<len(grid))
	for x, posMask := range pos {
		for j := range f {
			for t, lb := posMask, 0; t > 0; t ^= lb {
				lb = t & -t    // lb = 1<<k，其中 k 是行号
				if j&lb == 0 { // 没选过第 k 行的数
					f[j] = max(f[j], f[j|lb]+x)
				}
			}
		}
	}
	return f[0]
}

func maxScore2(grid [][]int) int {
	pos := map[int]int{}
	for i, row := range grid {
		for _, x := range row {
			// 保存所有包含 x 的行号（压缩成二进制数）
			pos[x] |= 1 << i
		}
	}

	allNums := make([]int, 0, len(pos))
	for x := range pos {
		allNums = append(allNums, x)
	}

	f := make([][]int, len(allNums)+1)
	for i := range f {
		f[i] = make([]int, 1<<len(grid))
	}
	for i, x := range allNums {
		for j, v := range f[i] {
			f[i+1][j] = v // 不选 x
			for t, lb := pos[x], 0; t > 0; t ^= lb {
				lb = t & -t    // lb = 1<<k，其中 k 是行号
				if j&lb == 0 { // 没选过第 k 行的数
					f[i+1][j] = max(f[i+1][j], f[i][j|lb]+x) // 选第 k 行的 x
				}
			}
		}
	}
	return f[len(allNums)][0]
}

func maxScore3(grid [][]int) int {
	pos := map[int]int{}
	for i, row := range grid {
		for _, x := range row {
			// 保存所有包含 x 的行号（压缩成二进制数）
			pos[x] |= 1 << i
		}
	}

	allNums := make([]int, 0, len(pos))
	for x := range pos {
		allNums = append(allNums, x)
	}

	n := len(allNums)
	memo := make([][]int, n)
	for i := range memo {
		memo[i] = make([]int, 1<<len(grid))
		for j := range memo[i] {
			memo[i][j] = -1
		}
	}
	var dfs func(i, j int) int
	dfs = func(i, j int) int {
		if i < 0 {
			return 0
		}
		p := &memo[i][j]
		if *p != -1 {
			return *p
		}
		// 不选 x
		res := dfs(i-1, j)
		// 枚举选第 k 行的 x
		x := allNums[i]
		for t, lb := pos[x], 0; t > 0; t ^= lb {
			lb = t & -t    // lb = 1<<k，其中 k 是行号
			if j&lb == 0 { // 没选过第 k 行的数
				res = max(res, dfs(i-1, j|lb)+x)
			}
		}
		*p = res
		return res
	}
	return dfs(n-1, 0)
}
```

### Rust

> 源码：[3257 Maximum Value Sum by Placing Three Rooks II.rs](./3257%20Maximum%20Value%20Sum%20by%20Placing%20Three%20Rooks%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-value-sum-by-placing-three-rooks-ii/description/

impl Solution {
    pub fn maximum_value_sum(board: Vec<Vec<i32>>) -> i64 {
        let m = board.len();
        let n = board[0].len();
        let mut col_top: Vec<Vec<(i64, usize, usize)>> = vec![Vec::with_capacity(4); n];

        for (i, row) in board.iter().enumerate() {
            let mut top3 = [(i64::MIN, usize::MAX); 3];
            for (j, &val) in row.iter().enumerate() {
                let v = val as i64;
                if v >= top3[0].0 {
                    top3[2] = top3[1];
                    top3[1] = top3[0];
                    top3[0] = (v, j);
                } else if v >= top3[1].0 {
                    top3[2] = top3[1];
                    top3[1] = (v, j);
                } else if v > top3[2].0 {
                    top3[2] = (v, j);
                }
            }
            for &(v, c) in &top3 {
                let arr = &mut col_top[c];
                arr.push((v, i, c));
                let mut p = arr.len() - 1;
                while p > 0 && arr[p].0 > arr[p - 1].0 {
                    arr.swap(p, p - 1);
                    p -= 1;
                }
                if arr.len() > 3 {
                    arr.pop();
                }
            }
        }

        let mut all: Vec<(i64, usize, usize)> = Vec::with_capacity(3 * m.min(n));
        for arr in col_top {
            all.extend(arr);
        }
        all.sort_unstable_by(|a, b| b.0.cmp(&a.0));
        let lim = all.len().min(11);

        let mut ans = i64::MIN;
        for a in 0..lim {
            let (va, ra, ca) = all[a];
            for b in (a + 1)..lim {
                let (vb, rb, cb) = all[b];
                if ra == rb || ca == cb {
                    continue;
                }
                for c in (b + 1)..lim {
                    let (vc, rc, cc) = all[c];
                    if rc == ra || rc == rb || cc == ca || cc == cb {
                        continue;
                    }
                    ans = ans.max(va + vb + vc);
                }
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- Go 题解实现参考自 [EndlessCheng/codeforces-go](https://github.com/EndlessCheng/codeforces-go)。
- 题目来源：[力扣中文 #3257](https://leetcode.cn/problems/maximum-value-sum-by-placing-three-rooks-ii/description/) · [LeetCode #3257](https://leetcode.com/problems/maximum-value-sum-by-placing-three-rooks-ii/description/)。
