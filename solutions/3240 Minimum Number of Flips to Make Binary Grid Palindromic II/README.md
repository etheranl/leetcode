# [3240. 最少翻转次数使二进制矩阵回文 II (Minimum Number of Flips to Make Binary Grid Palindromic II)](https://leetcode.cn/problems/minimum-number-of-flips-to-make-binary-grid-palindromic-ii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`双指针`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-number-of-flips-to-make-binary-grid-palindromic-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-number-of-flips-to-make-binary-grid-palindromic-ii/description/) | 源码：[JavaScript](./3240%20Minimum%20Number%20of%20Flips%20to%20Make%20Binary%20Grid%20Palindromic%20II.js) · [Go](./3240%20Minimum%20Number%20of%20Flips%20to%20Make%20Binary%20Grid%20Palindromic%20II.go) · [Rust](./3240%20Minimum%20Number%20of%20Flips%20to%20Make%20Binary%20Grid%20Palindromic%20II.rs)

## 题目描述

<p>给你一个&nbsp;<code>m x n</code>&nbsp;的二进制矩阵&nbsp;<code>grid</code>&nbsp;。</p>

<p>如果矩阵中一行或者一列从前往后与从后往前读是一样的，那么我们称这一行或者这一列是 <strong>回文</strong>&nbsp;的。</p>

<p>你可以将 <code>grid</code>&nbsp;中任意格子的值 <strong>翻转</strong>&nbsp;，也就是将格子里的值从 <code>0</code>&nbsp;变成 <code>1</code>&nbsp;，或者从 <code>1</code>&nbsp;变成 <code>0</code>&nbsp;。</p>

<p>请你返回 <strong>最少</strong>&nbsp;翻转次数，使得矩阵中 <strong>所有</strong>&nbsp;行和列都是 <strong>回文的</strong>&nbsp;，且矩阵中 <code>1</code>&nbsp;的数目可以被 <code>4</code>&nbsp;<strong>整除</strong>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>grid = [[1,0,0],[0,1,0],[0,0,1]]</span></p>

<p><span class="example-io"><b>输出：</b>3</span></p>

<p><strong>解释：</strong></p>

<p><img src="./images/image.png" style="width: 400px; height: 105px;" /></p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>grid = [[0,1],[0,1],[0,0]]</span></p>

<p><span class="example-io"><b>输出：</b>2</span></p>

<p><strong>解释：</strong></p>

<p><img alt="" src="./images/screenshot-from-2024-07-09-01-37-48.png" style="width: 300px; height: 104px;" /></p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>grid = [[1],[1]]</span></p>

<p><span class="example-io"><b>输出：</b>2</span></p>

<p><strong>解释：</strong></p>

<p><img alt="" src="./images/screenshot-from-2024-08-01-23-05-26.png" style="width: 200px; height: 70px;" /></p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>m == grid.length</code></li>
	<li><code>n == grid[i].length</code></li>
	<li><code>1 &lt;= m * n &lt;= 2 * 10<sup>5</sup></code></li>
	<li><code>0 &lt;= grid[i][j] &lt;= 1</code></li>
</ul>

## 解题思路（中文）

### 方法一：分类讨论

> **思考**
>
> 行与列须同时回文，且 $1$ 的个数为 $4$ 的倍数。四个对称位置必须同值，各取变为全 $0$ 或全 $1$ 的较小代价。中心行/列的配对会牵动 $1$ 的个数模 $4$。
>
> 先处理 $2\times 2$ 轨道。若行列皆奇，正中心只能翻成 $0$。中轴上成对格子：不同则记 $\textit{diff}$，同为 $1$ 则记入 $\textit{cnt1}$。 $\textit{cnt1}\bmod 4=0$ 或存在 $\textit{diff}$ 时用 $\textit{diff}$ 次即可凑模，否则还需额外 $2$ 次。

