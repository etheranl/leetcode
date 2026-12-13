# [3933. 矩阵中的局部最大值 II (Largest Local Values in a Matrix II)](https://leetcode.cn/problems/largest-local-values-in-a-matrix-ii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`矩阵`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/largest-local-values-in-a-matrix-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/largest-local-values-in-a-matrix-ii/description/) | 源码：[JavaScript](./3933%20Largest%20Local%20Values%20in%20a%20Matrix%20II.js) · [Go](./3933%20Largest%20Local%20Values%20in%20a%20Matrix%20II.go) · [Rust](./3933%20Largest%20Local%20Values%20in%20a%20Matrix%20II.rs)

## 题目描述

<p>给你一个 <code>n x m</code> 的整数矩阵 <code>matrix</code> ，所有元素均为非负整数。</p>

<p>一个 <strong>非零</strong> 单元格 <code>(row, col)</code> 会按如下方式检查其附近的单元格：</p>

<ul>
	<li>令 <code>x = matrix[row][col]</code> 。</li>
	<li>考虑在 <code>(row, col)</code> 的 <code>x</code> 行和 <code>x</code> 列范围内的每个单元格。</li>
	<li>忽略矩阵外的单元格。</li>
	<li>忽略行距离和列距离都恰好等于 <code>x</code> 的&nbsp;单元格。</li>
</ul>

<p>如果单元格 <code>(row, col)</code> 是 <strong>非零</strong> 的，并且所有考虑的单元格中没有一个值 <strong>大于</strong> <code>x</code> ，那么该单元格就是一个 <strong>局部最大值</strong> 。</p>

<p>返回一个整数，表示 <code>matrix</code> 中 <strong>局部最大值</strong> 的数量。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">matrix = [[0,0,0,0,0,0,0],[0,0,0,0,0,0,0],[0,0,0,0,0,0,0],[0,0,0,2,0,0,0],[0,0,0,0,0,0,0],[0,0,0,0,0,0,0],[0,0,0,0,0,0,0]]</span></p>

<p><strong>输出：</strong> <span class="example-io">1</span></p>

<p><img alt="" src="./images/chatgpt-image-may-14-2026-01_53_19-am.png" style="width: 300px; height: 300px;" />​​​​​​​​​​​​​​</p>

<p><strong>解释：</strong></p>

<ul>
	<li>对于非零单元格 <code>(3, 3)</code> ，<code>x = matrix[3][3] = 2</code> 。</li>
	<li>高亮的单元格是在 <code>(3, 3)</code> 的 <code>x</code> 行和 <code>x</code> 列范围内被考虑的单元格。</li>
	<li>行距离和列距离都等于 <code>x = 2</code> 的四个单元格被忽略。</li>
	<li>没有一个被考虑的单元格的值大于 2 ，因此 <code>(3, 3)</code> 是一个局部最大值。</li>
	<li>没有其他非零单元格，所以答案是 1 。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">matrix = [[1,2],[3,4]]</span></p>

<p><strong>输出：</strong> <span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<p>只有值为 4 的单元格是局部最大值。其他每个非零单元格都考虑到了一个具有更大值的单元格。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">matrix = [[1,0,1],[0,1,0],[1,0,1]]</span></p>

<p><strong>输出：</strong> <span class="example-io">5</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>对于值为 1 的单元格，考虑的单元格是其自身及其在矩阵内的 4 个方向上相邻的单元格。</li>
	<li>这五个值为 1 的单元格中，每一个都只考虑到值为 0 或 1 的单元格，所以这五个单元格都是局部最大值。</li>
</ul>
</div>

<p><strong class="example">示例 4：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">matrix = [[1,1],[1,1]]</span></p>

<p><strong>输出：</strong> <span class="example-io">4</span></p>

<p><strong>解释：</strong></p>

