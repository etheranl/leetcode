# [3988. 创建一个恰好有 K 条路径的网格图 I (Create Grid With Exactly K Paths I)](https://leetcode.cn/problems/create-grid-with-exactly-k-paths-i/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`、`组合数学`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/create-grid-with-exactly-k-paths-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/create-grid-with-exactly-k-paths-i/description/) | 源码：[JavaScript](./3988%20Create%20Grid%20With%20Exactly%20K%20Paths%20I.js) · [Go](./3988%20Create%20Grid%20With%20Exactly%20K%20Paths%20I.go) · [Rust](./3988%20Create%20Grid%20With%20Exactly%20K%20Paths%20I.rs)

## 题目描述

<p>给你三个整数 <code>m</code>、<code>n</code> 和 <code>k</code>。</p>

<p>构造一个大小为 <code>m x n</code> 的网格，该网格仅由字符 <code>'.'</code> 和 <code>'#'</code> 组成，其中：</p>

<ul>
	<li><code>'.'</code> 表示空单元格。</li>
	<li><code>'#'</code> 表示障碍物单元格。</li>
</ul>

<p>一条 <strong>有效路径</strong> 是满足以下条件的空单元格序列：</p>

<ul>
	<li>从左上角的单元格 <code>(0, 0)</code> 开始。</li>
	<li>在右下角的单元格 <code>(m - 1, n - 1)</code> 结束。</li>
	<li>只能：
	<ul>
		<li>向右移动，从 <code>(i, j)</code> 移动到 <code>(i, j + 1)</code>，或者</li>
		<li>向下移动，从 <code>(i, j)</code> 移动到 <code>(i + 1, j)</code>。</li>
	</ul>
	</li>
</ul>

<p>返回 <strong>任意</strong> 一个网格，使得从左上角单元格到右下角单元格 <strong>恰好</strong> 有 <code>k</code> 条 <strong>有效路径</strong>。如果不存在这样的网格，则返回一个空数组。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">m = 2, n = 3, k = 2</span></p>

<p><strong>输出：</strong> <span class="example-io">["...","#.."]</span></p>

<p><strong>解释：</strong></p>

<p><img src="./images/screenshot-2026-05-27-at-113554am.png" style="width: 200px; height: 90px;" /></p>

<p>从 <code>(0, 0)</code> 到 <code>(1, 2)</code> 恰好有 <code>k = 2</code> 条有效路径：</p>

<ul>
	<li><code>(0, 0) → (0, 1) → (0, 2) → (1, 2)</code></li>
	<li><code>(0, 0) → (0, 1) → (1, 1) → (1, 2)</code></li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">m = 3, n = 3, k = 4</span></p>

<p><strong>输出：</strong> <span class="example-io">["..#","...","#.."]</span></p>

<p><strong>解释：</strong></p>

<p><img src="./images/screenshot-2026-05-27-at-113452am.png" style="width: 250px; height: 178px;" /></p>

<p>从 <code>(0, 0)</code> 到 <code>(2, 2)</code> 恰好有 <code>k = 4</code> 条有效路径：</p>

<ul>
	<li><code>(0, 0) → (0, 1) → (1, 1) → (1, 2) → (2, 2)</code></li>
	<li><code>(0, 0) → (0, 1) → (1, 1) → (2, 1) → (2, 2)</code></li>
	<li><code>(0, 0) → (1, 0) → (1, 1) → (1, 2) → (2, 2)</code></li>
	<li><code>(0, 0) → (1, 0) → (1, 1) → (2, 1) → (2, 2)</code></li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">m = 1, n = 4, k = 2</span></p>

<p><strong>输出：</strong> <span class="example-io">[]</span></p>

<p><strong>解释：</strong>​</p>

<p>对于 <code>1 x 4</code> 的网格，不存在恰好有 <code>k = 2</code> 条有效路径的网格，因此答案是一个空数组。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= m, n &lt;= 10</code></li>
	<li><code>1 &lt;= k &lt;= 4</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 只向右或向下的路径数等于障碍网格上的 DP。要恰好 $k$ 条，一种构造是把障碍排成「漏斗」，使路径在若干交叉口按斐波那契或杨辉数相加。