行和列都是回文的，那么对于任意 $i \in [0, m / 2)$ 和 $j \in [0, n / 2)$，都需要满足 $\textit{grid}[i][j] = \textit{grid}[m - i - 1][j] = \textit{grid}[i][n - j - 1] = \textit{grid}[m - i - 1][n - j - 1]$，要么都变成 $0$，要么都变成 $1$，变成 $0$ 的次数为 $c_0 = \textit{grid}[i][j] + \textit{grid}[m - i - 1][j] + \textit{grid}[i][n - j - 1] + \textit{grid}[m - i - 1][n - j - 1]$，变成 $1$ 的次数为 $c_1 = 4 - c_0$，取两者的较小值，累加到答案中。

接下来，我们再讨论 $m$ 和 $n$ 的奇偶性：

- 如果 $m$ 和 $n$ 都是偶数，那么直接返回答案；
- 如果 $m$ 和 $n$ 都是奇数，那么最中间的格子只能是 $0$，因为题目要求 $1$ 的数目可以被 $4$ 整除；
- 如果 $m$ 是奇数，而 $n$ 是偶数，那么我们需要考虑最中间的一行；
- 如果 $m$ 是偶数，而 $n$ 是奇数，那么我们需要考虑最中间的一列。

对于后两种情况，我们需要统计最中间的一行或一列中对应位置不相同的格子对数 $\textit{diff}$，以及对应位置相同且为 $1$ 的格子个数 $\textit{cnt1}$，然后再分情况讨论：

- 如果 $\textit{cnt1} \bmod 4 = 0$，那么我们只需要将 $\textit{diff}$ 个格子变成 $0$ 即可，操作次数为 $\textit{diff}$；
- 否则，说明 $\textit{cnt1} = 2$，此时如果 $\textit{diff} \gt 0$，我们可以将其中一个格子变成 $1$，使得 $\textit{cnt1} = 4$，那么剩下的 $\textit{diff} - 1$ 个格子变成 $0$ 即可，操作次数一共为 $\textit{diff}$。
- 否则，如果 $\textit{diff} = 0$，我们就把 $2$ 个格子变成 $0$，使得 $\textit{cnt1} \bmod 4 = 0$，操作次数为 $2$。

我们将操作次数累加到答案中，最后返回答案即可。

时间复杂度 $O(mn)$，空间复杂度 $O(1)$。其中 $m$ 和 $n$ 分别是矩阵的行数和列数。

## Solution Explanation (English)

### Solution 1: Case Analysis

> **Thinking**
>
> Rows and columns must all be palindromes and the number of $1$s must be a multiple of $4$. Each four-cycle of symmetric cells must become all $0$ or all $1$. Mid-row or mid-column pairs affect the count modulo $4$.
>
> Fix $2\times 2$ orbits first. If both dimensions are odd, the center must become $0$. On the middle axis, mismatched pairs add $\textit{diff}$ and equal $1$-pairs add to $\textit{cnt1}$. If $\textit{cnt1}\equiv 0\pmod 4$ or some $\textit{diff}$ exists, $\textit{diff}$ flips finish the modulus; otherwise two extra flips are required.

If both rows and columns are palindromic, then for any $i \in [0, m / 2)$ and $j \in [0, n / 2)$, it must satisfy $\textit{grid}[i][j] = \textit{grid}[m - i - 1][j] = \textit{grid}[i][n - j - 1] = \textit{grid}[m - i - 1][n - j - 1]$. They must either all become $0$ or all become $1$. The number of changes to $0$ is $c_0 = \textit{grid}[i][j] + \textit{grid}[m - i - 1][j] + \textit{grid}[i][n - j - 1] + \textit{grid}[m - i - 1][n - j - 1]$, and the number of changes to $1$ is $c_1 = 4 - c_0$. We take the minimum of the two and add it to the answer.

Next, we discuss the parity of $m$ and $n$:

- If both $m$ and $n$ are even, we directly return the answer.
- If both $m$ and $n$ are odd, the center cell must be $0$ because the number of $1$s must be divisible by $4$.
- If $m$ is odd and $n$ is even, we need to consider the middle row.
- If $m$ is even and $n$ is odd, we need to consider the middle column.

