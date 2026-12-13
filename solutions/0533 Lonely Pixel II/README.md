# [533. 孤独像素 II (Lonely Pixel II) 🔒](https://leetcode.cn/problems/lonely-pixel-ii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/lonely-pixel-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/lonely-pixel-ii/description/) | 源码：[JavaScript](./533%20Lonely%20Pixel%20II.js) · [Go](./533%20Lonely%20Pixel%20II.go) · [Rust](./533%20Lonely%20Pixel%20II.rs)

## 题目描述

<p>给你一个大小为 <code>m x n</code> 的二维字符数组 <code>picture</code> ，表示一张黑白图像，数组中的 <code>'B'</code> 表示黑色像素，<code>'W'</code> 表示白色像素。另给你一个整数 <code>target</code> ，请你找出并返回符合规则的 <strong>黑色</strong> 孤独像素的数量。</p>

<p>黑色孤独像素是指位于某一特定位置 <code>(r, c)</code> 的字符 <code>'B'</code> ，其中：</p>

<ul>
	<li>行 <code>r</code> 和列 <code>c</code> 中的黑色像素恰好有 <code>target</code> 个。</li>
	<li>列 <code>c</code> 中所有黑色像素所在的行必须和行 <code>r</code> 完全相同。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/1694957797-UWXAxl-image.png" style="width: 493px; height: 333px;" />
<pre>
<strong>输入：</strong>picture = [["W","B","W","B","B","W"],["W","B","W","B","B","W"],["W","B","W","B","B","W"],["W","W","B","W","B","W"]], target = 3
<strong>输出：</strong>6
<strong>解释：</strong>所有绿色的 'B' 都是我们所求的像素(第 1 列和第 3 列的所有 'B' )
以行 r = 0 和列 c = 1 的 'B' 为例：
- 规则 1 ，行 r = 0 和列 c = 1 都恰好有 target = 3 个黑色像素 
- 规则 2 ，列 c = 1 的黑色像素分别位于行 0，行 1 和行 2。和行 r = 0 完全相同。
</pre>

<p><strong>示例 2：</strong></p>
<img alt="" src="./images/1694957806-FyCCMF-image.png" style="width: 253px; height: 253px;" />
<pre>
<strong>输入：</strong>picture = [["W","W","B"],["W","W","B"],["W","W","B"]], target = 1
<strong>输出：</strong>0
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>m ==&nbsp;picture.length</code></li>
	<li><code>n ==&nbsp;picture[i].length</code></li>
	<li><code>1 &lt;= m, n &lt;= 200</code></li>
	<li><code>picture[i][j]</code> 为 <code>'W'</code> 或 <code>'B'</code></li>
	<li><code>1 &lt;= target &lt;= min(m, n)</code></li>
</ul>

## 解题思路（中文）

### 方法一：计数

> **思考**
>
> 除行、列恰有 $\textit{target}$ 个 `B` 外，还要求该列上每个 `B` 所在行的图案完全相同。逐列再比所有行会重复扫描。
>
> 先统计每行黑点数，并按列记录出现 `B` 的行号。对一列，取其中一个行模板：若该列的行数等于模板的黑点数 $\textit{target}$，且这些行与模板逐格相同，则这一列贡献 $\textit{target}$ 个像素。行相等用整行比较，避免逐格重写。

题目中条件二相当于要求对于每一列中所有包含黑色像素的行，这些行完全相同。

因此，我们可以用一个邻接表 $g$ 来存储每一列中所有包含黑色像素的行，即 $g[j]$ 表示第 $j$ 列中所有包含黑色像素的行的集合。另外，用一个数组 $\textit{rows}$ 来存储每一行中黑色像素的数量。

接下来，我们遍历每一列，对于每一列，我们找到第一个包含黑色像素的行 $i_1$，如果这一行中黑色像素的数量不等于 $\textit{target}$，那么这一列不可能包含孤独像素，直接跳过。否则，我们检查这一列中所有包含黑色像素的行是否和第 $i_1$ 行完全相同，如果是，则这一列中所有的黑色像素都是孤独像素，答案加上 $\textit{target}$。

遍历结束后，返回答案即可。

时间复杂度 $O(mn^2)$，空间复杂度 $O(mn)$。其中 $m$ 和 $n$ 分别是矩阵的行数和列数。

## Solution Explanation (English)

### Solution 1: Counting

> **Thinking**
>
> Besides having exactly $\textit{target}$ `B`s in the row and column, every row that has a `B` in that column must be identical. Rescanning rows per column repeats work.
>
> Count black cells per row and collect row indices per column. For a column, take one template row: if the column's row-count equals that template's $\textit{target}$ and every listed row equals the template, add $\textit{target}$. Whole-row equality avoids a cell-wise rewrite.