<p>所有单元格都具有相同的值。因此，没有任何一个单元格会考虑到具有更大值的其他单元格，所以所有 4 个单元格都是局部最大值。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n == matrix.length &lt;= 200</code></li>
	<li><code>1 &lt;= m == matrix[i].length &lt;= 200</code></li>
	<li><code>0 &lt;= matrix[i][j] &lt;= 200</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 每个非零格要以自身值 $x$ 为半径检查周围（去掉四角距离恰为 $x$ 的格），朴素实现为 $O(nmx^2)$， $x$ 可达 $200$，偏紧。局部最大意味着邻域内没有更大值。
>
> 可按值从大到小扫描：更大的值已经占据过的区域会屏蔽较小的候选。也可用二维稀疏表在 $O(1)$ 查询矩形最大，再扣掉被忽略的四角。
>
> 仓库中该题尚无实现代码，思考止于「邻域最大值查询 + 按值处理」。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Each nonzero cell inspects a neighborhood of radius $x=\textit{matrix}[r][c]$ (omitting the four cells at Chebyshev distance exactly $x$). A naïve scan is $O(nmx^2)$ and is tight for $x\le 200$. Local maximality means nothing larger lies in that neighborhood.
>
> Scanning values from large to small lets bigger entries shadow smaller candidates. Alternatively a 2D sparse table answers rectangle maxima in $O(1)$ after excluding the four ignored corners.
>
> This directory has no implemented solution yet; the walkthrough stops at neighborhood-maximum queries.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数矩阵 matrix"]) --> A["构建二维稀疏表 ST 支持区域最值查询"]
    A --> B["遍历矩阵中每个非零格 (i, j) 值 x"]
    B --> C["查询以 (i, j) 为中心半径 x 邻域最大值"]
    C --> D["排除四角距恰为 x 的四个顶点"]
    D --> E{"自身 x 是否严格大于邻域其余值?"}
    E -->|"是"| F["局部最大值计数加 1"]
    E -->|"否"| B
    F --> B
    B -->|"遍历结束"| Z(["返回局部最大值总数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3933 Largest Local Values in a Matrix II.js](./3933%20Largest%20Local%20Values%20in%20a%20Matrix%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/largest-local-values-in-a-matrix-ii/description/
 */

/**
 * @param {number[][]} matrix
 * @return {number}
 */
var countLocalMaximums = function(matrix) {
  const n = matrix.length, m = matrix[0].length;
  const logn = 31 - Math.clz32(n);
  const logm = 31 - Math.clz32(m);
  const stride = logm + 1;
  const st = new Array((logn + 1) * stride);
  const nm = n * m;

  const base = new Int32Array(nm);
  for (let r = 0; r < n; r++) {
    const row = matrix[r];
    const off = r * m;
    for (let c = 0; c < m; c++) base[off + c] = row[c];
  }
  st[0] = base;

  for (let j = 1; j <= logm; j++) {
    const prev = st[j - 1];
    const cur = new Int32Array(nm);
    const half = 1 << (j - 1);
    const limit = m - (1 << j);
    for (let r = 0; r < n; r++) {
      const off = r * m;
      for (let c = 0; c <= limit; c++) {
        const a = prev[off + c], b = prev[off + c + half];
        cur[off + c] = a > b ? a : b;
      }
    }
    st[j] = cur;
  }

  for (let i = 1; i <= logn; i++) {
    const halfRow = (1 << (i - 1)) * m;
    const rLimit = n - (1 << i);
    for (let j = 0; j <= logm; j++) {
      const prev = st[(i - 1) * stride + j];
      const cur = new Int32Array(nm);
      const cLimit = m - (1 << j);
      for (let r = 0; r <= rLimit; r++) {
        const off = r * m;
        for (let c = 0; c <= cLimit; c++) {
          const a = prev[off + c], b = prev[off + halfRow + c];
          cur[off + c] = a > b ? a : b;
        }
      }
      st[i * stride + j] = cur;
    }
  }

  const query = (r1, c1, r2, c2) => {
    const i = 31 - Math.clz32(r2 - r1 + 1);
    const j = 31 - Math.clz32(c2 - c1 + 1);
    const tab = st[i * stride + j];
    const r2s = r2 - (1 << i) + 1;
    const c2s = c2 - (1 << j) + 1;
    const a = tab[r1 * m + c1];
    const b = tab[r1 * m + c2s];
    const c = tab[r2s * m + c1];
    const d = tab[r2s * m + c2s];
    const m1 = a > b ? a : b;
    const m2 = c > d ? c : d;
    return m1 > m2 ? m1 : m2;
  };

  let result = 0;
  for (let r = 0; r < n; r++) {
    const row = matrix[r];
    for (let c = 0; c < m; c++) {
      const x = row[c];
      if (x === 0) continue;
      const r1 = r - x > 0 ? r - x : 0;
      const r2 = r + x < n - 1 ? r + x : n - 1;
      const c1 = c - x > 0 ? c - x : 0;
      const c2 = c + x < m - 1 ? c + x : m - 1;
      const tl = r - x >= 0 && c - x >= 0;
      const tr = r - x >= 0 && c + x <= m - 1;
      const bl = r + x <= n - 1 && c - x >= 0;
      const br = r + x <= n - 1 && c + x <= m - 1;
      const q1 = query(r1, c1 + (tl || bl ? 1 : 0), r2, c2 - (tr || br ? 1 : 0));
      if (q1 > x) continue;
      const q2 = query(r1 + (tl || tr ? 1 : 0), c1, r2 - (bl || br ? 1 : 0), c2);
      if (q2 <= x) result++;
    }
  }
  return result;
};
```

### Go

> 源码：[3933 Largest Local Values in a Matrix II.go](./3933%20Largest%20Local%20Values%20in%20a%20Matrix%20II.go)

```go
// @desc see:https://leetcode.com/problems/largest-local-values-in-a-matrix-ii/description/

import "math/bits"
type sparseTable2D[T any] struct {
	// st[k1][k2][n][m] 表示左上角在 (i, j)，右下角在 (i+(1<<k1)-1, j+(1<<k2)-1) 的子矩阵最大值
	st [][][][]T
	op func(T, T) T
}

// 时间复杂度 O(n * m * log n * log m)
func newSparseTable2D[T any](a [][]T, op func(T, T) T) sparseTable2D[T] {
	n, m := len(a), len(a[0])
	wn, wm := bits.Len(uint(n)), bits.Len(uint(m))

	// st[k1][k2][n][m] 表示左上角在 (i, j)，右下角在 (i+(1<<k1)-1, j+(1<<k2)-1) 的子矩阵最大值
	st := make([][][][]T, wn)
	for k1 := range st {
		st[k1] = make([][][]T, wm)
		for k2 := range st[k1] {
			st[k1][k2] = make([][]T, n)
			for i := range st[k1][k2] {
				st[k1][k2][i] = make([]T, m)
			}
		}
	}

	// 初始值
	st[0][0] = a // 如果后面会修改 a，这里要 clone

	// 单独计算 k1 = 0
	for k2 := 1; k2 < wm; k2++ {
		for i := range n {
			for j := range m - 1<<k2 + 1 {
				st[0][k2][i][j] = op(st[0][k2-1][i][j], st[0][k2-1][i][j+1<<(k2-1)])
			}
		}
	}

	for k1 := 1; k1 < wn; k1++ {
		for k2 := range wm {
			for i := range n - 1<<k1 + 1 {
				for j := range m - 1<<k2 + 1 {
					st[k1][k2][i][j] = op(st[k1-1][k2][i][j], st[k1-1][k2][i+1<<(k1-1)][j])
				}
			}
		}
	}
	return sparseTable2D[T]{st, op}
}

// 返回子矩阵最大值
// 左闭右开，行号范围 [r1, r2)，列号范围 [c1, c2)，下标从 0 开始
// 时间复杂度 O(1)
func (s sparseTable2D[T]) query(r1, c1, r2, c2 int) T {
	r1 = max(r1, 0)
	c1 = max(c1, 0)
	r2 = min(r2, len(s.st[0][0]))
	c2 = min(c2, len(s.st[0][0][0]))
	k1 := bits.Len(uint(r2-r1)) - 1
	k2 := bits.Len(uint(c2-c1)) - 1
	// 视作四个子矩阵的并集
	return s.op(
		s.op(s.st[k1][k2][r1][c1], s.st[k1][k2][r2-1<<k1][c1]),
		s.op(s.st[k1][k2][r1][c2-1<<k2], s.st[k1][k2][r2-1<<k1][c2-1<<k2]),
	)
}

func countLocalMaximums1(matrix [][]int) (ans int) {
	st := newSparseTable2D(matrix, func(a, b int) int { return max(a, b) })

	for i, row := range matrix {
		for j, x := range row {
			if x > 0 && max(st.query(i-x, j-x+1, i+x+1, j+x), st.query(i-x+1, j-x, i+x, j+x+1)) <= x {
				ans++
			}
		}
	}
	return
}

//

// 一维 ST 表（泛型版本）
type sparseTable[T any] struct {
	st [][]T
	op func(T, T) T
}

func newSparseTable[T any](a []T, op func(T, T) T) sparseTable[T] {
	n := len(a)
	w := bits.Len(uint(n))
	st := make([][]T, w)
	for i := range st {
		st[i] = make([]T, n)
	}
	st[0] = a
	for i := 1; i < w; i++ {
		for j := range n - 1<<i + 1 {
			st[i][j] = op(st[i-1][j], st[i-1][j+1<<(i-1)])
		}
	}
	return sparseTable[T]{st, op}
}

func (s sparseTable[T]) query(l, r int) T {
	k := bits.Len8(uint8(r-l)) - 1
	return s.op(s.st[k][l], s.st[k][r-1<<k])
}

// 完整模板见 https://leetcode.cn/circle/discuss/mOr1u6/
type seg []sparseTable[int]

func (t seg) build(a [][]int, node, l, r int) {
	if l == r { // 叶子
		t[node] = newSparseTable(a[l], func(a, b int) int { return max(a, b) })
		return
	}

	m := (l + r) / 2
	t.build(a, node*2, l, m)     // 初始化左子树
	t.build(a, node*2+1, m+1, r) // 初始化右子树

	merged := make([]int, len(a[0]))
	for i := range merged {
		merged[i] = max(t[node*2].st[0][i], t[node*2+1].st[0][i]) // 行号 [l, r] 中的第 i 列的最大值
	}
	t[node] = newSparseTable(merged, func(a, b int) int { return max(a, b) })
}

// 行号闭区间 [r1, r2]，列号左闭右开 [c1, c2)
func (t seg) query(node, l, r, r1, r2, c1, c2 int) int {
	if r1 <= l && r <= r2 { // 当前子树完全在 [r1, r2] 内
		return t[node].query(c1, c2)
	}
	m := (l + r) / 2
	if r2 <= m { // [r1, r2] 在左子树
		return t.query(node*2, l, m, r1, r2, c1, c2)
	}
	if r1 > m { // [r1, r2] 在右子树
		return t.query(node*2+1, m+1, r, r1, r2, c1, c2)
	}
	return max(t.query(node*2, l, m, r1, r2, c1, c2), t.query(node*2+1, m+1, r, r1, r2, c1, c2))
}

func countLocalMaximums(matrix [][]int) (ans int) {
	n, m := len(matrix), len(matrix[0])
	// 线段树每个节点 [l, r] 保存的是，当上下边界固定为 l 和 r 时，把每一列的最大值视作一个 int，这 m 个数的一维 ST 表
	t := make(seg, 2<<bits.Len(uint(n-1)))
	t.build(matrix, 1, 0, n-1)

	for i, row := range matrix {
		for j, x := range row {
			if x > 0 && max(t.query(1, 0, n-1, max(i-x, 0), min(i+x, n-1), max(j-x+1, 0), min(j+x, m)),
				t.query(1, 0, n-1, max(i-x+1, 0), min(i+x-1, n-1), max(j-x, 0), min(j+x+1, m))) <= x {
				ans++
			}
		}
	}
	return
}
```

### Rust

> 源码：[3933 Largest Local Values in a Matrix II.rs](./3933%20Largest%20Local%20Values%20in%20a%20Matrix%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/largest-local-values-in-a-matrix-ii/description/

impl Solution {
    pub fn count_local_maximums(matrix: Vec<Vec<i32>>) -> i32 {
        let n = matrix.len();
        let m = matrix[0].len();
        let wn = (usize::BITS - n.leading_zeros()) as usize;
        let wm = (usize::BITS - m.leading_zeros()) as usize;

        let mut st: Vec<Vec<Vec<i32>>> = vec![vec![Vec::new(); wm]; wn];
        st[0][0] = matrix.iter().flat_map(|row| row.iter().copied()).collect();

        for k2 in 1..wm {
            let cols = m - (1 << k2) + 1;
            let prev_cols = m - (1 << (k2 - 1)) + 1;
            let shift = 1 << (k2 - 1);
            let mut cur = vec![0; n * cols];
            let prev = &st[0][k2 - 1];
            for i in 0..n {
                for j in 0..cols {
                    cur[i * cols + j] = prev[i * prev_cols + j].max(prev[i * prev_cols + j + shift]);
                }
            }
            st[0][k2] = cur;
        }

        for k1 in 1..wn {
            let rows = n - (1 << k1) + 1;
            let shift = 1 << (k1 - 1);
            for k2 in 0..wm {
                let cols = m - (1 << k2) + 1;
                let mut cur = vec![0; rows * cols];
                let prev = &st[k1 - 1][k2];
                for i in 0..rows {
                    for j in 0..cols {
                        cur[i * cols + j] =
                            prev[i * cols + j].max(prev[(i + shift) * cols + j]);
                    }
                }
                st[k1][k2] = cur;
            }
        }

        let query = |r1: isize, c1: isize, r2: isize, c2: isize| -> i32 {
            let r1 = r1.max(0) as usize;
            let c1 = c1.max(0) as usize;
            let r2 = r2.min(n as isize) as usize;
            let c2 = c2.min(m as isize) as usize;
            let k1 = (usize::BITS - (r2 - r1).leading_zeros() - 1) as usize;
            let k2 = (usize::BITS - (c2 - c1).leading_zeros() - 1) as usize;
            let h = 1 << k1;
            let w = 1 << k2;
            let cols = m - w + 1;
            let table = &st[k1][k2];
            table[r1 * cols + c1]
                .max(table[(r2 - h) * cols + c1])
                .max(table[r1 * cols + (c2 - w)])
                .max(table[(r2 - h) * cols + (c2 - w)])
        };

        let mut ans = 0;
        for i in 0..n {
            for j in 0..m {
                let x = matrix[i][j] as isize;
                if x > 0 {
                    let ii = i as isize;
                    let jj = j as isize;
                    let mx = query(ii - x, jj - x + 1, ii + x + 1, jj + x)
                        .max(query(ii - x + 1, jj - x, ii + x, jj + x + 1));
                    if mx <= x as i32 {
                        ans += 1;
                    }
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
- 题目来源：[力扣中文 #3933](https://leetcode.cn/problems/largest-local-values-in-a-matrix-ii/description/) · [LeetCode #3933](https://leetcode.com/problems/largest-local-values-in-a-matrix-ii/description/)。
