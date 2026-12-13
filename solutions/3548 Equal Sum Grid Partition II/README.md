# [3548. 等和矩阵分割 II (Equal Sum Grid Partition II)](https://leetcode.cn/problems/equal-sum-grid-partition-ii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`枚举`、`矩阵`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/equal-sum-grid-partition-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/equal-sum-grid-partition-ii/description/) | 源码：[JavaScript](./3548%20Equal%20Sum%20Grid%20Partition%20II.js) · [Go](./3548%20Equal%20Sum%20Grid%20Partition%20II.go) · [Rust](./3548%20Equal%20Sum%20Grid%20Partition%20II.rs)

## 题目描述

<p>给你一个由正整数组成的 <code>m x n</code> 矩阵 <code>grid</code>。你的任务是判断是否可以通过&nbsp;<strong>一条水平或一条垂直分割线&nbsp;</strong>将矩阵分割成两部分，使得：</p>

<ul>
	<li>分割后形成的每个部分都是&nbsp;<strong>非空<code> 的</code></strong>。</li>
	<li>两个部分中所有元素的和&nbsp;<strong>相等&nbsp;</strong>，或者总共&nbsp;<strong>最多移除一个单元格 </strong>（从其中一个部分中）的情况下可以使它们相等。</li>
	<li>如果移除某个单元格，剩余部分必须保持&nbsp;<strong>连通&nbsp;</strong>。</li>
</ul>

<p>如果存在这样的分割，返回 <code>true</code>；否则，返回 <code>false</code>。</p>

<p><strong>注意：</strong> 如果一个部分中的每个单元格都可以通过向上、向下、向左或向右移动到达同一部分中的其他单元格，则认为这一部分是 <strong>连通</strong> 的。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">grid = [[1,4],[2,3]]</span></p>

<p><strong>输出：</strong> <span class="example-io">true</span></p>

<p><strong>解释：</strong></p>

<p><img alt="" src="./images/1746840111-qowVBK-lc.jpeg" style="height: 180px; width: 180px;" /></p>

<ul>
	<li>在第 0 行和第 1 行之间进行水平分割，结果两部分的元素和为 <code>1 + 4 = 5</code> 和 <code>2 + 3 = 5</code>，相等。因此答案是 <code>true</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">grid = [[1,2],[3,4]]</span></p>

<p><strong>输出：</strong> <span class="example-io">true</span></p>

<p><strong>解释：</strong></p>

<p><img alt="" src="./images/1746840111-gqGlwe-chatgpt-image-apr-1-2025-at-05_28_12-pm.png" style="height: 180px; width: 180px;" /></p>

<ul>
	<li>在第 0 列和第 1 列之间进行垂直分割，结果两部分的元素和为 <code>1 + 3 = 4</code> 和 <code>2 + 4 = 6</code>。</li>
	<li>通过从右侧部分移除 <code>2</code> （<code>6 - 2 = 4</code>），两部分的元素和相等，并且两部分保持连通。因此答案是 <code>true</code>。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">grid = [[1,2,4],[2,3,5]]</span></p>

<p><strong>输出：</strong> <span class="example-io">false</span></p>

<p><strong>解释：</strong></p>

<p><strong><img alt="" src="./images/1746840111-NLKmla-chatgpt-image-apr-2-2025-at-02_50_29-am.png" style="height: 180px; width: 180px;" /></strong></p>

<ul>
	<li>在第 0 行和第 1 行之间进行水平分割，结果两部分的元素和为 <code>1 + 2 + 4 = 7</code> 和 <code>2 + 3 + 5 = 10</code>。</li>
	<li>通过从底部部分移除 <code>3</code> （<code>10 - 3 = 7</code>），两部分的元素和相等，但底部部分不再连通（分裂为 <code>[2]</code> 和 <code>[5]</code>）。因此答案是 <code>false</code>。</li>
</ul>
</div>

<p><strong class="example">示例 4：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">grid = [[4,1,8],[3,2,6]]</span></p>

<p><strong>输出：</strong> <span class="example-io">false</span></p>

<p><strong>解释：</strong></p>

<p>不存在有效的分割，因此答案是 <code>false</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= m == grid.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= n == grid[i].length &lt;= 10<sup>5</sup></code></li>
	<li><code>2 &lt;= m * n &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= grid[i][j] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：枚举分割线

> **思考**
>
> 上一题要求两半和恰好相等；此处还可以删去一个格子，但删后该半仍须连通。 $mn \le 10^5$，应对分割线做一次扫描而非枚举格子。
>
> 枚举水平切割，维护两侧和与元素计数。和相等则成功；否则看差值是否出现在较大一侧，并检查该侧行数、列数及差值是否落在边界，以保证删除后连通。转置后再跑一遍即覆盖竖切。

我们可以先枚举水平分割线，计算分割后两部分的元素和，并使用哈希表记录每个部分中元素的出现次数。