The second condition in the problem is equivalent to requiring that for each column containing black pixels, these rows are exactly the same.

Therefore, we can use an adjacency list $g$ to store all the rows containing black pixels in each column, i.e., $g[j]$ represents the set of all rows containing black pixels in the $j$-th column. In addition, we use an array $\textit{rows}$ to store the number of black pixels in each row.

Next, we traverse each column. For each column, we find the first row $i_1$ containing black pixels. If the number of black pixels in this row is not equal to $\textit{target}$, then this column cannot contain lonely pixels, and we skip it directly. Otherwise, we check whether all the rows containing black pixels in this column are exactly the same as the $i_1$-th row. If so, all the black pixels in this column are lonely pixels, and we add $\textit{target}$ to the answer.

After the traversal, we return the answer.

The time complexity is $O(mn^2)$, and the space complexity is $O(mn)$, where $m$ and $n$ are the number of rows and columns in the matrix respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入像素矩阵 picture 与 target"]) --> A["统计每行黑点数 rows[i] 并按列收集含 B 行号 g[j]"]
    A --> B["枚举每一列 j, 取首行号 r0 = g[j][0] 作模板"]
    B --> C{"该列黑点数 == target 且 rows[r0] == target?"}
    C -->|"否"| B
    C -->|"是"| D{"g[j] 中所有行与模板行 r0 完全相同?"}
    D -->|"是"| E["答案累加该列贡献 target"]
    D -->|"否"| B
    E --> Z(["遍历全列结束返回总像素数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[533 Lonely Pixel II.js](./533%20Lonely%20Pixel%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/lonely-pixel-ii/description/
 */

function findBlackPixel(picture, target) {
    const m = picture.length;
    const n = picture[0].length;
    const g = Array.from({
        length: n
    }, ()=>[]);
    const rows = Array(m).fill(0);
    for(let i = 0; i < m; ++i){
        for(let j = 0; j < n; ++j){
            if (picture[i][j] === 'B') {
                ++rows[i];
                g[j].push(i);
            }
        }
    }
    let ans = 0;
    for(let j = 0; j < n; ++j){
        if (g[j].length === 0 || rows[g[j][0]] !== target) {
            continue;
        }
        const i1 = g[j][0];
        let ok = 0;
        if (g[j].length === rows[i1]) {
            ok = target;
            for (const i2 of g[j]){
                if (picture[i1].join('') !== picture[i2].join('')) {
                    ok = 0;
                    break;
                }
            }
        }
        ans += ok;
    }
    return ans;
}
```

### Go

> 源码：[533 Lonely Pixel II.go](./533%20Lonely%20Pixel%20II.go)

```go
// @desc see:https://leetcode.com/problems/lonely-pixel-ii/description/

func findBlackPixel(picture [][]byte, target int) (ans int) {
	m := len(picture)
	n := len(picture[0])
	g := make([][]int, n)
	rows := make([]int, m)
	for i, row := range picture {
		for j, x := range row {
			if x == 'B' {
				rows[i]++
				g[j] = append(g[j], i)
			}
		}
	}
	for j := 0; j < n; j++ {
		if len(g[j]) == 0 || rows[g[j][0]] != target {
			continue
		}
		i1 := g[j][0]
		ok := 0
		if len(g[j]) == rows[i1] {
			ok = target
			for _, i2 := range g[j] {
				if !bytes.Equal(picture[i1], picture[i2]) {
					ok = 0
					break
				}
			}
		}
		ans += ok
	}
	return
}
```

### Rust

> 源码：[533 Lonely Pixel II.rs](./533%20Lonely%20Pixel%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/lonely-pixel-ii/description/

impl Solution {
    pub fn find_black_pixel(picture: Vec<Vec<char>>, n: i32) -> i32 {
        let k = n as usize;
        let n = picture.len();
        let m = picture[0].len();
        let mut rows: Vec<Vec<usize>> = vec![vec![]; n];
        let mut cols: Vec<Vec<usize>> = vec![vec![]; m];
        for i in 0..n {
            for j in 0..m {
                if picture[i][j] == 'B' {
                    rows[i].push(j);
                    cols[j].push(i);
                }
            }
        }
        let mut res = 0;
        for i in 0..n {
            for j in 0..m {
                if picture[i][j] == 'B' && rows[i].len() == k && cols[j].len() == k {
                    if cols[j].iter().all(|&r| rows[r] == rows[i]) {
                        res += 1;
                    }
                }
            }
        }
        res
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #533](https://leetcode.cn/problems/lonely-pixel-ii/description/) · [LeetCode #533](https://leetcode.com/problems/lonely-pixel-ii/description/)。
