# [1467. 两个盒子中球的颜色数相同的概率 (Probability of a Two Boxes Having The Same Number of Distinct Balls)](https://leetcode.cn/problems/probability-of-a-two-boxes-having-the-same-number-of-distinct-balls/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`、`动态规划`、`回溯`、`组合数学`、`概率与统计`
>
> [力扣中文题面](https://leetcode.cn/problems/probability-of-a-two-boxes-having-the-same-number-of-distinct-balls/description/) · [LeetCode 英文题面](https://leetcode.com/problems/probability-of-a-two-boxes-having-the-same-number-of-distinct-balls/description/) | 源码：[JavaScript](./1467%20Probability%20of%20a%20Two%20Boxes%20Having%20The%20Same%20Number%20of%20Distinct%20Balls.js) · [Go](./1467%20Probability%20of%20a%20Two%20Boxes%20Having%20The%20Same%20Number%20of%20Distinct%20Balls.go) · [Rust](./1467%20Probability%20of%20a%20Two%20Boxes%20Having%20The%20Same%20Number%20of%20Distinct%20Balls.rs)

## 题目描述

<p>桌面上有 <code>2n</code> 个颜色不完全相同的球，球的颜色共有 <code>k</code> 种。给你一个大小为 <code>k</code> 的整数数组 <code>balls</code> ，其中 <code>balls[i]</code> 是颜色为&nbsp;<code>i</code> 的球的数量。</p>

<p>所有的球都已经 <strong>随机打乱顺序</strong> ，前 <code>n</code> 个球放入第一个盒子，后 <code>n</code> 个球放入另一个盒子（请认真阅读示例 2 的解释部分）。</p>

<p><strong>注意：</strong>这两个盒子是不同的。例如，两个球颜色分别为 <code>a</code> 和 <code>b</code>，盒子分别为 <code>[]</code> 和 <code>()</code>，那么 <code>[a] (b)</code> 和 <code>[b] (a)</code> 这两种分配方式是不同的（请认真阅读示例的解释部分）。</p>

<p>请返回「两个盒子中球的颜色数相同」的情况的概率。答案与真实值误差在 <code>10<sup>-5</sup></code> 以内，则被视为正确答案</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>balls = [1,1]
<strong>输出：</strong>1.00000
<strong>解释：</strong>球平均分配的方式只有两种：
- 颜色为 1 的球放入第一个盒子，颜色为 2 的球放入第二个盒子
- 颜色为 2 的球放入第一个盒子，颜色为 1 的球放入第二个盒子
这两种分配，两个盒子中球的颜色数都相同。所以概率为 2/2 = 1 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>balls = [2,1,1]
<strong>输出：</strong>0.66667
<strong>解释：</strong>球的列表为 [1, 1, 2, 3]
随机打乱，得到 12 种等概率的不同打乱方案，每种方案概率为 1/12 ：
[1,1 / 2,3], [1,1 / 3,2], [1,2 / 1,3], [1,2 / 3,1], [1,3 / 1,2], [1,3 / 2,1], [2,1 / 1,3], [2,1 / 3,1], [2,3 / 1,1], [3,1 / 1,2], [3,1 / 2,1], [3,2 / 1,1]
然后，我们将前两个球放入第一个盒子，后两个球放入第二个盒子。
这 12 种可能的随机打乱方式中的 8 种满足「两个盒子中球的颜色数相同」。
概率 = 8/12 = 0.66667
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>balls = [1,2,1,2]
<strong>输出：</strong>0.60000
<strong>解释：</strong>球的列表为 [1, 2, 2, 3, 4, 4]。要想显示所有 180 种随机打乱方案是很难的，但只检查「两个盒子中球的颜色数相同」的 108 种情况是比较容易的。
概率 = 108 / 180 = 0.6 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= balls.length &lt;= 8</code></li>
	<li><code>1 &lt;= balls[i] &lt;= 6</code></li>
	<li><code>sum(balls)</code> 是偶数</li>
</ul>

## 解题思路（中文）

### 方法一：记忆化搜索 + 组合数学

> **思考**
>
> 共 $2n$ 个球均分，总方案为 $C_{2n}^n$。颜色种数 $\le 8$、每种至多 $6$ 个，可按颜色枚举放进第一盒的个数。
>
> $\textit{dfs}(i,j,\textit{diff})$：处理第 $i$ 色、第一盒还剩 $j$ 个空位、两盒颜色数之差为 $\textit{diff}$。全放一侧会改变 $\textit{diff}$，两边都有则差不变，乘以组合数 $\textit{comb}(\textit{balls}[i],x)$。合法终态除以总方案即概率。

我们知道 $2n$ 个球，平均分到两个盒子中，总共有 $C_{2n}^n$ 种分法。接下来，我们可以求出每种分法中，两个盒子中球的颜色数相同的情况数。最后，将两者相除即可。

我们可以预处理出组合数 $C_{n}^m$，然后使用记忆化搜索求解。

设计一个函数 $\textit{dfs}(i, j, \textit{diff})$，表示当前从第 $i$ 种球开始，第一个盒子剩余可放置 $j$ 个球，两个盒子中球的颜色数的差为 $\textit{diff}$ 的方案数。

函数 $\textit{dfs}(i, j, \textit{diff})$ 的执行逻辑如下：

- 如果 $i \geq k$，表示所有球都已经放完，如果 $j = 0$ 且 $\textit{diff} = 0$，表示两个盒子中球的颜色数相同，返回 $1$，否则返回 $0$；
- 如果 $j < 0$，表示第一个盒子中球的数量超过了 $n$，返回 $0$；
- 如果 $f[i][j][\textit{diff}]$ 不为 $-1$，表示已经计算过，直接返回 $f[i][j][\textit{diff}]$；
- 否则，枚举第 $i$ 种球放入第一个盒子中的数量 $x$，则第 $i$ 种球放入第二个盒子中的数量为 $\textit{balls}[i] - x$，两个盒子中球的颜色数的变化量为 $y$。如果所有球都放入第一个盒子中，那么 $y = 1$；如果所有球都放入第二个盒子中，那么 $y = -1$；否则 $y = 0$。然后，递归计算 $\textit{dfs}(i + 1, j - x, \textit{diff} + y)$，并将结果与 $C_{\textit{balls}[i]}^x$ 相乘，累加到答案中。最后，将答案存入 $f[i][j][\textit{diff}]$ 中，并返回答案。

时间复杂度 $O(n^2k^2)$，空间复杂度 $O(nk^2)$。其中 $n$ 和 $k$ 分别是球的总数和颜色的种数。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> $2n$ balls are split evenly, so the denominator is $C_{2n}^n$. At most $8$ colors and $6$ balls each, so we enumerate how many of color $i$ go into the first box.
>
> $\textit{dfs}(i,j,\textit{diff})$: color $i$, $j$ slots left in box 1, difference of distinct-color counts. Putting all of a color on one side changes $\textit{diff}$; otherwise it stays. Multiply by $\textit{comb}(\textit{balls}[i],x)$. Divide accepting states by the total.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入各色球数量数组 balls"]) --> A["预处理组合数 C[i][j]，总球数 2n 均分得每盒 n 个"]
    A --> B["记忆化 dfs(i, j, diff)：处理第 i 色、盒 1 剩 j 位、颜色数差 diff"]
    B --> C["枚举放入盒 1 的该色球数 x = 0..min(balls[i], j)"]
    C --> D["乘以组合数 C[balls[i]][x]，依 x 是否为 0 或全取更新 diff"]
    D --> E["终态 j = 0 且 diff = 0 计为 1，累加合法方案数"]
    E --> Z(["合法总方案数除以 C[2n][n] 返回概率"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1467 Probability of a Two Boxes Having The Same Number of Distinct Balls.js](./1467%20Probability%20of%20a%20Two%20Boxes%20Having%20The%20Same%20Number%20of%20Distinct%20Balls.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/probability-of-a-two-boxes-having-the-same-number-of-distinct-balls/description/
 */

/**
 * @param {number[]} balls
 * @return {number}
 */
function getProbability(balls) {
    const n = balls.reduce((a, b)=>a + b, 0) >> 1;
    const mx = Math.max(...balls);
    const m = Math.max(mx, n << 1);
    const c = Array(m + 1).fill(0).map(()=>Array(m + 1).fill(0));
    for(let i = 0; i <= m; ++i){
        c[i][0] = 1;
        for(let j = 1; j <= i; ++j){
            c[i][j] = c[i - 1][j - 1] + c[i - 1][j];
        }
    }
    const k = balls.length;
    const f = Array(k).fill(0).map(()=>Array(n + 1).fill(0).map(()=>Array(k << 1 | 1).fill(-1)));
    const dfs = (i, j, diff)=>{
        if (i >= k) {
            return j === 0 && diff === k ? 1 : 0;
        }
        if (j < 0) {
            return 0;
        }
        if (f[i][j][diff] !== -1) {
            return f[i][j][diff];
        }
        let ans = 0;
        for(let x = 0; x <= balls[i]; ++x){
            const y = x === balls[i] ? 1 : x === 0 ? -1 : 0;
            ans += dfs(i + 1, j - x, diff + y) * c[balls[i]][x];
        }
        return f[i][j][diff] = ans;
    };
    return dfs(0, n, k) / c[n << 1][n];
}
```

### Go

> 源码：[1467 Probability of a Two Boxes Having The Same Number of Distinct Balls.go](./1467%20Probability%20of%20a%20Two%20Boxes%20Having%20The%20Same%20Number%20of%20Distinct%20Balls.go)

```go
// @desc see:https://leetcode.com/problems/probability-of-a-two-boxes-having-the-same-number-of-distinct-balls/description/

func getProbability(balls []int) float64 {
	n, mx := 0, 0
	for _, x := range balls {
		n += x
		mx = max(mx, x)
	}
	n >>= 1
	m := max(mx, n<<1)
	c := make([][]int, m+1)
	for i := range c {
		c[i] = make([]int, m+1)
	}
	for i := 0; i <= m; i++ {
		c[i][0] = 1
		for j := 1; j <= i; j++ {
			c[i][j] = c[i-1][j-1] + c[i-1][j]
		}
	}
	k := len(balls)
	f := make([][][]int, k)
	for i := range f {
		f[i] = make([][]int, n+1)
		for j := range f[i] {
			f[i][j] = make([]int, k<<1|1)
			for h := range f[i][j] {
				f[i][j][h] = -1
			}
		}
	}
	var dfs func(int, int, int) int
	dfs = func(i, j, diff int) int {
		if i >= k {
			if j == 0 && diff == k {
				return 1
			}
			return 0
		}
		if j < 0 {
			return 0
		}
		if f[i][j][diff] != -1 {
			return f[i][j][diff]
		}
		ans := 0
		for x := 0; x <= balls[i]; x++ {
			y := 1
			if x != balls[i] {
				if x == 0 {
					y = -1
				} else {
					y = 0
				}
			}
			ans += dfs(i+1, j-x, diff+y) * c[balls[i]][x]
		}
		f[i][j][diff] = ans
		return ans
	}
	return float64(dfs(0, n, k)) / float64(c[n<<1][n])
}
```

### Rust

> 源码：[1467 Probability of a Two Boxes Having The Same Number of Distinct Balls.rs](./1467%20Probability%20of%20a%20Two%20Boxes%20Having%20The%20Same%20Number%20of%20Distinct%20Balls.rs)

```rust
// @desc see:https://leetcode.com/problems/probability-of-a-two-boxes-having-the-same-number-of-distinct-balls/description/

use std::mem;

impl Solution {
    fn combinations(n: usize) -> Box<[u64]> {
        let columns = n / 2 + 1;
        let mut result = vec![0; columns * (n + 1)].into_boxed_slice();
        let mut iter = result.chunks_exact_mut(columns);
        let mut prev_row = iter.next().unwrap();

        prev_row[0] = 1;

        for row in iter {
            let mut top_left = 0;

            for (target, top) in row.iter_mut().zip(prev_row) {
                *target = top_left + *top;
                top_left = *top;
            }

            prev_row = row;
        }

        result
    }

    pub fn get_probability(balls: Vec<i32>) -> f64 {
        const MAX_COLORS: usize = 8;
        const MAX_BALLS_PER_COLOR: usize = 6;
        const MAX_BALLS: usize = MAX_BALLS_PER_COLOR * MAX_COLORS;

        let total_balls = balls.iter().sum::<i32>().cast_unsigned() as usize;
        let combinations = Self::combinations(total_balls);
        let combinations_columns = total_balls / 2 + 1;
        let max_left_balls = total_balls / 2;
        let total_colors = balls.len();
        let mut buffer = [0_u64; (MAX_COLORS * 2 + 1) * (MAX_BALLS / 2 + 1) * 2];
        let columns = total_colors * 2 + 1;
        let cache_size = columns * (max_left_balls + 1);
        let (mut cache, mut temp) = buffer[..cache_size * 2].split_at_mut(cache_size);

        cache[total_colors] = 1;

        let mut current_total_balls = 0;

        for current_balls in balls {
            let current_balls = current_balls.cast_unsigned() as usize;

            current_total_balls += current_balls;

            for (left_count, cache_row) in cache.chunks_exact(columns).take(current_total_balls + 1).enumerate() {
                for (unique_color_diff, &count) in cache_row.iter().enumerate() {
                    if count != 0 {
                        for left_extra in current_total_balls.saturating_sub(max_left_balls + left_count)
                            ..=current_balls.min(max_left_balls.saturating_sub(left_count))
                        {
                            let left_new_color = left_extra != 0;
                            let right_new_color = left_extra != current_balls;

                            let new_unique_color_diff = if left_new_color == right_new_color {
                                unique_color_diff
                            } else if left_new_color {
                                unique_color_diff + 1
                            } else {
                                unique_color_diff - 1
                            };

                            temp[columns * (left_count + left_extra) + new_unique_color_diff] +=
                                count * combinations[combinations_columns * current_balls + left_extra];
                        }
                    }
                }
            }

            mem::swap(&mut cache, &mut temp);
            temp.fill(0);
        }

        let good_count = cache[columns * max_left_balls + total_colors];
        let total_count = combinations[combinations_columns * total_balls + max_left_balls];

        #[expect(clippy::cast_precision_loss, reason = "optimal")]
        let result = good_count as f64 / total_count as f64;

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1467](https://leetcode.cn/problems/probability-of-a-two-boxes-having-the-same-number-of-distinct-balls/description/) · [LeetCode #1467](https://leetcode.com/problems/probability-of-a-two-boxes-having-the-same-number-of-distinct-balls/description/)。
