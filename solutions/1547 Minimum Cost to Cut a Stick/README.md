# [1547. 切棍子的最小成本 (Minimum Cost to Cut a Stick)](https://leetcode.cn/problems/minimum-cost-to-cut-a-stick/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-cost-to-cut-a-stick/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-cost-to-cut-a-stick/description/) | 源码：[JavaScript](./1547%20Minimum%20Cost%20to%20Cut%20a%20Stick.js) · [Go](./1547%20Minimum%20Cost%20to%20Cut%20a%20Stick.go) · [Rust](./1547%20Minimum%20Cost%20to%20Cut%20a%20Stick.rs)

## 题目描述

<p>有一根长度为 <code>n</code> 个单位的木棍，棍上从 <code>0</code> 到 <code>n</code> 标记了若干位置。例如，长度为 <strong>6</strong> 的棍子可以标记如下：</p>

<p><img alt="" src="./images/statement.jpg" style="height: 111px; width: 521px;" /></p>

<p>给你一个整数数组 <code>cuts</code> ，其中 <code>cuts[i]</code> 表示你需要将棍子切开的位置。</p>

<p>你可以按顺序完成切割，也可以根据需要更改切割的顺序。</p>

<p>每次切割的成本都是当前要切割的棍子的长度，切棍子的总成本是历次切割成本的总和。对棍子进行切割将会把一根木棍分成两根较小的木棍（这两根木棍的长度和就是切割前木棍的长度）。请参阅第一个示例以获得更直观的解释。</p>

<p>返回切棍子的 <strong>最小总成本</strong> 。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/e1.jpg" style="height: 284px; width: 350px;" /></p>

<pre>
<strong>输入：</strong>n = 7, cuts = [1,3,4,5]
<strong>输出：</strong>16
<strong>解释：</strong>按 [1, 3, 4, 5] 的顺序切割的情况如下所示：
<img alt="" src="./images/e11.jpg" style="height: 284px; width: 350px;" />
第一次切割长度为 7 的棍子，成本为 7 。第二次切割长度为 6 的棍子（即第一次切割得到的第二根棍子），第三次切割为长度 4 的棍子，最后切割长度为 3 的棍子。总成本为 7 + 6 + 4 + 3 = 20 。
而将切割顺序重新排列为 [3, 5, 1, 4] 后，总成本 = 16（如示例图中 7 + 4 + 3 + 2 = 16）。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>n = 9, cuts = [5,6,1,4,2]
<strong>输出：</strong>22
<strong>解释：</strong>如果按给定的顺序切割，则总成本为 25 。总成本 <= 25 的切割顺序很多，例如，[4, 6, 5, 2, 1] 的总成本 = 22，是所有可能方案中成本最小的。</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 <= n <= 10^6</code></li>
	<li><code>1 <= cuts.length <= min(n - 1, 100)</code></li>
	<li><code>1 <= cuts[i] <= n - 1</code></li>
	<li><code>cuts</code> 数组中的所有整数都 <strong>互不相同</strong></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划（区间 DP）

> **思考**
>
> 在长度为 $n$ 的木棍上按给定切点切割，每次代价等于当前这段的长度，求最小总代价。 $n$ 可达 $10^6$，但切点至多 $100$，应在切点上 DP 而不是在木棍坐标上。
>
> 把 $0$ 与 $n$ 并入切点并排序。 $f[i][j]$ 表示切完开区间 $(\textit{cuts}[i],\textit{cuts}[j])$ 内全部点的最小代价，最后一刀落在 $\textit{cuts}[k]$ 时转移为 $f[i][k]+f[k][j]+\textit{cuts}[j]-\textit{cuts}[i]$。按区间长度递增填表，保证子区间先算完。

我们可以往切割点数组 $\textit{cuts}$ 中添加两个元素，分别是 $0$ 和 $n$，表示棍子的两端。然后我们对 $\textit{cuts}$ 数组进行排序，这样我们就可以将整个棍子切割为若干个区间，每个区间都有两个切割点。不妨设此时 $\textit{cuts}$ 数组的长度为 $m$。

接下来，我们定义 $f[i][j]$ 表示切割区间 $[\textit{cuts}[i],..\textit{cuts}[j]]$ 的最小成本。

如果一个区间只有两个切割点，也就是说，我们无需切割这个区间，那么 $f[i][j] = 0$。

否则，我们枚举区间的长度 $l$，其中 $l$ 等于切割点的数量减去 $1$。然后我们枚举区间的左端点 $i$，右端点 $j$ 可以由 $i + l$ 得到。对于每个区间，我们枚举它的切割点 $k$，其中 $i \lt k \lt j$，那么我们可以将区间 $[i, j]$ 切割为 $[i, k]$ 和 $[k, j]$，此时的成本为 $f[i][k] + f[k][j] + \textit{cuts}[j] - \textit{cuts}[i]$，我们取所有可能的 $k$ 中的最小值，即为 $f[i][j]$ 的值。

最后，我们返回 $f[0][m - 1]$。

时间复杂度 $O(m^3)$，空间复杂度 $O(m^2)$。其中 $m$ 为修改后的 $\textit{cuts}$ 数组的长度。

## Solution Explanation (English)

### Solution 1: Dynamic Programming (Interval DP)