>
> $m,n$ 的范围决定可表示的最大路径数；若 $k$ 超过全空网格的 $\binom{m+n-2}{m-1}$ 则无解。仓库中该题尚无实现代码，思考止于「用障碍把路径数拆成可加的组合数」。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Down/right path counts are the usual grid DP on obstacles. To hit exactly $k$, obstacles can form a funnel whose junctions add Fibonacci- or binomial-like numbers.
>
> The largest representable count is the empty-grid binomial; larger $k$ is impossible. This directory has no implemented solution yet; the walkthrough stops at decomposing $k$ with walls.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入网格维度 m, n 与目标路径数 k"]) --> A["先判断小规模 k 的预设网格模式能否适配"]
    A --> B["检查组合上限能否构造至少 k 条无障碍路径"]
    B --> C["利用障碍块排列主干分叉与杨辉漏斗构造路径"]
    C --> D{"是否成功嵌入恰好 k 条路径?"}
    D -->|"是"| E(["返回构造的字符网格"])
    D -->|"否"| Z(["返回空数组表示无解"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3988 Create Grid With Exactly K Paths I.js](./3988%20Create%20Grid%20With%20Exactly%20K%20Paths%20I.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/create-grid-with-exactly-k-paths-i/description/
 */

/**
 * @param {number} m
 * @param {number} n
 * @param {number} k
 * @return {string[]}
 */
var createGrid = function(m, n, k) {
    const PATTERNS = [
        [],
        [['.']],
        [['..', '..']],
        [['..', '..', '..'], ['...', '...']],
        [['..', '..', '..', '..'], ['....', '....'], ['..#', '...', '#..']],
    ];
    for (const p of PATTERNS[k]) {
        const pm = p.length;
        const pn = p[0].length;
        if (pm > m || pn > n) continue;
        const r0 = m - pm;
        const c0 = n - pn;
        const grid = Array.from({ length: m }, () => Array(n).fill('#'));
        for (let j = 0; j <= c0; j++) {
            grid[0][j] = '.';
        }
        for (let i = 0; i <= r0; i++) {
            grid[i][c0] = '.';
        }
        for (let i = 0; i < pm; i++) {
            for (let j = 0; j < pn; j++) {
                grid[r0 + i][c0 + j] = p[i][j];
            }
        }
        return grid.map(row => row.join(''));
    }
    return [];
};
```

### Go

> 源码：[3988 Create Grid With Exactly K Paths I.go](./3988%20Create%20Grid%20With%20Exactly%20K%20Paths%20I.go)

```go
// @desc see:https://leetcode.com/problems/create-grid-with-exactly-k-paths-i/description/

import (
	"bytes"
	"math/bits"
)

func createGrid(k int) []string {
	w := bits.Len(uint(k))
	m := w * 2
	n := w + 3

	a := make([][]byte, m)
	for i := range a {
		a[i] = bytes.Repeat([]byte{'#'}, n)
		a[i][n-1] = '.'
	}

	for j := range w {
		i := j * 2
		a[i][j] = '.'
		a[i][j+1] = '.'
		a[i+1][j] = '.'
		a[i+1][j+1] = '.'
	}

	for i := range w {
		if k>>i&1 > 0 {
			for j := i + 2; j < n-1; j++ {
				a[i*2][j] = '.'
			}
		}
	}

	ans := make([]string, m)
	for i, row := range a {
		ans[i] = string(row)
	}
	return ans
}
```

### Rust

> 源码：[3988 Create Grid With Exactly K Paths I.rs](./3988%20Create%20Grid%20With%20Exactly%20K%20Paths%20I.rs)

```rust
// @desc see:https://leetcode.com/problems/create-grid-with-exactly-k-paths-i/description/

impl Solution {
    pub fn create_grid(m: i32, n: i32, k: i32) -> Vec<String> {
        let (m, n, k) = (m as usize, n as usize, k as usize);
        let patterns: &[&[&[&str]]] = &[
            &[],
            &[&["."]],
            &[&["..", ".."]],
            &[&["..", "..", ".."], &["...", "..."]],
            &[
                &["..", "..", "..", ".."],
                &["....", "...."],
                &["..#", "...", "#.."],
            ],
        ];
        if k >= patterns.len() {
            return Vec::new();
        }

        for &pat in patterns[k] {
            let pm = pat.len();
            let pn = pat[0].len();
            if pm > m || pn > n {
                continue;
            }
            let r0 = m - pm;
            let c0 = n - pn;
            let mut grid = vec![vec![b'#'; n]; m];
            for j in 0..=c0 {
                grid[0][j] = b'.';
            }
            for i in 0..=r0 {
                grid[i][c0] = b'.';
            }
            for i in 0..pm {
                let row = pat[i].as_bytes();
                for j in 0..pn {
                    grid[r0 + i][c0 + j] = row[j];
                }
            }
            return grid
                .into_iter()
                .map(|row| String::from_utf8(row).unwrap())
                .collect();
        }
        Vec::new()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- Go 题解实现参考自 [EndlessCheng/codeforces-go](https://github.com/EndlessCheng/codeforces-go)。
- 题目来源：[力扣中文 #3988](https://leetcode.cn/problems/create-grid-with-exactly-k-paths-i/description/) · [LeetCode #3988](https://leetcode.com/problems/create-grid-with-exactly-k-paths-i/description/)。
