# [3990. 创建一个恰好有 K 条路径的网格图 II (Create Grid With Exactly K Paths II) 🔒](https://leetcode.cn/problems/create-grid-with-exactly-k-paths-ii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`位运算`、`数组`、`数学`、`组合数学`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/create-grid-with-exactly-k-paths-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/create-grid-with-exactly-k-paths-ii/description/) | 源码：[JavaScript](./3990%20Create%20Grid%20With%20Exactly%20K%20Paths%20II.js) · [Go](./3990%20Create%20Grid%20With%20Exactly%20K%20Paths%20II.go) · [Rust](./3990%20Create%20Grid%20With%20Exactly%20K%20Paths%20II.rs)

## 题目描述

<p>给定一个整数&nbsp;<code>k</code>。</p>

<p>构建一个仅由字符 <code>'.'</code> 和 <code>'#'</code> 组成的网格，其中：</p>

<ul>
	<li><code>'.'</code> 表示一个空闲单元格。</li>
	<li><code>'#'</code> 表示一个障碍单元格。</li>
</ul>

<p>网格 <strong>最多</strong> 包含 25 行和 25 列。</p>

<p><strong>有效路径</strong> 是一系列空闲单元格，满足：</p>

<ul>
	<li>从左上角单元格 <code>(0, 0)</code> 开始。</li>
	<li>终点位于右下角单元格 <code>(m - 1, n - 1)</code>，其中 <code>m</code> 和 <code>n</code> 是你构建的网格的尺寸。</li>
	<li>移动方式只允许：
	<ul>
		<li>向右, 从&nbsp;<code>(i, j)</code> 到&nbsp;<code>(i, j + 1)</code>，或</li>
		<li>向下，从&nbsp;<code>(i, j)</code> 到&nbsp;<code>(i + 1, j)</code>。</li>
	</ul>
	</li>
</ul>

<p>返回任意一个网格，使得从左上角单元格到右下角单元格 <strong>恰好有 <code>k</code> 条有效路径</strong>。如果不存在这样的网格，则返回一个空数组。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>k = 2</span></p>

<p><span class="example-io"><b>输出：</b>["..#","#..","#.."]</span></p>

<p><strong>解释：</strong></p>

<p><img src="./images/screenshot-2026-05-31-at-82224pm.png" style="width: 200px; height: 135px;" /></p>

<p>网格中恰好有两条从 <code>(0, 0)</code> 到 <code>(2, 2)</code> 的有效路径：</p>

<ul>
	<li><code>(0, 0) → (0, 1) → (1, 1) → (1, 2) → (2, 2)</code></li>
	<li><code>(0, 0) → (0, 1) → (1, 1) → (2, 1) → (2, 2)</code></li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>k = 3</span></p>

<p><span class="example-io"><b>输出：</b>["...","#..","#.."]</span></p>

<p><strong>解释：</strong></p>

<p><img src="./images/screenshot-2026-05-31-at-82251pm.png" style="width: 200px; height: 128px;" /></p>

<p>网格中恰好有 3 条从 <code>(0, 0)</code> 到 <code>(2, 2)</code> 的有效路径：</p>

<ul>
	<li><code>(0, 0) → (0, 1) → (0, 2) → (1, 2) → (2, 2)</code></li>
	<li><code>(0, 0) → (0, 1) → (1, 1) → (1, 2) → (2, 2)</code></li>
	<li><code>(0, 0) → (0, 1) → (1, 1) → (2, 1) → (2, 2)</code></li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong>​​​​​​​</p>

<ul>
	<li><code>1 &lt;= k &lt;= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 与 I 相同，但尺寸自选且至多 $25\times 25$，只需对某个足够大的网格嵌入 $k$ 条路径。可用「一条主干加若干长度为 $t$ 的旁路」把 $k$ 写成二进制或斐波那契和。
