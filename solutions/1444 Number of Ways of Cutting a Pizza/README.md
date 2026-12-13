# [1444. 切披萨的方案数 (Number of Ways of Cutting a Pizza)](https://leetcode.cn/problems/number-of-ways-of-cutting-a-pizza/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`记忆化`、`数组`、`动态规划`、`矩阵`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-ways-of-cutting-a-pizza/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-ways-of-cutting-a-pizza/description/) | 源码：[JavaScript](./1444%20Number%20of%20Ways%20of%20Cutting%20a%20Pizza.js) · [Go](./1444%20Number%20of%20Ways%20of%20Cutting%20a%20Pizza.go) · [Rust](./1444%20Number%20of%20Ways%20of%20Cutting%20a%20Pizza.rs)

## 题目描述

<p>给你一个&nbsp;<code>rows x cols</code>&nbsp;大小的矩形披萨和一个整数 <code>k</code>&nbsp;，矩形包含两种字符：&nbsp;<code>&#39;A&#39;</code> （表示苹果）和&nbsp;<code>&#39;.&#39;</code>&nbsp;（表示空白格子）。你需要切披萨 <code>k-1</code> 次，得到&nbsp;<code>k</code>&nbsp;块披萨并送给别人。</p>

<p>切披萨的每一刀，先要选择是向垂直还是水平方向切，再在矩形的边界上选一个切的位置，将披萨一分为二。如果垂直地切披萨，那么需要把左边的部分送给一个人，如果水平地切，那么需要把上面的部分送给一个人。在切完最后一刀后，需要把剩下来的一块送给最后一个人。</p>

<p>请你返回确保每一块披萨包含&nbsp;<strong>至少</strong>&nbsp;一个苹果的切披萨方案数。由于答案可能是个很大的数字，请你返回它对 10^9 + 7 取余的结果。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><strong><img alt="" src="./images/ways_to_cut_apple_1.png" style="height: 378px; width: 500px;"></strong></p>

<pre><strong>输入：</strong>pizza = [&quot;A..&quot;,&quot;AAA&quot;,&quot;...&quot;], k = 3
<strong>输出：</strong>3 
<strong>解释：</strong>上图展示了三种切披萨的方案。注意每一块披萨都至少包含一个苹果。
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>pizza = [&quot;A..&quot;,&quot;AA.&quot;,&quot;...&quot;], k = 3
<strong>输出：</strong>1
</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>pizza = [&quot;A..&quot;,&quot;A..&quot;,&quot;...&quot;], k = 1
<strong>输出：</strong>1
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= rows, cols &lt;= 50</code></li>
	<li><code>rows ==&nbsp;pizza.length</code></li>
	<li><code>cols ==&nbsp;pizza[i].length</code></li>
	<li><code>1 &lt;= k &lt;= 10</code></li>
	<li><code>pizza</code>&nbsp;只包含字符&nbsp;<code>&#39;A&#39;</code>&nbsp;和&nbsp;<code>&#39;.&#39;</code>&nbsp;。</li>
</ul>

## 解题思路（中文）

### 方法一：二维前缀和 + 记忆化搜索

> **思考**
>
> 每次横切或竖切，且切下的部分必须含苹果。 $\textit{rows},\textit{cols}\le 50$， $k\le 10$，枚举切法树会重复计算同一剩余矩形与剩余刀数。
>
> 二维前缀和在 $O(1)$ 内判断一块是否含苹果。 $\textit{dfs}(i,j,k)$ 表示左上角为 $(i,j)$ 的剩余披萨再切 $k$ 刀的方案：枚举合法水平/垂直切线，递归右下块。 $k=0$ 时剩余块有苹果则计 $1$。

我们可以使用二维前缀和来快速计算出每个子矩形中苹果的数量，定义 $s[i][j]$ 表示矩形前 $i$ 行，前 $j$ 列的子矩形中苹果的数量，那么 $s[i][j]$ 可以由 $s[i-1][j]$, $s[i][j-1]$, $s[i-1][j-1]$ 三个子矩形的苹果数量求得，具体的计算方法如下：

$$
s[i][j] = s[i-1][j] + s[i][j-1] - s[i-1][j-1] + \textit{int}(\textit{pizza}[i-1][j-1] = \text{'A'})
$$

其中 $\textit{pizza}[i-1][j-1]$ 表示矩形中第 $i$ 行，第 $j$ 列的字符，如果是苹果，则为 $1$，否则为 $0$。