对于每条分割线，我们需要判断两部分的元素和是否相等，或者是否可以通过移除一个单元格使它们相等。如果两部分的元素和相等，那么我们直接返回 $\textit{true}$。如果两部分的元素和不相等，我们需要计算它们的差值 $\textit{diff}$，如果 $\textit{diff}$ 在较大部分的哈希表中存在，并且满足移除该单元格后两部分仍然连通的条件，那么我们也返回 $\textit{true}$。

连通性的判断可以通过以下条件来实现：

- 该部分的行数大于 $1$ 且列数大于 $1$。
- 该部分的行数等于 $1$，且移除的单元格位于该部分的边界（即第一列或最后一列）。
- 该部分的行数等于 $1$，且移除的单元格位于该部分的边界（即第一行或最后一行）。

满足上述条件之一即可保证移除单元格后该部分仍然连通。

我们还需要枚举垂直分割线，方法与水平分割线类似。为了方便枚举垂直分割线，我们可以先对矩阵进行转置，然后使用相同的逻辑进行判断。

时间复杂度 $O(mn)$，空间复杂度 $O(mn)$。其中 $m$ 和 $n$ 分别是矩阵的行数和列数。

## Solution Explanation (English)

### Method 1: Enumerate Partition Lines

> **Thinking**
>
> The previous problem required equal sums. Here one cell may be removed, but that half must stay connected. $mn \le 10^5$, so scan cut lines rather than every cell pair.
>
> Enumerate horizontal cuts, keeping both sums and value counts. Equal sums succeed; otherwise test whether the difference occurs in the larger half and whether that half’s shape plus the cell’s position keep it connected. Transpose and repeat for vertical cuts.

We can first enumerate horizontal partition lines, compute the element sum of each resulting part, and use hash maps to record the occurrence count of elements in each part.

For each partition line, we need to determine whether the sums of the two parts are equal, or whether removing one cell can make them equal. If the sums are equal, we directly return $\textit{true}$. If the sums are not equal, we compute their difference $\textit{diff}$. If $\textit{diff}$ exists in the hash map of the larger part and satisfies the connectivity condition after removing that cell, we also return $\textit{true}$.

The connectivity condition can be checked using the following criteria:

- The part has more than $1$ row and more than $1$ column.
- The part has exactly $1$ row, and the removed cell is on the boundary of that part (i.e., the first column or the last column).
- The part has exactly $1$ row, and the removed cell is on the boundary of that part (i.e., the first row or the last row).

Satisfying any one of the above conditions guarantees that the part remains connected after removing the cell.

We also need to enumerate vertical partition lines, which is similar to the horizontal case. To simplify the enumeration of vertical partition lines, we can first transpose the matrix and then apply the same logic.