For the latter two cases, we need to count the number of differing pairs of cells $\textit{diff}$ in the middle row or column, and the number of cells that are the same and equal to $1$ $\textit{cnt1}$. Then we discuss the following cases:

- If $\textit{cnt1} \bmod 4 = 0$, we only need to change the $\textit{diff}$ cells to $0$, and the number of operations is $\text{diff }$.
- Otherwise, if $\textit{cnt1} = 2$, if $\textit{diff} \gt 0$, we can change one of the cells to $1$ to make $\textit{cnt1} = 4$, and then change the remaining $\textit{diff} - 1$ cells to $0$. The total number of operations is $\textit{diff}$.
- Otherwise, if $\textit{diff} = 0$, we change the $2$ cells to $0$ to make $\textit{cnt1} \bmod 4 = 0$, and the number of operations is $2$.

We add the number of operations to the answer and finally return the answer.

The time complexity is $O(mn)$, and the space complexity is $O(1)$, where $m$ and $n$ are the number of rows and columns of the matrix, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 m×n 矩阵 grid"]) --> A["四元对称组统计 1 的个数，取变全 0 或全 1 较小代价"]
    A --> B{"m, n 均奇且中心格为 1?"}
    B -->|"是"| C["中心格必翻为 0，ans += 1"]
    B -->|"否"| D["统计中轴对称对的差异数 diff 与同为 1 对的 1 总数 cnt1"]
    C --> D
    D --> E{"diff 大于 0 或 cnt1 % 4 == 0?"}
    E -->|"是"| F["ans += diff 即可凑成 4 的倍数"]
    E -->|"否"| G["无差可调，额外翻一对 1 为 0，ans += 2"]
    F --> Z(["返回最少翻转次数 ans"])
    G --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3240 Minimum Number of Flips to Make Binary Grid Palindromic II.js](./3240%20Minimum%20Number%20of%20Flips%20to%20Make%20Binary%20Grid%20Palindromic%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-number-of-flips-to-make-binary-grid-palindromic-ii/description/
 */

/**
 * @param {number[][]} grid
 * @return {number}
 */
function minFlips(grid) {
    const m = grid.length;
    const n = grid[0].length;
    let ans = 0;
    for(let i = 0; i < Math.floor(m / 2); i++){
        for(let j = 0; j < Math.floor(n / 2); j++){
            const x = m - i - 1;
            const y = n - j - 1;
            const cnt1 = grid[i][j] + grid[x][j] + grid[i][y] + grid[x][y];
            ans += Math.min(cnt1, 4 - cnt1);
        }
    }
    if (m % 2 === 1 && n % 2 === 1) {
        ans += grid[Math.floor(m / 2)][Math.floor(n / 2)];
    }
    let diff = 0, cnt1 = 0;
    if (m % 2 === 1) {
        for(let j = 0; j < Math.floor(n / 2); j++){
            if (grid[Math.floor(m / 2)][j] === grid[Math.floor(m / 2)][n - j - 1]) {
                cnt1 += grid[Math.floor(m / 2)][j] * 2;
            } else {
                diff += 1;
            }
        }
    }
    if (n % 2 === 1) {
        for(let i = 0; i < Math.floor(m / 2); i++){
            if (grid[i][Math.floor(n / 2)] === grid[m - i - 1][Math.floor(n / 2)]) {
                cnt1 += grid[i][Math.floor(n / 2)] * 2;
            } else {
                diff += 1;
            }
        }
    }
    ans += cnt1 % 4 === 0 || diff > 0 ? diff : 2;
    return ans;
}
```

### Go

> 源码：[3240 Minimum Number of Flips to Make Binary Grid Palindromic II.go](./3240%20Minimum%20Number%20of%20Flips%20to%20Make%20Binary%20Grid%20Palindromic%20II.go)

```go
// @desc see:https://leetcode.com/problems/minimum-number-of-flips-to-make-binary-grid-palindromic-ii/description/

func minFlips(grid [][]int) int {
	m, n := len(grid), len(grid[0])
	ans := 0

	for i := 0; i < m/2; i++ {
		for j := 0; j < n/2; j++ {
			x, y := m-i-1, n-j-1
			cnt1 := grid[i][j] + grid[x][j] + grid[i][y] + grid[x][y]
			ans += min(cnt1, 4-cnt1)
		}
	}

	if m%2 == 1 && n%2 == 1 {
		ans += grid[m/2][n/2]
	}

	diff, cnt1 := 0, 0

	if m%2 == 1 {
		for j := 0; j < n/2; j++ {
			if grid[m/2][j] == grid[m/2][n-j-1] {
				cnt1 += grid[m/2][j] * 2
			} else {
				diff += 1
			}
		}
	}

	if n%2 == 1 {
		for i := 0; i < m/2; i++ {
			if grid[i][n/2] == grid[m-i-1][n/2] {
				cnt1 += grid[i][n/2] * 2
			} else {
				diff += 1
			}
		}
	}

	if cnt1%4 == 0 || diff > 0 {
		ans += diff
	} else {
		ans += 2
	}

	return ans
}
```

### Rust

> 源码：[3240 Minimum Number of Flips to Make Binary Grid Palindromic II.rs](./3240%20Minimum%20Number%20of%20Flips%20to%20Make%20Binary%20Grid%20Palindromic%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-number-of-flips-to-make-binary-grid-palindromic-ii/description/

impl Solution {
    fn index_fn(index: usize) -> impl for<'a> Fn(&'a Vec<u32>) -> Option<&u32> + Copy {
        move |v| v.get(index)
    }

    fn iter_both_end<T>(s: &[T]) -> impl DoubleEndedIterator<Item = (&T, &T)> {
        let (left, right) = s.split_at(s.len() / 2);

        left.iter().zip(right.iter().rev())
    }

    pub fn min_flips(grid: Vec<Vec<i32>>) -> i32 {
        let grid = grid
            .into_iter()
            .map(|row| row.into_iter().map(i32::cast_unsigned).collect())
            .collect::<Vec<Vec<_>>>();

        let mut result = 0;

        Self::iter_both_end(&grid).for_each(|(top_row, bottom_row)| {
            Self::iter_both_end(top_row)
                .zip(Self::iter_both_end(bottom_row))
                .for_each(|((&x, &y), (&z, &w))| {
                    let ones = x + y + z + w;

                    result += ones.min(4 - ones);
                });
        });

        let mut total_ones = 0;
        let mut diff_pairs = 0;

        if !grid.len().is_multiple_of(2) {
            let middle_row = &grid[grid.len() / 2];
            let half_row_len = middle_row.len() / 2;

            if !middle_row.len().is_multiple_of(2) {
                result += middle_row[half_row_len];
            }

            Self::iter_both_end(middle_row).for_each(|(&x, &y)| {
                total_ones += x + y;
                diff_pairs += x ^ y;
            });
        }

        let columns = grid.first().map_or(0, Vec::len);

        if !columns.is_multiple_of(2) {
            let (top, bottom) = grid.split_at(grid.len() / 2);
            let get_value = Self::index_fn(columns / 2);

            top.iter()
                .filter_map(get_value)
                .zip(bottom.iter().filter_map(get_value).rev())
                .for_each(|(&x, &y)| {
                    total_ones += x + y;
                    diff_pairs += x ^ y;
                });
        }

        result += diff_pairs;

        if ((total_ones - diff_pairs) & 2 != 0) && diff_pairs == 0 {
            result += 2;
        }

        result.cast_signed()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3240](https://leetcode.cn/problems/minimum-number-of-flips-to-make-binary-grid-palindromic-ii/description/) · [LeetCode #3240](https://leetcode.com/problems/minimum-number-of-flips-to-make-binary-grid-palindromic-ii/description/)。