接下来，我们设计一个函数 $\textit{dfs}(i, j, k)$，表示将矩形 $(i, j, m-1, n-1)$ 切 $k$ 刀，得到 $k+1$ 块披萨的方案数，其中 $(i, j)$ 和 $(m-1, n-1)$ 分别是矩形的左上角和右下角的坐标。函数 $\textit{dfs}(i, j, k)$ 的计算方法如下：

- 如果 $k = 0$，表示没有可以切了，那么我们需要判断矩形中是否有苹果，如果有苹果，则返回 $1$，否则返回 $0$；
- 如果 $k \gt 0$，我们需要枚举最后一刀的切法，如果最后一刀是水平切，那么我们需要枚举切的位置 $x$，其中 $i \lt x \lt m$，如果 $s[x][n] - s[i][n] - s[x][j] + s[i][j] \gt 0$，说明切出来的上面一块披萨中有苹果，我们累加 $\textit{dfs}(x, j, k-1)$ 的值到答案中；如果最后一刀是垂直切，那么我们需要枚举切的位置 $y$，其中 $j \lt y \lt n$，如果 $s[m][y] - s[i][y] - s[m][j] + s[i][j] \gt 0$，说明切出来的左边一块披萨中有苹果，我们累加 $\textit{dfs}(i, y, k-1)$ 的值到答案中。

最终的答案即为 $\textit{dfs}(0, 0, k-1)$ 的值。

为了避免重复计算，我们可以使用记忆化搜索的方法，用一个三维数组 $f$ 来记录 $\textit{dfs}(i, j, k)$ 的值。当我们需要计算 $\textit{dfs}(i, j, k)$ 的值时，如果 $f[i][j][k]$ 不为 $-1$，说明我们之前已经计算过了，直接返回 $f[i][j][k]$ 即可，否则我们按照上面的方法计算 $\textit{dfs}(i, j, k)$ 的值，并将结果保存到 $f[i][j][k]$ 中。

时间复杂度 $O(mnk(m + n))$，空间复杂度 $O(mnk)$。其中 $m$, $n$ 分别是矩形的行数和列数。

相似题目：

