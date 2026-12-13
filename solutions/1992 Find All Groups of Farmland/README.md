# [1992. 找到所有的农场组 (Find All Groups of Farmland)](https://leetcode.cn/problems/find-all-groups-of-farmland/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`深度优先搜索`、`广度优先搜索`、`数组`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/find-all-groups-of-farmland/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-all-groups-of-farmland/description/) | 源码：[JavaScript](./1992%20Find%20All%20Groups%20of%20Farmland.js) · [Go](./1992%20Find%20All%20Groups%20of%20Farmland.go) · [Rust](./1992%20Find%20All%20Groups%20of%20Farmland.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong>&nbsp;开始，大小为&nbsp;<code>m x n</code>&nbsp;的二进制矩阵&nbsp;<code>land</code>&nbsp;，其中 <code>0</code>&nbsp;表示一单位的森林土地，<code>1</code>&nbsp;表示一单位的农场土地。</p>

<p>为了让农场保持有序，农场土地之间以矩形的 <strong>农场组</strong> 的形式存在。每一个农场组都 <strong>仅</strong>&nbsp;包含农场土地。且题目保证不会有两个农场组相邻，也就是说一个农场组中的任何一块土地都 <strong>不会</strong>&nbsp;与另一个农场组的任何一块土地在四个方向上相邻。</p>

<p><code>land</code>&nbsp;可以用坐标系统表示，其中 <code>land</code>&nbsp;左上角坐标为&nbsp;<code>(0, 0)</code>&nbsp;，右下角坐标为&nbsp;<code>(m-1, n-1)</code>&nbsp;。请你找到所有 <b>农场组</b>&nbsp;最左上角和最右下角的坐标。一个左上角坐标为&nbsp;<code>(r<sub>1</sub>, c<sub>1</sub>)</code>&nbsp;且右下角坐标为&nbsp;<code>(r<sub>2</sub>, c<sub>2</sub>)</code>&nbsp;的 <strong>农场组</strong> 用长度为 4 的数组&nbsp;<code>[r<sub>1</sub>, c<sub>1</sub>, r<sub>2</sub>, c<sub>2</sub>]</code>&nbsp;表示。</p>

<p>请你返回一个二维数组，它包含若干个长度为 4 的子数组，每个子数组表示 <code>land</code>&nbsp;中的一个 <strong>农场组</strong>&nbsp;。如果没有任何农场组，请你返回一个空数组。可以以 <strong>任意顺序</strong>&nbsp;返回所有农场组。</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/screenshot-2021-07-27-at-12-23-15-copy-of-diagram-drawio-diagrams-net.png" style="width: 300px; height: 300px;"></p>

<pre><b>输入：</b>land = [[1,0,0],[0,1,1],[0,1,1]]
<b>输出：</b>[[0,0,0,0],[1,1,2,2]]
<strong>解释：</strong>
第一个农场组的左上角为 land[0][0] ，右下角为 land[0][0] 。
第二个农场组的左上角为 land[1][1] ，右下角为 land[2][2] 。
</pre>

<p><strong>示例 2：</strong></p>

<p><img alt="" src="./images/screenshot-2021-07-27-at-12-30-26-copy-of-diagram-drawio-diagrams-net.png" style="width: 200px; height: 200px;"></p>

<pre><b>输入：</b>land = [[1,1],[1,1]]
<b>输出：</b>[[0,0,1,1]]
<strong>解释：</strong>
第一个农场组左上角为 land[0][0] ，右下角为 land[1][1] 。
</pre>

<p><strong>示例 3：</strong></p>

<p><img alt="" src="./images/screenshot-2021-07-27-at-12-32-24-copy-of-diagram-drawio-diagrams-net.png" style="width: 100px; height: 100px;"></p>

<pre><b>输入：</b>land = [[0]]
<b>输出：</b>[]
<b>解释：</b>
没有任何农场组。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>m == land.length</code></li>
	<li><code>n == land[i].length</code></li>
	<li><code>1 &lt;= m, n &lt;= 300</code></li>
	<li><code>land</code>&nbsp;只包含&nbsp;<code>0</code>&nbsp;和&nbsp;<code>1</code>&nbsp;。</li>
	<li>农场组都是 <strong>矩形</strong>&nbsp;的形状。</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 农田是矩形连通块。连通搜索可以圈出整块，矩形结构则允许直接根据边界读出四角。
