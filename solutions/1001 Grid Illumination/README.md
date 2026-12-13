# [1001. 网格照明 (Grid Illumination)](https://leetcode.cn/problems/grid-illumination/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`
>
> [力扣中文题面](https://leetcode.cn/problems/grid-illumination/description/) · [LeetCode 英文题面](https://leetcode.com/problems/grid-illumination/description/) | 源码：[JavaScript](./1001%20Grid%20Illumination.js) · [Go](./1001%20Grid%20Illumination.go) · [Rust](./1001%20Grid%20Illumination.rs)

## 题目描述

<p>在大小为 <code>n x n</code> 的网格 <code>grid</code> 上，每个单元格都有一盏灯，最初灯都处于 <strong>关闭</strong> 状态。</p>

<p>给你一个由灯的位置组成的二维数组&nbsp;<code>lamps</code> ，其中 <code>lamps[i] = [row<sub>i</sub>, col<sub>i</sub>]</code> 表示 <strong>打开</strong> 位于 <code>grid[row<sub>i</sub>][col<sub>i</sub>]</code> 的灯。即便同一盏灯可能在 <code>lamps</code> 中多次列出，不会影响这盏灯处于 <strong>打开</strong> 状态。</p>

<p>当一盏灯处于打开状态，它将会照亮 <strong>自身所在单元格</strong> 以及同一 <strong>行</strong> 、同一 <strong>列</strong> 和两条 <strong>对角线</strong> 上的 <strong>所有其他单元格</strong> 。</p>

<p>另给你一个二维数组 <code>queries</code> ，其中 <code>queries[j] = [row<sub>j</sub>, col<sub>j</sub>]</code> 。对于第 <code>j</code> 个查询，如果单元格 <code>[row<sub>j</sub>, col<sub>j</sub>]</code> 是被照亮的，则查询结果为 <code>1</code> ，否则为 <code>0</code> 。在第 <code>j</code> 次查询之后 [按照查询的顺序] ，<strong>关闭</strong> 位于单元格 <code>grid[row<sub>j</sub>][col<sub>j</sub>]</code> 上及相邻 8 个方向上（与单元格 <code>grid[row<sub>i</sub>][col<sub>i</sub>]</code> 共享角或边）的任何灯。</p>

<p>返回一个整数数组 <code>ans</code> 作为答案， <code>ans[j]</code> 应等于第 <code>j</code> 次查询&nbsp;<code>queries[j]</code>&nbsp;的结果，<code>1</code> 表示照亮，<code>0</code> 表示未照亮。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/illu_1.jpg" style="height: 209px; width: 750px;" />
<pre>
<strong>输入：</strong>n = 5, lamps = [[0,0],[4,4]], queries = [[1,1],[1,0]]
<strong>输出：</strong>[1,0]
<strong>解释：</strong>最初所有灯都是关闭的。在执行查询之前，打开位于 [0, 0] 和 [4, 4] 的灯。第 0&nbsp;次查询检查 grid[1][1] 是否被照亮（蓝色方框）。该单元格被照亮，所以 ans[0] = 1 。然后，关闭红色方框中的所有灯。
<img alt="" src="./images/illu_step1.jpg" style="height: 218px; width: 500px;" />
第 1&nbsp;次查询检查 grid[1][0] 是否被照亮（蓝色方框）。该单元格没有被照亮，所以 ans[1] = 0 。然后，关闭红色矩形中的所有灯。
<img alt="" src="./images/illu_step2.jpg" style="height: 219px; width: 500px;" />
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>n = 5, lamps = [[0,0],[4,4]], queries = [[1,1],[1,1]]
<strong>输出：</strong>[1,1]
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>n = 5, lamps = [[0,0],[0,4]], queries = [[0,4],[0,1],[1,4]]
<strong>输出：</strong>[1,1,0]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 10<sup>9</sup></code></li>
	<li><code>0 &lt;= lamps.length &lt;= 20000</code></li>
	<li><code>0 &lt;= queries.length &lt;= 20000</code></li>
	<li><code>lamps[i].length == 2</code></li>
	<li><code>0 &lt;= row<sub>i</sub>, col<sub>i</sub> &lt; n</code></li>
	<li><code>queries[j].length == 2</code></li>
	<li><code>0 &lt;= row<sub>j</sub>, col<sub>j</sub> &lt; n</code></li>
</ul>

## 解题思路（中文）

### 方法一：哈希表

> **思考**
>
> 网格边长 $n$ 可达 $10^9$，按格子模拟照明或关灯既无法建图也无法扫描。灯与查询各自至多 $2\times 10^4$，真正有用的只是灯所在的行、列与两条对角线。
>
> 一盏位于 $(x,y)$ 的灯照亮整行 $x$、整列 $y$ 以及 $x-y$、 $x+y$ 两条斜线。查询点被照亮当且仅当这四条线之一上仍有灯；随后只需关闭该点及其八邻域中仍存在的灯，并同步减少对应直线上的计数。
>
> 因此用集合去重灯的坐标，再用四张哈希表维护每条直线上的灯数。每次查询先看四条线的计数是否为正，再在常数个邻格上更新集合与计数，复杂度与灯数、查询数线性相关，与 $n$ 无关。

假设一盏灯的坐标为 $(x, y)$，那么它所在的行的数值为 $x$，列的数值为 $y$，正对角线的数值为 $x-y$，反对角线的数值为 $x+y$。确定某一直线的唯一数值标识后，我们就可以通过哈希表来记录某一直线所拥有的灯的数目。

我们遍历数组 $\textit{lamps}$，将当前遍历到的灯所在的行、列和正、反对角线拥有灯的数目分别加 $1$。

注意，在处理 $\textit{lamps}$ 时，需要进行去重，因为我们将重复的灯看作同一盏灯。

接下来，我们遍历 queries，判断当前查询点所在的行，列和正、反对角线是否有灯，如果有，则置 $1$，即该点在查询时是被照亮的。然后进行关闭操作，查找查询点所在的八近邻点及它本身是否有灯，如果有，将该点所在的行、列和正、反对角线的灯数目分别减 $1$，并且将灯从网格中去掉。

最后，返回答案数组即可。

时间复杂度 $O(m + q)$。其中 $m$ 和 $q$ 分别为数组 $\textit{lamps}$ 和 $\textit{queries}$ 的长度。

## Solution Explanation (English)

### Solution 1: Hash Table

> **Thinking**
>
> The grid side $n$ can be $10^9$, so simulating illumination cell by cell is impossible. There are at most $2\times 10^4$ lamps and queries, so only the occupied rows, columns, and diagonals matter.
>
> A lamp at $(x,y)$ lights row $x$, column $y$, and the diagonals $x-y$ and $x+y$. A query cell is lit iff any of those four lines still holds a lamp; we then turn off lamps on that cell and its eight neighbors, decreasing the corresponding line counts.
>
> A set stores unique lamp coordinates and four hash maps count lamps per line. Each query checks the four counts and updates a constant-size neighborhood, so the time depends on the number of lamps and queries, not on $n$.

Suppose the coordinates of a lamp are $(x, y)$. Then, the row value is $x$, the column value is $y$, the main diagonal value is $x-y$, and the anti-diagonal value is $x+y$. Once we determine the unique value identifier for a line, we can use a hash table to record the number of lamps on that line.

We traverse the array $\textit{lamps}$, and for each lamp, we increment the count of lamps in its row, column, main diagonal, and anti-diagonal by $1$.

Note that when processing $\textit{lamps}$, we need to remove duplicates because we treat repeated lamps as the same lamp.

Next, we traverse the queries and check if there are lamps in the row, column, main diagonal, or anti-diagonal of the current query point. If there are, we set the value to $1$, indicating that the point is illuminated during the query. Then, we perform the turn-off operation by checking the eight neighboring points of the query point and the point itself to see if there are any lamps. If there are, we decrement the count of lamps in the corresponding row, column, main diagonal, and anti-diagonal by $1$ and remove the lamp from the grid.

Finally, we return the answer array.

The time complexity is $O(m + q)$, where $m$ and $q$ are the lengths of the arrays $\textit{lamps}$ and $\textit{queries}$, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 n, lamps, queries"]) --> A["集合 s 去重存灯并统计行, 列, 主副对角线计数"]
    A --> B["遍历每个查询点 (r, c)"]
    B --> C{"四条线对应哈希表任一计数大于 0?"}
    C -->|"是"| D["记录结果 1"]
    C -->|"否"| E["记录结果 0"]
    D --> F["检查九宫格内存在的灯并从 s 与四表移除"]
    E --> F
    F --> Z(["全部查询完返回答案数组"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1001 Grid Illumination.js](./1001%20Grid%20Illumination.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/grid-illumination/description/
 */

/**
 * @param {number} n
 * @param {number[][]} lamps
 * @param {number[][]} queries
 * @return {number[]}
 */
function gridIllumination(n, lamps, queries) {
    const row = new Map();
    const col = new Map();
    const diag1 = new Map();
    const diag2 = new Map();
    const s = new Set();
    const f = (i, j)=>`${i},${j}`;
    for (const [i, j] of lamps){
        const k = f(i, j);
        if (s.has(k)) {
            continue;
        }
        s.add(k);
        row.set(i, (row.get(i) || 0) + 1);
        col.set(j, (col.get(j) || 0) + 1);
        diag1.set(i - j, (diag1.get(i - j) || 0) + 1);
        diag2.set(i + j, (diag2.get(i + j) || 0) + 1);
    }
    const ans = [];
    for (const [i, j] of queries){
        if (row.get(i) > 0 || col.get(j) > 0 || diag1.get(i - j) > 0 || diag2.get(i + j) > 0) {
            ans.push(1);
        } else {
            ans.push(0);
        }
        for(let x = i - 1; x <= i + 1; ++x){
            for(let y = j - 1; y <= j + 1; ++y){
                if (x < 0 || x >= n || y < 0 || y >= n || !s.has(f(x, y))) {
                    continue;
                }
                s.delete(f(x, y));
                row.set(x, row.get(x) - 1);
                col.set(y, col.get(y) - 1);
                diag1.set(x - y, diag1.get(x - y) - 1);
                diag2.set(x + y, diag2.get(x + y) - 1);
            }
        }
    }
    return ans;
}
```

### Go

> 源码：[1001 Grid Illumination.go](./1001%20Grid%20Illumination.go)

```go
// @desc see:https://leetcode.com/problems/grid-illumination/description/

func gridIllumination(n int, lamps [][]int, queries [][]int) []int {
	row, col, diag1, diag2 := map[int]int{}, map[int]int{}, map[int]int{}, map[int]int{}
	type pair struct{ x, y int }
	s := map[pair]bool{}
	for _, lamp := range lamps {
		i, j := lamp[0], lamp[1]
		p := pair{i, j}
		if !s[p] {
			s[p] = true
			row[i]++
			col[j]++
			diag1[i-j]++
			diag2[i+j]++
		}
	}
	m := len(queries)
	ans := make([]int, m)
	for k, q := range queries {
		i, j := q[0], q[1]
		if row[i] > 0 || col[j] > 0 || diag1[i-j] > 0 || diag2[i+j] > 0 {
			ans[k] = 1
		}
		for x := i - 1; x <= i+1; x++ {
			for y := j - 1; y <= j+1; y++ {
				p := pair{x, y}
				if s[p] {
					s[p] = false
					row[x]--
					col[y]--
					diag1[x-y]--
					diag2[x+y]--
				}
			}
		}
	}
	return ans
}
```

### Rust

> 源码：[1001 Grid Illumination.rs](./1001%20Grid%20Illumination.rs)

```rust
// @desc see:https://leetcode.com/problems/grid-illumination/description/

use std::collections::hash_map::{Entry, OccupiedEntry};
use std::collections::{HashMap, HashSet};

#[derive(Default)]
struct Counter(HashMap<u32, u16>);

impl Counter {
    fn add(&mut self, key: u32) {
        self.0.entry(key).and_modify(|count| *count += 1).or_insert(1);
    }

    fn unwrap_occupied<K, V>(entry: Entry<K, V>) -> OccupiedEntry<K, V> {
        match entry {
            Entry::Occupied(entry) => entry,
            Entry::Vacant(_) => unreachable!(),
        }
    }

    fn remove(&mut self, key: u32) {
        let entry = Self::unwrap_occupied(self.0.entry(key));

        if *entry.get() == 1 {
            entry.remove();
        } else {
            *entry.into_mut() -= 1;
        }
    }

    fn query(&self, key: u32) -> u16 {
        self.0.get(&key).copied().unwrap_or(0)
    }
}

impl Solution {
    pub fn grid_illumination(n: i32, lamps: Vec<Vec<i32>>, queries: Vec<Vec<i32>>) -> Vec<i32> {
        let n_minus_1 = n.cast_unsigned() - 1;

        let mut lamps = lamps
            .iter()
            .map(|lamp| {
                let [y, x] = lamp.as_slice().try_into().unwrap();

                (y.cast_unsigned(), x.cast_unsigned())
            })
            .collect::<HashSet<_>>();

        let mut row_cache = Counter::default();
        let mut column_cache = Counter::default();
        let mut diagonal_cache_1 = Counter::default();
        let mut diagonal_cache_2 = Counter::default();
        let indices = |y, x| (y, x, y + x, y + (n_minus_1 - x));

        for &(y, x) in &lamps {
            let (row_index, column_index, diagonal_index_1, diagonal_index_2) = indices(y, x);

            row_cache.add(row_index);
            column_cache.add(column_index);
            diagonal_cache_1.add(diagonal_index_1);
            diagonal_cache_2.add(diagonal_index_2);
        }

        queries
            .iter()
            .map(|query| {
                let [y, x] = query.as_slice().try_into().unwrap();
                let y = y.cast_unsigned();
                let x = x.cast_unsigned();
                let (row_index, column_index, diagonal_index_1, diagonal_index_2) = indices(y, x);

                let result = i32::from(
                    row_cache.query(row_index)
                        | column_cache.query(column_index)
                        | diagonal_cache_1.query(diagonal_index_1)
                        | diagonal_cache_2.query(diagonal_index_2)
                        != 0,
                );

                for y in [y.wrapping_sub(1), y, y + 1] {
                    for x in [x.wrapping_sub(1), x, x + 1] {
                        if lamps.remove(&(y, x)) {
                            let (row_index, column_index, diagonal_index_1, diagonal_index_2) = indices(y, x);

                            row_cache.remove(row_index);
                            column_cache.remove(column_index);
                            diagonal_cache_1.remove(diagonal_index_1);
                            diagonal_cache_2.remove(diagonal_index_2);
                        }
                    }
                }

                result
            })
            .collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1001](https://leetcode.cn/problems/grid-illumination/description/) · [LeetCode #1001](https://leetcode.com/problems/grid-illumination/description/)。