- [2312. 卖木头块](https://github.com/doocs/leetcode/blob/main/solution/2300-2399/2312.Selling%20Pieces%20of%20Wood/README.md)

## Solution Explanation (English)

### Solution 1: 2D Prefix Sum + Memoized Search

> **Thinking**
>
> Each cut is horizontal or vertical and the piece we give away must contain an apple. $\textit{rows},\textit{cols}\le 50$, $k\le 10$, so the cutting tree recomputes the same leftover rectangle and remaining cuts.
>
> A 2D prefix sum tests apples in $O(1)$. $\textit{dfs}(i,j,k)$ is ways to cut the pizza with top-left $(i,j)$ another $k$ times: try legal cuts and recurse on the remaining piece. When $k=0$, count $1$ if any apple remains.

We can use a 2D prefix sum to quickly calculate the number of apples in each sub-rectangle. Define $s[i][j]$ to represent the number of apples in the sub-rectangle that includes the first $i$ rows and the first $j$ columns. Then $s[i][j]$ can be derived from the number of apples in the three sub-rectangles $s[i-1][j]$, $s[i][j-1]$, and $s[i-1][j-1]$. The specific calculation method is as follows:

$$
s[i][j] = s[i-1][j] + s[i][j-1] - s[i-1][j-1] + (\textit{pizza}[i-1][j-1] = \text{'A'})
$$

Here, $\textit{pizza}[i-1][j-1]$ represents the character at the $i$-th row and $j$-th column in the rectangle. If it is an apple, it is $1$; otherwise, it is $0$.

Next, we design a function $\textit{dfs}(i, j, k)$, which represents the number of ways to cut the rectangle $(i, j, m-1, n-1)$ with $k$ cuts to get $k+1$ pieces of pizza. Here, $(i, j)$ and $(m-1, n-1)$ are the coordinates of the top-left and bottom-right corners of the rectangle, respectively. The calculation method of the function $\textit{dfs}(i, j, k)$ is as follows:

- If $k = 0$, it means no more cuts can be made. We need to check if there are any apples in the rectangle. If there are apples, return $1$; otherwise, return $0$.
- If $k \gt 0$, we need to enumerate the position of the last cut. If the last cut is horizontal, we need to enumerate the cutting position $x$, where $i \lt x \lt m$. If $s[x][n] - s[i][n] - s[x][j] + s[i][j] \gt 0$, it means there are apples in the upper piece of pizza, and we add the value of $\textit{dfs}(x, j, k-1)$ to the answer. If the last cut is vertical, we need to enumerate the cutting position $y$, where $j \lt y \lt n$. If $s[m][y] - s[i][y] - s[m][j] + s[i][j] \gt 0$, it means there are apples in the left piece of pizza, and we add the value of $\textit{dfs}(i, y, k-1)$ to the answer.

The final answer is the value of $\textit{dfs}(0, 0, k-1)$.

To avoid repeated calculations, we can use memoized search. We use a 3D array $f$ to record the value of $\textit{dfs}(i, j, k)$. When we need to calculate the value of $\textit{dfs}(i, j, k)$, if $f[i][j][k]$ is not $-1$, it means we have already calculated it before, and we can directly return $f[i][j][k]$. Otherwise, we calculate the value of $\textit{dfs}(i, j, k)$ according to the above method and save the result in $f[i][j][k]$.

The time complexity is $O(mnk(m + n))$, and the space complexity is $O(mnk)$, where $m$ and $n$ are the number of rows and columns of the rectangle, respectively.

Similar problems:

- [2312. Selling Pieces of Wood](https://github.com/doocs/leetcode/blob/main/solution/2300-2399/2312.Selling%20Pieces%20of%20Wood/README_EN.md)

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入披萨矩阵 pizza 与人数 k"]) --> A["预处理二维后缀和 s[i][j] 快速判断矩形含苹果数"]
    A --> B["记忆化搜索 dfs(i, j, c) 表左上角 (i,j) 再切 c 刀"]
    B --> C{"剩余刀数 c = 0?"}
    C -->|"是"| D["若 s[i][j] 大于 0 返回 1，否则返回 0"]
    C -->|"否"| E["枚举水平切点 x 与垂直切点 y"]
    E --> F{"切下部分苹果数大于 0?"}
    F -->|"是"| G["累加剩余右下块 dfs(..., c - 1) 并缓存取模"]
    G --> Z(["返回 dfs(0, 0, k - 1)"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1444 Number of Ways of Cutting a Pizza.js](./1444%20Number%20of%20Ways%20of%20Cutting%20a%20Pizza.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-ways-of-cutting-a-pizza/description/
 */

/**
 * @param {string[]} pizza
 * @param {number} k
 * @return {number}
 */
function ways(pizza, k) {
    const mod = 1e9 + 7;
    const m = pizza.length;
    const n = pizza[0].length;
    const f = new Array(m).fill(0).map(()=>new Array(n).fill(0).map(()=>new Array(k).fill(-1)));
    const s = new Array(m + 1).fill(0).map(()=>new Array(n + 1).fill(0));
    for(let i = 1; i <= m; ++i){
        for(let j = 1; j <= n; ++j){
            const x = pizza[i - 1][j - 1] === 'A' ? 1 : 0;
            s[i][j] = s[i - 1][j] + s[i][j - 1] - s[i - 1][j - 1] + x;
        }
    }
    const dfs = (i, j, k)=>{
        if (f[i][j][k] !== -1) {
            return f[i][j][k];
        }
        if (k === 0) {
            return s[m][n] - s[i][n] - s[m][j] + s[i][j] > 0 ? 1 : 0;
        }
        let ans = 0;
        for(let x = i + 1; x < m; ++x){
            if (s[x][n] - s[i][n] - s[x][j] + s[i][j] > 0) {
                ans = (ans + dfs(x, j, k - 1)) % mod;
            }
        }
        for(let y = j + 1; y < n; ++y){
            if (s[m][y] - s[i][y] - s[m][j] + s[i][j] > 0) {
                ans = (ans + dfs(i, y, k - 1)) % mod;
            }
        }
        return f[i][j][k] = ans;
    };
    return dfs(0, 0, k - 1);
}
```

### Go

> 源码：[1444 Number of Ways of Cutting a Pizza.go](./1444%20Number%20of%20Ways%20of%20Cutting%20a%20Pizza.go)

```go
// @desc see:https://leetcode.com/problems/number-of-ways-of-cutting-a-pizza/description/

func ways(pizza []string, k int) int {
	const mod = 1e9 + 7
	m, n := len(pizza), len(pizza[0])
	f := make([][][]int, m)
	s := make([][]int, m+1)
	for i := range f {
		f[i] = make([][]int, n)
		for j := range f[i] {
			f[i][j] = make([]int, k)
			for h := range f[i][j] {
				f[i][j][h] = -1
			}
		}
	}
	for i := range s {
		s[i] = make([]int, n+1)
	}
	for i := 1; i <= m; i++ {
		for j := 1; j <= n; j++ {
			s[i][j] = s[i-1][j] + s[i][j-1] - s[i-1][j-1]
			if pizza[i-1][j-1] == 'A' {
				s[i][j]++
			}
		}
	}
	var dfs func(i, j, k int) int
	dfs = func(i, j, k int) int {
		if f[i][j][k] != -1 {
			return f[i][j][k]
		}
		if k == 0 {
			if s[m][n]-s[m][j]-s[i][n]+s[i][j] > 0 {
				return 1
			}
			return 0
		}
		ans := 0
		for x := i + 1; x < m; x++ {
			if s[x][n]-s[x][j]-s[i][n]+s[i][j] > 0 {
				ans = (ans + dfs(x, j, k-1)) % mod
			}
		}
		for y := j + 1; y < n; y++ {
			if s[m][y]-s[m][j]-s[i][y]+s[i][j] > 0 {
				ans = (ans + dfs(i, y, k-1)) % mod
			}
		}
		f[i][j][k] = ans
		return ans
	}
	return dfs(0, 0, k-1)
}
```

### Rust

> 源码：[1444 Number of Ways of Cutting a Pizza.rs](./1444%20Number%20of%20Ways%20of%20Cutting%20a%20Pizza.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-ways-of-cutting-a-pizza/description/

use std::mem;

impl Solution {
    fn count_apples(pizza: &[String], rows: usize, columns: usize) -> Box<[u32]> {
        let mut result = vec![0; columns * rows].into_boxed_slice();
        let mut iter = result.chunks_exact_mut(columns).zip(pizza);
        let (mut prev_targets, row) = iter.next_back().unwrap();

        let mut sum = 0;

        for (target, cell) in prev_targets.iter_mut().zip(row.bytes()).rev() {
            sum += u32::from(cell == b'A');
            *target = sum;
        }

        for (targets, row) in iter.rev() {
            sum = 0;

            for (target, (bottom, cell)) in targets.iter_mut().zip(prev_targets.iter_mut().zip(row.bytes())).rev() {
                sum += u32::from(cell == b'A');
                *target = sum + *bottom;
            }

            prev_targets = targets;
        }

        result
    }

    pub fn ways(pizza: Vec<String>, k: i32) -> i32 {
        const MODULUS: u32 = 1_000_000_007;

        let k = k.cast_unsigned();
        let rows = pizza.len();
        let columns = pizza.first().map_or(0, String::len);
        let apples = Self::count_apples(&pizza, rows, columns);
        let mut cache = apples.iter().map(|&count| u32::from(count != 0)).collect::<Box<_>>();
        let mut temp = vec![0; columns * rows].into_boxed_slice();

        for _ in 1..k {
            for (y, (targets, counts)) in temp
                .chunks_exact_mut(columns)
                .zip(apples.chunks_exact(columns))
                .enumerate()
            {
                for (x, (target, &total_apples)) in targets.iter_mut().zip(counts).enumerate() {
                    let mut ways = 0;

                    // Horizontal cuts.

                    for (&bottom_apples, bottom_ways) in
                        apples.iter().zip(&*cache).skip(columns * (y + 1) + x).step_by(columns)
                    {
                        if total_apples != bottom_apples {
                            ways += bottom_ways;

                            if ways >= MODULUS {
                                ways -= MODULUS;
                            }
                        }
                    }

                    // Vertical cuts.

                    for (&right_apples, right_ways) in apples
                        .iter()
                        .zip(&*cache)
                        .skip(columns * y + x + 1)
                        .take(columns - (x + 1))
                    {
                        if total_apples != right_apples {
                            ways += right_ways;

                            if ways >= MODULUS {
                                ways -= MODULUS;
                            }
                        }
                    }

                    // Save result.

                    *target = ways;
                }
            }

            mem::swap(&mut cache, &mut temp);
        }

        cache[0] as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1444](https://leetcode.cn/problems/number-of-ways-of-cutting-a-pizza/description/) · [LeetCode #1444](https://leetcode.com/problems/number-of-ways-of-cutting-a-pizza/description/)。