> **Thinking**
>
> Cut a stick of length $n$ at given points; each cut costs the current piece's length. $n$ can be $10^6$ but there are at most $100$ cuts, so DP belongs on the cut list, not on stick coordinates.
>
> Insert $0$ and $n$ and sort. $f[i][j]$ is the min cost to finish every cut strictly inside $(\textit{cuts}[i],\textit{cuts}[j])$. The last cut at $\textit{cuts}[k]$ costs $f[i][k]+f[k][j]+\textit{cuts}[j]-\textit{cuts}[i]$. Filling by increasing interval length makes every subinterval ready.

We can add two elements to the array $\textit{cuts}$, namely $0$ and $n$, representing the two ends of the stick. Then we sort the $\textit{cuts}$ array, so we can divide the entire stick into several intervals, each with two cut points. Let the length of the $\textit{cuts}$ array be $m$.

Next, we define $f[i][j]$ to represent the minimum cost to cut the interval $[\textit{cuts}[i], \textit{cuts}[j]]$.

If an interval has only two cut points, meaning we do not need to cut this interval, then $f[i][j] = 0$.

Otherwise, we enumerate the length $l$ of the interval, where $l$ is equal to the number of cut points minus $1$. Then we enumerate the left endpoint $i$ of the interval, and the right endpoint $j$ can be obtained by $i + l$. For each interval, we enumerate its cut point $k$, where $i \lt k \lt j$. We can then divide the interval $[i, j]$ into $[i, k]$ and $[k, j]$. The cost at this point is $f[i][k] + f[k][j] + \textit{cuts}[j] - \textit{cuts}[i]$. We take the minimum value among all possible $k$, which is the value of $f[i][j]$.

Finally, we return $f[0][m - 1]$.

The time complexity is $O(m^3)$, and the space complexity is $O(m^2)$, where $m$ is the length of the modified $\textit{cuts}$ array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入长度 n 与切点 cuts"]) --> A["将 0 与 n 并入 cuts 并升序排序"]
    A --> B["初始化 DP 表 f[i][j] = 0（相邻切点代价为 0）"]
    B --> C["按区间长度 l 从 2 递增枚举区间 (i, j)"]
    C --> D["枚举中间切点 k，转移 f[i][k] + f[k][j] + cuts[j] - cuts[i]"]
    D -->|"更新最小成本"| C
    C -->|"枚举完成"| Z(["返回 f[0][m - 1]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1547 Minimum Cost to Cut a Stick.js](./1547%20Minimum%20Cost%20to%20Cut%20a%20Stick.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-cost-to-cut-a-stick/description/
 */

/**
 * @param {number} n
 * @param {number[]} cuts
 * @return {number}
 */
function minCost(n, cuts) {
    cuts.push(0, n);
    cuts.sort((a, b)=>a - b);
    const m = cuts.length;
    const f = Array.from({
        length: m
    }, ()=>Array(m).fill(0));
    for(let l = 2; l < m; l++){
        for(let i = 0; i < m - l; i++){
            const j = i + l;
            f[i][j] = Infinity;
            for(let k = i + 1; k < j; k++){
                f[i][j] = Math.min(f[i][j], f[i][k] + f[k][j] + cuts[j] - cuts[i]);
            }
        }
    }
    return f[0][m - 1];
}
```

### Go

> 源码：[1547 Minimum Cost to Cut a Stick.go](./1547%20Minimum%20Cost%20to%20Cut%20a%20Stick.go)

```go
// @desc see:https://leetcode.com/problems/minimum-cost-to-cut-a-stick/description/

func minCost(n int, cuts []int) int {
	cuts = append(cuts, []int{0, n}...)
	sort.Ints(cuts)
	m := len(cuts)
	f := make([][]int, m)
	for i := range f {
		f[i] = make([]int, m)
	}
	for l := 2; l < m; l++ {
		for i := 0; i+l < m; i++ {
			j := i + l
			f[i][j] = 1 << 30
			for k := i + 1; k < j; k++ {
				f[i][j] = min(f[i][j], f[i][k]+f[k][j]+cuts[j]-cuts[i])
			}
		}
	}
	return f[0][m-1]
}
```

### Rust

> 源码：[1547 Minimum Cost to Cut a Stick.rs](./1547%20Minimum%20Cost%20to%20Cut%20a%20Stick.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-cost-to-cut-a-stick/description/

impl Solution {
    pub fn min_cost(n: i32, cuts: Vec<i32>) -> i32 {
        let mut cuts = cuts;
        let cuts = cuts.as_mut_slice();

        cuts.sort_unstable();

        let total_sticks = cuts.len() + 1;
        let mut cache = vec![0; total_sticks * total_sticks].into_boxed_slice();

        for sticks in 2..=total_sticks {
            for start in 0..=total_sticks - sticks {
                let end = start + sticks;
                let mut cost = i32::MAX;

                for cut in start + 1..end {
                    cost = cost.min(
                        cache[total_sticks * (cut - start - 1) + start] + cache[total_sticks * (end - cut - 1) + cut],
                    );
                }

                let left = cuts.get(start.wrapping_sub(1)).copied().unwrap_or(0);
                let right = cuts.get(end - 1).copied().unwrap_or(n);

                cost += right - left;

                cache[total_sticks * (sticks - 1) + start] = cost;
            }
        }

        cache[total_sticks * (total_sticks - 1)]
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1547](https://leetcode.cn/problems/minimum-cost-to-cut-a-stick/description/) · [LeetCode #1547](https://leetcode.com/problems/minimum-cost-to-cut-a-stick/description/)。
