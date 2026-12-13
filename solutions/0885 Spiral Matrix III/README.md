# [885. 螺旋矩阵 III (Spiral Matrix III)](https://leetcode.cn/problems/spiral-matrix-iii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`矩阵`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/spiral-matrix-iii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/spiral-matrix-iii/description/) | 源码：[JavaScript](./885%20Spiral%20Matrix%20III.js) · [Go](./885%20Spiral%20Matrix%20III.go) · [Rust](./885%20Spiral%20Matrix%20III.rs)

## 题目描述

<p>在 <code>rows x cols</code> 的网格上，你从单元格 <code>(rStart, cStart)</code> 面朝东面开始。网格的西北角位于第一行第一列，网格的东南角位于最后一行最后一列。</p>

<p>你需要以顺时针按螺旋状行走，访问此网格中的每个位置。每当移动到网格的边界之外时，需要继续在网格之外行走（但稍后可能会返回到网格边界）。</p>

<p>最终，我们到过网格的所有&nbsp;<code>rows x cols</code>&nbsp;个空间。</p>

<p>按照访问顺序返回表示网格位置的坐标列表。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>
<img alt="" src="./images/example_1.png" style="width: 174px; height: 99px;" />
<pre>
<strong>输入：</strong>rows = 1, cols = 4, rStart = 0, cStart = 0
<strong>输出：</strong>[[0,0],[0,1],[0,2],[0,3]]
</pre>

<p><strong class="example">示例 2：</strong></p>
<img alt="" src="./images/example_2.png" style="width: 202px; height: 142px;" />
<pre>
<strong>输入：</strong>rows = 5, cols = 6, rStart = 1, cStart = 4
<strong>输出：</strong>[[1,4],[1,5],[2,5],[2,4],[2,3],[1,3],[0,3],[0,4],[0,5],[3,5],[3,4],[3,3],[3,2],[2,2],[1,2],[0,2],[4,5],[4,4],[4,3],[4,2],[4,1],[3,1],[2,1],[1,1],[0,1],[4,0],[3,0],[2,0],[1,0],[0,0]]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= rows, cols &lt;= 100</code></li>
	<li><code>0 &lt;= rStart &lt; rows</code></li>
	<li><code>0 &lt;= cStart &lt; cols</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 从给定起点按东、南、西、北螺旋走遍网格。步长模式为 $1,1,2,2,3,3,\ldots$，网格至多 $100\times 100$，模拟即可。
>
> 按方向与当前步长前进，落在界内则记录。走完东南后步长加一，走完西北后再加一。收集满 $\textit{rows}\cdot \textit{cols}$ 个点即停。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Walk the grid in an east-south-west-north spiral from a given start. Step lengths are $1,1,2,2,3,3,\ldots$. The grid is at most $100\times 100$, so simulation is enough.
>
> Advance by the current direction and length, recording in-bound cells. After east and south the length grows by one, and again after west and north. Stop when $\textit{rows}\cdot \textit{cols}$ cells are collected.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 rows, cols 与起点 (rStart, cStart)"]) --> A["设方向循环东→南→西→北，起点加入 ans"]
    A --> B{"已收集点数 小于 rows × cols?"}
    B -->|"否"| Z(["返回遍历坐标列表 ans"])
    B -->|"是"| C["向东或向西走前将步长 size 加 1"]
    C --> D["按当前方向走 size 步，若在矩阵界内则加入 ans"]
    D --> E["切换下一方向"]
    E --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[885 Spiral Matrix III.js](./885%20Spiral%20Matrix%20III.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/spiral-matrix-iii/description/
 */

/**
 * @param {number} rows
 * @param {number} cols
 * @param {number} rStart
 * @param {number} cStart
 * @return {number[][]}
 */
var spiralMatrixIII = function (rows, cols, rStart, cStart) {
    // prettier-ignore
    const dir = [[1,0],[0,1],[-1,0],[0,-1]];
    let [x, y, i, size] = [cStart, rStart, 0, 0];
    const ans = [[y, x]];
    const total = rows * cols;

    while (ans.length < total) {
        if (i % 2 === 0) size++;

        for (let j = 0; ans.length < total && j < size; j++) {
            x += dir[i][0];
            y += dir[i][1];

            if (0 <= x && x < cols && 0 <= y && y < rows) {
                ans.push([y, x]);
            }
        }

        i = (i + 1) % 4;
    }

    return ans;
};
```

### Go

> 源码：[885 Spiral Matrix III.go](./885%20Spiral%20Matrix%20III.go)

```go
// @desc see:https://leetcode.com/problems/spiral-matrix-iii/description/

func spiralMatrixIII(rows int, cols int, rStart int, cStart int) [][]int {
	cnt := rows * cols
	ans := [][]int{[]int{rStart, cStart}}
	if cnt == 1 {
		return ans
	}
	for k := 1; ; k += 2 {
		dirs := [][]int{{0, 1, k}, {1, 0, k}, {0, -1, k + 1}, {-1, 0, k + 1}}
		for _, dir := range dirs {
			r, c, dk := dir[0], dir[1], dir[2]
			for dk > 0 {
				rStart += r
				cStart += c
				if rStart >= 0 && rStart < rows && cStart >= 0 && cStart < cols {
					ans = append(ans, []int{rStart, cStart})
					if len(ans) == cnt {
						return ans
					}
				}
				dk--
			}
		}
	}
}
```

### Rust

> 源码：[885 Spiral Matrix III.rs](./885%20Spiral%20Matrix%20III.rs)

```rust
// @desc see:https://leetcode.com/problems/spiral-matrix-iii/description/

impl Solution {
    pub fn spiral_matrix_iii(rows: i32, cols: i32, r_start: i32, c_start: i32) -> Vec<Vec<i32>> {
        let required = cols.cast_unsigned() as usize * rows.cast_unsigned() as usize;
        let mut result = Vec::with_capacity(required);
        let mut row = r_start;
        let mut column = c_start;
        let mut i = 1;

        loop {
            // Right.

            if row >= 0 {
                result.extend((column.max(0)..(column + i).min(cols)).map(|c| vec![row, c]));

                if result.len() == required {
                    break;
                }
            }

            column += i;

            // Down.

            if column < cols {
                result.extend((row.max(0)..(row + i).min(rows)).map(|r| vec![r, column]));

                if result.len() == required {
                    break;
                }
            }

            row += i;
            i += 1;

            // Left.

            if row < rows {
                result.extend(
                    ((column - i + 1).max(0)..(column + 1).min(cols))
                        .rev()
                        .map(|c| vec![row, c]),
                );

                if result.len() == required {
                    break;
                }
            }

            column -= i;

            // Up.

            if column >= 0 {
                result.extend(
                    ((row - i + 1).max(0)..(row + 1).min(rows))
                        .rev()
                        .map(|r| vec![r, column]),
                );

                if result.len() == required {
                    break;
                }
            }

            row -= i;
            i += 1;
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #885](https://leetcode.cn/problems/spiral-matrix-iii/description/) · [LeetCode #885](https://leetcode.com/problems/spiral-matrix-iii/description/)。
