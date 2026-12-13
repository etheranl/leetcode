# [1659. 最大化网格幸福感 (Maximize Grid Happiness)](https://leetcode.cn/problems/maximize-grid-happiness/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`位运算`、`记忆化`、`动态规划`、`位掩码`
>
> [力扣中文题面](https://leetcode.cn/problems/maximize-grid-happiness/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximize-grid-happiness/description/) | 源码：[JavaScript](./1659%20Maximize%20Grid%20Happiness.js) · [Go](./1659%20Maximize%20Grid%20Happiness.go) · [Rust](./1659%20Maximize%20Grid%20Happiness.rs)

## 题目描述

<p>给你四个整数 <code>m</code>、<code>n</code>、<code>introvertsCount</code> 和 <code>extrovertsCount</code> 。有一个 <code>m x n</code> 网格，和两种类型的人：内向的人和外向的人。总共有 <code>introvertsCount</code> 个内向的人和 <code>extrovertsCount</code> 个外向的人。</p>

<p>请你决定网格中应当居住多少人，并为每个人分配一个网格单元。 注意，<strong>不必</strong> 让所有人都生活在网格中。</p>

<p>每个人的 <strong>幸福感</strong> 计算如下：</p>

<ul>
	<li>内向的人 <strong>开始</strong> 时有 <code>120</code> 个幸福感，但每存在一个邻居（内向的或外向的）他都会 <strong>失去</strong>  <code>30</code> 个幸福感。</li>
	<li>外向的人 <strong>开始</strong> 时有 <code>40</code> 个幸福感，每存在一个邻居（内向的或外向的）他都会 <strong>得到</strong>  <code>20</code> 个幸福感。</li>
</ul>

<p>邻居是指居住在一个人所在单元的上、下、左、右四个直接相邻的单元中的其他人。</p>

<p><strong>网格幸福感</strong> 是每个人幸福感的 <strong>总和</strong> 。 返回 <strong>最大可能的网格幸福感</strong> 。</p>

<p> </p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/grid_happiness.png" style="width: 261px; height: 121px;" />
<pre>
<strong>输入：</strong>m = 2, n = 3, introvertsCount = 1, extrovertsCount = 2
<strong>输出：</strong>240
<strong>解释：</strong>假设网格坐标 (row, column) 从 1 开始编号。
将内向的人放置在单元 (1,1) ，将外向的人放置在单元 (1,3) 和 (2,3) 。
- 位于 (1,1) 的内向的人的幸福感：120（初始幸福感）- (0 * 30)（0 位邻居）= 120
- 位于 (1,3) 的外向的人的幸福感：40（初始幸福感）+ (1 * 20)（1 位邻居）= 60
- 位于 (2,3) 的外向的人的幸福感：40（初始幸福感）+ (1 * 20)（1 位邻居）= 60
网格幸福感为：120 + 60 + 60 = 240
上图展示该示例对应网格中每个人的幸福感。内向的人在浅绿色单元中，而外向的人在浅紫色单元中。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>m = 3, n = 1, introvertsCount = 2, extrovertsCount = 1
<strong>输出：</strong>260
<strong>解释：</strong>将内向的人放置在单元 (1,1) 和 (3,1) ，将外向的人放置在单元 (2,1) 。
- 位于 (1,1) 的内向的人的幸福感：120（初始幸福感）- (1 * 30)（1 位邻居）= 90
- 位于 (2,1) 的外向的人的幸福感：40（初始幸福感）+ (2 * 20)（2 位邻居）= 80
- 位于 (3,1) 的内向的人的幸福感：120（初始幸福感）- (1 * 30)（1 位邻居）= 90
网格幸福感为 90 + 80 + 90 = 260
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>m = 2, n = 2, introvertsCount = 4, extrovertsCount = 0
<strong>输出：</strong>240
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= m, n <= 5</code></li>
	<li><code>0 <= introvertsCount, extrovertsCount <= min(m * n, 6)</code></li>
</ul>

## 解题思路（中文）

### 方法一：三进制状态压缩 + 记忆化搜索

> **思考**
>
> 网格至多 $5\times 5$，每格空置、内向或外向，相邻会对幸福感产生固定修正。整表搜索 $3^{mn}$ 过大，但一行只有 $3^n \le 243$ 种填法。
>
> 预处理每行自身幸福感 $f$、相邻两行之间的贡献 $g$，以及该行消耗的内向、外向人数。
>
> 按行记忆化 $\textit{dfs}(i,\textit{pre},ic,ec)$：枚举当前行状态，扣人数并累加 $f+g$，取最大。

我们注意到，题目中 $1 \leq m, n \leq 5$，并且每个网格单元只有三种状态，即：不分配人员、分配内向的人、分配外向的人。因此，我们可以用 $0$, $1$, $2$ 表示这三种状态，网格中的每一行可以用一个长度为 $n$ 的三进制数表示。

我们定义一个函数 $\textit{dfs}(i, \textit{pre}, ic, ec)$，表示当前从第 $i$ 行开始，且上一行的状态为 $\textit{pre}$，内向的人还剩 $ic$ 个，外向的人还剩 $ec$ 个时，网格的最大幸福感。那么答案就是 $\textit{dfs}(0, 0, \textit{introvertsCount}, \textit{extrovertsCount})$。

函数 $\textit{dfs}(i, \textit{pre}, ic, ec)$ 的计算过程如下：

如果 $i = m$，表示已经处理完了所有的行，那么返回 $0$；

如果 $ic = 0$ 且 $ec = 0$，表示所有的人都已经分配完了，那么返回 $0$；

否则，枚举当前行的状态 $\textit{cur}$，其中 $\textit{cur} \in [0, 3^n)$，然后计算当前行的幸福感 $f[\textit{cur}]$，以及与上一行的状态 $\textit{pre}$ 之间对幸福感的贡献 $g[\textit{pre}][\textit{cur}]$，并递归计算 $\textit{dfs}(i + 1, \textit{cur}, ic - ix[\textit{cur}], ec - ex[\textit{cur}])$，最后返回 $f[\textit{cur}] + g[\textit{pre}][\textit{cur}] + \textit{dfs}(i + 1, \textit{cur}, ic - ix[\textit{cur}], ec - ex[\textit{cur}])$ 的最大值，即：

$$
\textit{dfs}(i, \textit{pre}, ic, ec) = \max_{\textit{cur}} \{f[\textit{cur}] + g[\textit{pre}][\textit{cur}] + \textit{dfs}(i + 1, \textit{cur}, ic - ix[\textit{cur}], ec - ex[\textit{cur}])\}
$$

其中：

- $ix[\textit{cur}]$ 表示状态 $\textit{cur}$ 中内向的人的个数；
- $ex[\textit{cur}]$ 表示状态 $\textit{cur}$ 中外向的人的个数；
- $f[\textit{cur}]$ 表示状态 $\textit{cur}$ 中的人的初始幸福感；
- $g[\textit{pre}][\textit{cur}]$ 表示两个相邻状态行对幸福感的贡献。

这些值都可以通过预处理得到。并且，我们可以使用记忆化搜索的方法，避免重复计算。

时间复杂度 $O(3^{2n}(m ic ec + n))$，空间复杂度 $O(3^{2n} + 3^n m ic ec)$。其中 $ic$ 和 $ec$ 分别表示内向的人和外向的人的个数。

## Solution Explanation (English)

### Solution 1: Ternary State Compression + Memoization

> **Thinking**
>
> The grid is at most $5\times 5$ and each cell is empty, introvert, or extrovert, with a fixed happiness delta between neighbors. Full $3^{mn}$ search is too large, but one row has only $3^n \le 243$ fillings.
>
> Precompute each row's own happiness $f$, the bonus $g$ between two consecutive rows, and how many introverts/extroverts that row uses.
>
> Memoize $\textit{dfs}(i,\textit{pre},ic,ec)$ over the current row: try every row mask, subtract people, add $f+g$, and keep the maximum.

We notice that in the problem, $1 \leq m, n \leq 5$, and each grid cell has three states: no personnel assigned, introverted personnel assigned, and extroverted personnel assigned. Therefore, we can use $0$, $1$, $2$ to represent these three states, and each row in the grid can be represented by a ternary number of length $n$.

We define a function $\textit{dfs}(i, \textit{pre}, ic, ec)$, which represents the maximum happiness of the grid starting from the $i$-th row, with the state of the previous row being $\textit{pre}$, $ic$ introverted people left, and $ec$ extroverted people left. The answer is $\textit{dfs}(0, 0, \textit{introvertsCount}, \textit{extrovertsCount})$.

The calculation process of the function $\textit{dfs}(i, \textit{pre}, ic, ec)$ is as follows:

If $i = m$, it means that all rows have been processed, so return $0$;

If $ic = 0$ and $ec = 0$, it means that all people have been assigned, so return $0$;

Otherwise, enumerate the current row's state $\textit{cur}$, where $\textit{cur} \in [0, 3^n)$, then calculate the happiness $f[\textit{cur}]$ of the current row, and the contribution $g[\textit{pre}][\textit{cur}]$ to the happiness between the state $\textit{pre}$ of the previous row, and recursively calculate $\textit{dfs}(i + 1, \textit{cur}, ic - ix[\textit{cur}], ec - ex[\textit{cur}])$, finally return the maximum value of $f[\textit{cur}] + g[\textit{pre}][\textit{cur}] + \textit{dfs}(i + 1, \textit{cur}, ic - ix[\textit{cur}], ec - ex[\textit{cur}])$, that is:

$$
\textit{dfs}(i, \textit{pre}, ic, ec) = \max_{\textit{cur}} \{f[\textit{cur}] + g[\textit{pre}][\textit{cur}] + \textit{dfs}(i + 1, \textit{cur}, ic - ix[\textit{cur}], ec - ex[\textit{cur}])\}
$$

Where:

- $ix[\textit{cur}]$ represents the number of introverted people in state $\textit{cur}$;
- $ex[\textit{cur}]$ represents the number of extroverted people in state $\textit{cur}$;
- $f[\textit{cur}]$ represents the initial happiness of the people in state $\textit{cur}$;
- $g[\textit{pre}][\textit{cur}]$ represents the contribution to happiness of two adjacent state rows.

These values can be obtained through preprocessing. And we can use the method of memoization to avoid repeated calculations.

The time complexity is $O(3^{2n}(m ic ec + n))$, and the space complexity is $O(3^{2n} + 3^n m ic ec)$, where $ic$ and $ec$ represent the number of introverted and extroverted people, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入网格 m, n 与内外向人数 ic, ec"]) --> A["预处理 3 的 n 次方种单行状态自身分 f 与消耗"]
    A --> B["预处理任意相邻两行状态间的交互修正 g"]
    B --> C["定义记忆化搜索 dfs(i, pre, ic, ec)"]
    C --> D["枚举第 i 行兼容状态 cur, 扣减 ic 与 ec"]
    D --> E["状态值 = f[cur] + g[pre][cur] + dfs(i+1, cur, ...)"]
    E --> F["缓存并取各状态最大幸福感"]
    F --> Z(["返回 dfs(0, 0, ic, ec)"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1659 Maximize Grid Happiness.js](./1659%20Maximize%20Grid%20Happiness.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximize-grid-happiness/description/
 */

/**
 * @param {number} m
 * @param {number} n
 * @param {number} introvertsCount
 * @param {number} extrovertsCount
 * @return {number}
 */
function getMaxGridHappiness(m, n, introvertsCount, extrovertsCount) {
    const mx = 3 ** n;
    const f = Array(mx).fill(0);
    const g = Array(mx).fill(0).map(()=>Array(mx).fill(0));
    const h = [
        [
            0,
            0,
            0
        ],
        [
            0,
            -60,
            -10
        ],
        [
            0,
            -10,
            40
        ]
    ];
    const bits = Array(mx).fill(0).map(()=>Array(n).fill(0));
    const ix = Array(mx).fill(0);
    const ex = Array(mx).fill(0);
    const memo = Array(m).fill(0).map(()=>Array(mx).fill(0).map(()=>Array(introvertsCount + 1).fill(0).map(()=>Array(extrovertsCount + 1).fill(-1))));
    for(let i = 0; i < mx; ++i){
        let mask = i;
        for(let j = 0; j < n; ++j){
            const x = mask % 3;
            mask = Math.floor(mask / 3);
            bits[i][j] = x;
            if (x === 1) {
                ix[i] += 1;
                f[i] += 120;
            } else if (x === 2) {
                ex[i] += 1;
                f[i] += 40;
            }
            if (j > 0) {
                f[i] += h[x][bits[i][j - 1]];
            }
        }
    }
    for(let i = 0; i < mx; ++i){
        for(let j = 0; j < mx; ++j){
            for(let k = 0; k < n; ++k){
                g[i][j] += h[bits[i][k]][bits[j][k]];
            }
        }
    }
    const dfs = (i, pre, ic, ec)=>{
        if (i === m || ic === 0 && ec === 0) {
            return 0;
        }
        if (memo[i][pre][ic][ec] !== -1) {
            return memo[i][pre][ic][ec];
        }
        let ans = 0;
        for(let cur = 0; cur < mx; ++cur){
            if (ix[cur] <= ic && ex[cur] <= ec) {
                const a = f[cur] + g[pre][cur];
                const b = dfs(i + 1, cur, ic - ix[cur], ec - ex[cur]);
                ans = Math.max(ans, a + b);
            }
        }
        return memo[i][pre][ic][ec] = ans;
    };
    return dfs(0, 0, introvertsCount, extrovertsCount);
}
```

### Go

> 源码：[1659 Maximize Grid Happiness.go](./1659%20Maximize%20Grid%20Happiness.go)

```go
// @desc see:https://leetcode.com/problems/maximize-grid-happiness/description/

func getMaxGridHappiness(m int, n int, introvertsCount int, extrovertsCount int) int {
	mx := int(math.Pow(3, float64(n)))
	f := make([]int, mx)
	g := make([][]int, mx)
	h := [3][3]int{{0, 0, 0}, {0, -60, -10}, {0, -10, 40}}
	bits := make([][]int, mx)
	ix := make([]int, mx)
	ex := make([]int, mx)
	memo := make([][][][]int, m)
	for i := range g {
		g[i] = make([]int, mx)
		bits[i] = make([]int, n)
	}
	for i := range memo {
		memo[i] = make([][][]int, mx)
		for j := range memo[i] {
			memo[i][j] = make([][]int, introvertsCount+1)
			for k := range memo[i][j] {
				memo[i][j][k] = make([]int, extrovertsCount+1)
				for l := range memo[i][j][k] {
					memo[i][j][k][l] = -1
				}
			}
		}
	}
	for i := 0; i < mx; i++ {
		mask := i
		for j := 0; j < n; j++ {
			x := mask % 3
			mask /= 3
			bits[i][j] = x
			if x == 1 {
				ix[i]++
				f[i] += 120
			} else if x == 2 {
				ex[i]++
				f[i] += 40
			}
			if j > 0 {
				f[i] += h[x][bits[i][j-1]]
			}
		}
	}
	for i := 0; i < mx; i++ {
		for j := 0; j < mx; j++ {
			for k := 0; k < n; k++ {
				g[i][j] += h[bits[i][k]][bits[j][k]]
			}
		}
	}
	var dfs func(int, int, int, int) int
	dfs = func(i, pre, ic, ec int) int {
		if i == m || (ic == 0 && ec == 0) {
			return 0
		}
		if memo[i][pre][ic][ec] != -1 {
			return memo[i][pre][ic][ec]
		}
		ans := 0
		for cur := 0; cur < mx; cur++ {
			if ix[cur] <= ic && ex[cur] <= ec {
				ans = max(ans, f[cur]+g[pre][cur]+dfs(i+1, cur, ic-ix[cur], ec-ex[cur]))
			}
		}
		memo[i][pre][ic][ec] = ans
		return ans
	}
	return dfs(0, 0, introvertsCount, extrovertsCount)
}
```

### Rust

> 源码：[1659 Maximize Grid Happiness.rs](./1659%20Maximize%20Grid%20Happiness.rs)

```rust
// @desc see:https://leetcode.com/problems/maximize-grid-happiness/description/

use std::mem;

impl Solution {
    fn count_personalities(max_patterns: u8) -> Box<[(u8, u8)]> {
        // See <https://oeis.org/A062756> and <https://oeis.org/A081603>.

        let mut result = vec![(0, 0); usize::from(max_patterns)].into_boxed_slice();

        for i in 1..max_patterns {
            let base = result[usize::from(i / 3)];

            result[usize::from(i)] = (base.0 + (i % 3) % 2, base.1 + (i % 3) / 2);
        }

        result
    }

    fn calculate_valid_patterns(max_patterns: u8, introverts_count: u8, extroverts_count: u8) -> Box<[(u8, u8, u8)]> {
        let personalities = Self::count_personalities(max_patterns);
        let mut result = Vec::with_capacity(personalities.len());

        for (pattern, &counts) in (0..).zip(&*personalities) {
            if counts.0 <= introverts_count && counts.1 <= extroverts_count {
                result.push((pattern, counts.0, counts.1));
            }
        }

        drop(personalities);

        result.into_boxed_slice()
    }

    fn calculate_row_score(mut pattern: u8) -> u8 {
        let mut score = 0;
        let mut prev = 0;

        while pattern != 0 {
            let current = pattern % 3;

            pattern /= 3;

            score += match prev * 3 + current {
                0 | 3 | 6 => 0, // 00 | 10 | 20.
                1 => 12,        // 01.
                2 => 4,         // 02.
                4 => 6,         // 11.
                5 => 3,         // 12.
                7 => 11,        // 21.
                _ => 8,         // 22.
            };

            prev = current;
        }

        score
    }

    fn calculate_vertical_diff(mut top_pattern: u8, mut pattern: u8) -> u8 {
        let mut score = 0_u8;

        while pattern != 0 {
            let top = top_pattern % 3;

            top_pattern /= 3;

            let current = pattern % 3;

            pattern /= 3;

            score = score.wrapping_add(match top * 3 + current {
                0 | 1 | 2 | 3 | 6 => 0,       // 00 | 01 | 02 | 10 | 20.
                4 => 6_u8.wrapping_neg(),     // 11.
                5 | 7 => 1_u8.wrapping_neg(), // 12 | 21.
                _ => 4,                       // 22.
            });
        }

        score
    }

    fn calculate_pattern_combination_scores(valid_patterns: &[(u8, u8, u8)]) -> Box<[u8]> {
        let n = valid_patterns.len();
        let mut scores = vec![0; n * n].into_boxed_slice();

        for (target_row, &(pattern, ..)) in scores.chunks_exact_mut(n).zip(valid_patterns) {
            let base_score = Self::calculate_row_score(pattern);

            for (target, &(top_pattern, ..)) in target_row.iter_mut().zip(valid_patterns) {
                *target = base_score.wrapping_add(Self::calculate_vertical_diff(top_pattern, pattern));
            }
        }

        scores
    }

    pub fn get_max_grid_happiness(m: i32, n: i32, introverts_count: i32, extroverts_count: i32) -> i32 {
        let (m, n, introverts_count, extroverts_count) =
            (m as u8, n as u8, introverts_count as u8, extroverts_count as u8);

        let (m, n) = if n < m { (n, m) } else { (m, n) };
        let valid_patterns = Self::calculate_valid_patterns(3_u8.pow(u32::from(m)), introverts_count, extroverts_count);
        let patterns = valid_patterns.len();
        let scores = Self::calculate_pattern_combination_scores(&valid_patterns);
        let k2 = usize::from(extroverts_count) + 1;
        let k1 = (usize::from(introverts_count) + 1) * k2;
        let cache_size = patterns * k1;
        let mut buffer = vec![0_u16; cache_size * 2].into_boxed_slice();
        let (mut cache, mut temp) = buffer.split_at_mut(cache_size);

        // First row.

        for (pattern, (&(_, introverts, extroverts), &score)) in
            valid_patterns.iter().zip(scores.iter().step_by(patterns)).enumerate()
        {
            cache[k1 * pattern + k2 * usize::from(introverts) + usize::from(extroverts)] = u16::from(score);
        }

        // Rest rows.

        for _ in 1..n {
            // Bottom pattern.
            for (target_block, (&(_, introverts, extroverts), scores_row)) in temp
                .chunks_exact_mut(k1)
                .zip(valid_patterns.iter().zip(scores.chunks_exact(patterns)))
            {
                let introverts = usize::from(introverts);
                let extroverts = usize::from(extroverts);

                for (total_introverts, target_row) in target_block.chunks_exact_mut(k2).enumerate().skip(introverts) {
                    let top_total_introverts = total_introverts - introverts;

                    for (total_extroverts, target) in target_row.iter_mut().enumerate().skip(extroverts) {
                        let top_total_extroverts = total_extroverts - extroverts;
                        let mut max_score = 0;

                        // Top pattern.

                        for (top_pattern, (&(_, top_introverts, top_extroverts), &score)) in
                            valid_patterns.iter().zip(scores_row).enumerate()
                        {
                            if top_introverts <= top_total_introverts as u8
                                && top_extroverts <= top_total_extroverts as u8
                            {
                                max_score = max_score.max(
                                    cache[k1 * top_pattern + k2 * top_total_introverts + top_total_extroverts]
                                        + u16::from(score),
                                );
                            }
                        }

                        *target = max_score;
                    }
                }
            }

            mem::swap(&mut cache, &mut temp);
        }

        i32::from(cache.iter().copied().max().unwrap()) * 10
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1659](https://leetcode.cn/problems/maximize-grid-happiness/description/) · [LeetCode #1659](https://leetcode.com/problems/maximize-grid-happiness/description/)。