>
> $k\le 1000$，在 $25$ 格的预算内足够放置这些旁路。仓库中该题尚无实现代码，思考止于「自选尺寸下把 $k$ 拆成可构造的路径块」。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Same goal as part I, but the dimensions are chosen (at most $25\times 25$). A spine plus detours of length $t$ can write $k$ as a sum of binary or Fibonacci path-blocks.
>
> $k\le 1000$ fits inside a $25$-cell budget. This directory has no implemented solution yet; the walkthrough stops at packing $k$ into chosen dimensions.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入目标路径数 k"]) --> A["计算 k 的二进制有效位数 l 并建 2l × (l+3) 障碍网格"]
    A --> B["沿对角线铺设串联的 2×2 分叉块构造 2^i 倍数路径"]
    B --> C["遍历二进制位 i 从 0 到 l-1"]
    C --> D{"k 的第 i 个二进制位是否为 1?"}
    D -->|"是"| E["向最右主汇流列打通旁路引入 2^i 条路径"]
    D -->|"否"| C
    E --> C
    C -->|"构造完成"| Z(["返回恰好含 k 条路径的网格"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3990 Create Grid With Exactly K Paths II.js](./3990%20Create%20Grid%20With%20Exactly%20K%20Paths%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/create-grid-with-exactly-k-paths-ii/description/
 */

var createGrid = function(k) {
    const l = 32 - Math.clz32(k);
    const m = 2 * l;
    const n = l + 3;
    const grid = Array.from({ length: m }, () => Array(n).fill('#'));
    for (let i = 0; i < l; i++) {
        const r = 2 * i;
        grid[r][i] = '.';
        grid[r][i + 1] = '.';
        grid[r + 1][i] = '.';
        grid[r + 1][i + 1] = '.';
        if (k & (1 << i)) {
            for (let c = i + 2; c < n; c++) {
                grid[r][c] = '.';
            }
        }
    }
    for (let r = 0; r < m; r++) {
        grid[r][n - 1] = '.';
    }
    return grid.map(row => row.join(''));
};
```

### Go

> 源码：[3990 Create Grid With Exactly K Paths II.go](./3990%20Create%20Grid%20With%20Exactly%20K%20Paths%20II.go)

```go
// @desc see:https://leetcode.com/problems/create-grid-with-exactly-k-paths-ii/description/

import "math/bits"

func createGrid(k int) []string {
	l := bits.Len(uint(k))
	m := 2 * l
	n := l + 3
	grid := make([][]byte, m)
	for r := 0; r < m; r++ {
		row := make([]byte, n)
		for c := 0; c < n; c++ {
			row[c] = '#'
		}
		grid[r] = row
	}
	for i := 0; i < l; i++ {
		r := 2 * i
		grid[r][i] = '.'
		grid[r][i+1] = '.'
		grid[r+1][i] = '.'
		grid[r+1][i+1] = '.'
		if k&(1<<i) != 0 {
			for c := i + 2; c < n; c++ {
				grid[r][c] = '.'
			}
		}
	}
	for r := 0; r < m; r++ {
		grid[r][n-1] = '.'
	}
	res := make([]string, m)
	for r := 0; r < m; r++ {
		res[r] = string(grid[r])
	}
	return res
}
```

### Rust

> 源码：[3990 Create Grid With Exactly K Paths II.rs](./3990%20Create%20Grid%20With%20Exactly%20K%20Paths%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/create-grid-with-exactly-k-paths-ii/description/

impl Solution {
    pub fn create_grid(k: i32) -> Vec<String> {
        let l = (32 - k.leading_zeros()) as usize;
        let m = 2 * l;
        let n = l + 3;
        let mut grid = vec![vec![b'#'; n]; m];

        for i in 0..l {
            let r = 2 * i;
            grid[r][i] = b'.';
            grid[r][i + 1] = b'.';
            grid[r + 1][i] = b'.';
            grid[r + 1][i + 1] = b'.';
            if (k >> i) & 1 != 0 {
                for c in (i + 2)..n {
                    grid[r][c] = b'.';
                }
            }
        }
        for r in 0..m {
            grid[r][n - 1] = b'.';
        }

        grid.into_iter()
            .map(|row| String::from_utf8(row).unwrap())
            .collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- 题目来源：[力扣中文 #3990](https://leetcode.cn/problems/create-grid-with-exactly-k-paths-ii/description/) · [LeetCode #3990](https://leetcode.com/problems/create-grid-with-exactly-k-paths-ii/description/)。