>
> 只在「上方与左方都不是农田」的格子当作左上角，再向下、向右延伸到矩形右下角。每个矩形报告一次。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Each farmland is a filled rectangle. BFS works, but the corners can be read off the border.
>
> A cell whose up and left neighbors are not land is a top-left corner; we then extend down and right to the opposite corner and emit that rectangle once.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二维土地矩阵 land"]) --> A["逐行逐列遍历网格位置 (r, c)"]
    A --> B{"land[r][c] == 1 且上方与左方非农田?"}
    B -->|"否"| A
    B -->|"是"| C["固定左上角 (r, c)，向下延伸求底边 r2"]
    C --> D["向右延伸求右边 c2"]
    D --> E["将矩形区域内格子置 0 并记录 [r, c, r2, c2]"]
    E --> A
    A -->|"遍历结束"| Z(["返回所有农场组坐标数组"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1992 Find All Groups of Farmland.js](./1992%20Find%20All%20Groups%20of%20Farmland.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-all-groups-of-farmland/description/
 */

/**
 * @param {number[][]} land
 * @return {number[][]}
 */
var findFarmland = function(land) {
  const m = land.length;
  const n = land[0].length;
  const result = [];

  for (let r = 0; r < m; r++) {
    for (let c = 0; c < n; c++) {
      if (land[r][c] === 1) {
        let r2 = r;
        let c2 = c;

        while (r2 + 1 < m && land[r2 + 1][c] === 1) r2++;
        while (c2 + 1 < n && land[r][c2 + 1] === 1) c2++;

        result.push([r, c, r2, c2]);

        for (let i = r; i <= r2; i++) {
          for (let j = c; j <= c2; j++) {
            land[i][j] = 0;
          }
        }
      }
    }
  }

  return result;
};
```

### Go

> 源码：[1992 Find All Groups of Farmland.go](./1992%20Find%20All%20Groups%20of%20Farmland.go)

```go
// @desc see:https://leetcode.com/problems/find-all-groups-of-farmland/description/

func findFarmland(land [][]int) [][]int {
	m, n := len(land), len(land[0])
	var ans [][]int
	for i := 0; i < m; i++ {
		for j := 0; j < n; j++ {
			if land[i][j] == 0 || (j > 0 && land[i][j-1] == 1) || (i > 0 && land[i-1][j] == 1) {
				continue
			}
			x, y := i, j
			for ; x+1 < m && land[x+1][j] == 1; x++ {
			}
			for ; y+1 < n && land[x][y+1] == 1; y++ {
			}
			ans = append(ans, []int{i, j, x, y})
		}
	}
	return ans
}
```

### Rust

> 源码：[1992 Find All Groups of Farmland.rs](./1992%20Find%20All%20Groups%20of%20Farmland.rs)

```rust
// @desc see:https://leetcode.com/problems/find-all-groups-of-farmland/description/

impl Solution {
    pub fn find_farmland(land: Vec<Vec<i32>>) -> Vec<Vec<i32>> {
        const IS_BOUNDARY: i32 = 1 << 15;
        const COLUMN_MASK: i32 = IS_BOUNDARY - 1;

        let mut land = land;
        let rows = land.len();
        let mut result = Vec::new();
        let mut row_iter = land.iter_mut();

        // First row.

        let mut prev_row = row_iter.next().unwrap();
        let mut iter = prev_row.iter_mut();
        let mut prev = iter.next().unwrap();

        *prev -= 1;

        for (x, value) in (1..).zip(iter) {
            *value = if *value == 0 {
                if *prev != -1 {
                    *prev |= IS_BOUNDARY;
                }

                -1
            } else if *prev == -1 {
                x
            } else {
                *prev
            };

            prev = value;
        }

        if *prev != -1 {
            *prev |= IS_BOUNDARY;
        }

        for (y, row) in (1..).zip(row_iter) {
            let mut iter = prev_row.iter_mut().zip(&mut *row);
            let (top, mut prev) = iter.next().unwrap();

            *prev = if *prev == 0 {
                if *top != -1 && (*top & IS_BOUNDARY != 0) {
                    result.push(vec![*top >> 16, *top & COLUMN_MASK, y - 1, 0]);
                }

                -1
            } else if *top == -1 {
                y << 16
            } else {
                *top
            };

            for (x, (top, value)) in (1..).zip(iter) {
                *value = if *value == 0 {
                    if *top != -1 && (*top & IS_BOUNDARY != 0) {
                        result.push(vec![*top >> 16, *top & COLUMN_MASK, y - 1, x]);
                    }

                    if *prev != -1 {
                        *prev |= IS_BOUNDARY;
                    }

                    -1
                } else if *top == -1 {
                    if *prev == -1 { (y << 16) | x } else { *prev }
                } else {
                    *top
                };

                prev = value;
            }

            if *prev != -1 {
                *prev |= IS_BOUNDARY;
            }

            prev_row = row;
        }

        for (x, value) in (0..).zip(prev_row) {
            if *value != -1 && (*value & IS_BOUNDARY != 0) {
                result.push(vec![*value >> 16, *value & COLUMN_MASK, rows as i32 - 1, x]);
            }
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1992](https://leetcode.cn/problems/find-all-groups-of-farmland/description/) · [LeetCode #1992](https://leetcode.com/problems/find-all-groups-of-farmland/description/)。