The time complexity is $O(mn)$, and the space complexity is $O(mn)$, where $m$ and $n$ are the number of rows and columns of the matrix, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二维矩阵 grid"]) --> A["定义横切检查函数统计上下和与哈希频次"]
    A --> B["枚举每条水平线比较两半差值"]
    B --> C{"相等或较大侧删去连通合法块等于差值?"}
    C -->|"是"| Z(["返回 true"])
    C -->|"否"| D["将矩阵转置后复跑横切检查覆盖竖切"]
    D --> E(["返回横竖切检查的并集结果"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3548 Equal Sum Grid Partition II.js](./3548%20Equal%20Sum%20Grid%20Partition%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/equal-sum-grid-partition-ii/description/
 */

/**
 * @param {number[][]} grid
 * @return {boolean}
 */
function canPartitionGrid(grid) {
    return check(grid) || check(rotate(grid));
}
function check(g) {
    const m = g.length, n = g[0].length;
    let s1 = 0, s2 = 0;
    const cnt1 = new Map();
    const cnt2 = new Map();
    for (const row of g){
        for (const x of row){
            s2 += x;
            cnt2.set(x, (cnt2.get(x) || 0) + 1);
        }
    }
    for(let i = 0; i < m - 1; i++){
        for (const x of g[i]){
            s1 += x;
            s2 -= x;
            cnt1.set(x, (cnt1.get(x) || 0) + 1);
            cnt2.set(x, (cnt2.get(x) || 0) - 1);
        }
        if (s1 === s2) return true;
        if (s1 < s2) {
            const diff = s2 - s1;
            if ((cnt2.get(diff) || 0) > 0) {
                if (m - i - 1 > 1 && n > 1 || i === m - 2 && (g[i + 1][0] === diff || g[i + 1][n - 1] === diff) || n === 1 && (g[i + 1][0] === diff || g[m - 1][0] === diff)) return true;
            }
        } else {
            const diff = s1 - s2;
            if ((cnt1.get(diff) || 0) > 0) {
                if (i + 1 > 1 && n > 1 || i === 0 && (g[0][0] === diff || g[0][n - 1] === diff) || n === 1 && (g[0][0] === diff || g[i][0] === diff)) return true;
            }
        }
    }
    return false;
}
function rotate(grid) {
    const m = grid.length, n = grid[0].length;
    const t = Array.from({
        length: n
    }, ()=>Array(m).fill(0));
    for(let i = 0; i < m; i++){
        for(let j = 0; j < n; j++){
            t[j][i] = grid[i][j];
        }
    }
    return t;
}
```

### Go

> 源码：[3548 Equal Sum Grid Partition II.go](./3548%20Equal%20Sum%20Grid%20Partition%20II.go)

```go
// @desc see:https://leetcode.com/problems/equal-sum-grid-partition-ii/description/

func canPartitionGrid(grid [][]int) bool {
	return check(grid) || check(rotate(grid))
}

func check(g [][]int) bool {
	m, n := len(g), len(g[0])
	var s1, s2 int64

	cnt1 := map[int64]int{}
	cnt2 := map[int64]int{}

	for _, row := range g {
		for _, x := range row {
			v := int64(x)
			s2 += v
			cnt2[v]++
		}
	}

	for i := 0; i < m-1; i++ {
		for _, x := range g[i] {
			v := int64(x)
			s1 += v
			s2 -= v
			cnt1[v]++
			cnt2[v]--
		}

		if s1 == s2 {
			return true
		}

		if s1 < s2 {
			diff := s2 - s1
			if cnt2[diff] > 0 {
				if (m-i-1 > 1 && n > 1) ||
					(i == m-2 && (int64(g[i+1][0]) == diff || int64(g[i+1][n-1]) == diff)) ||
					(n == 1 && (int64(g[i+1][0]) == diff || int64(g[m-1][0]) == diff)) {
					return true
				}
			}
		} else {
			diff := s1 - s2
			if cnt1[diff] > 0 {
				if (i+1 > 1 && n > 1) ||
					(i == 0 && (int64(g[0][0]) == diff || int64(g[0][n-1]) == diff)) ||
					(n == 1 && (int64(g[0][0]) == diff || int64(g[i][0]) == diff)) {
					return true
				}
			}
		}
	}

	return false
}

func rotate(grid [][]int) [][]int {
	m, n := len(grid), len(grid[0])
	t := make([][]int, n)
	for i := range t {
		t[i] = make([]int, m)
	}
	for i := 0; i < m; i++ {
		for j := 0; j < n; j++ {
			t[j][i] = grid[i][j]
		}
	}
	return t
}
```

### Rust

> 源码：[3548 Equal Sum Grid Partition II.rs](./3548%20Equal%20Sum%20Grid%20Partition%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/equal-sum-grid-partition-ii/description/

use std::collections::HashMap;

impl Solution {
    pub fn can_partition_grid(grid: Vec<Vec<i32>>) -> bool {
        fn check(g: &[Vec<i32>]) -> bool {
            let m = g.len();
            let n = g[0].len();
            let mut s1: i64 = 0;
            let mut s2: i64 = 0;
            let mut cnt1: HashMap<i64, usize> = HashMap::new();
            let mut cnt2: HashMap<i64, usize> = HashMap::new();

            for row in g {
                for &x in row {
                    let v = x as i64;
                    s2 += v;
                    *cnt2.entry(v).or_insert(0) += 1;
                }
            }

            for i in 0..m.saturating_sub(1) {
                for &x in &g[i] {
                    let v = x as i64;
                    s1 += v;
                    s2 -= v;
                    *cnt1.entry(v).or_insert(0) += 1;
                    if let Some(c) = cnt2.get_mut(&v) {
                        *c -= 1;
                    }
                }

                if s1 == s2 {
                    return true;
                }

                if s1 < s2 {
                    let diff = s2 - s1;
                    if cnt2.get(&diff).copied().unwrap_or(0) > 0
                        && ((m - i - 1 > 1 && n > 1)
                            || (i == m - 2
                                && (g[i + 1][0] as i64 == diff || g[i + 1][n - 1] as i64 == diff))
                            || (n == 1
                                && (g[i + 1][0] as i64 == diff || g[m - 1][0] as i64 == diff)))
                    {
                        return true;
                    }
                } else {
                    let diff = s1 - s2;
                    if cnt1.get(&diff).copied().unwrap_or(0) > 0
                        && ((i + 1 > 1 && n > 1)
                            || (i == 0 && (g[0][0] as i64 == diff || g[0][n - 1] as i64 == diff))
                            || (n == 1 && (g[0][0] as i64 == diff || g[i][0] as i64 == diff)))
                    {
                        return true;
                    }
                }
            }

            false
        }

        let m = grid.len();
        let n = grid[0].len();
        let mut t = vec![vec![0; m]; n];
        for i in 0..m {
            for j in 0..n {
                t[j][i] = grid[i][j];
            }
        }

        check(&grid) || check(&t)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3548](https://leetcode.cn/problems/equal-sum-grid-partition-ii/description/) · [LeetCode #3548](https://leetcode.com/problems/equal-sum-grid-partition-ii/description/)。
