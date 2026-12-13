# [2742. 给墙壁刷油漆 (Painting the Walls)](https://leetcode.cn/problems/painting-the-walls/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/painting-the-walls/description/) · [LeetCode 英文题面](https://leetcode.com/problems/painting-the-walls/description/) | 源码：[JavaScript](./2742%20Painting%20the%20Walls.js) · [Go](./2742%20Painting%20the%20Walls.go) · [Rust](./2742%20Painting%20the%20Walls.rs)

## 题目描述

<p>给你两个长度为 <code>n</code>&nbsp;下标从 <strong>0</strong>&nbsp;开始的整数数组&nbsp;<code>cost</code> 和&nbsp;<code>time</code>&nbsp;，分别表示给&nbsp;<code>n</code>&nbsp;堵不同的墙刷油漆需要的开销和时间。你有两名油漆匠：</p>

<ul>
	<li>一位需要 <strong>付费</strong>&nbsp;的油漆匠，刷第&nbsp;<code>i</code>&nbsp;堵墙需要花费&nbsp;<code>time[i]</code>&nbsp;单位的时间，开销为&nbsp;<code>cost[i]</code>&nbsp;单位的钱。</li>
	<li>一位 <strong>免费</strong>&nbsp;的油漆匠，刷 <strong>任意</strong>&nbsp;一堵墙的时间为&nbsp;<code>1</code>&nbsp;单位，开销为&nbsp;<code>0</code>&nbsp;。但是必须在付费油漆匠&nbsp;<strong>工作</strong>&nbsp;时，免费油漆匠才会工作。</li>
</ul>

<p>请你返回刷完 <code>n</code>&nbsp;堵墙最少开销为多少。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>cost = [1,2,3,2], time = [1,2,3,2]
<b>输出：</b>3
<strong>解释：</strong>下标为 0 和 1 的墙由付费油漆匠来刷，需要 3 单位时间。同时，免费油漆匠刷下标为 2 和 3 的墙，需要 2 单位时间，开销为 0 。总开销为 1 + 2 = 3 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>cost = [2,3,4,2], time = [1,1,1,1]
<b>输出：</b>4
<b>解释：</b>下标为 0 和 3 的墙由付费油漆匠来刷，需要 2 单位时间。同时，免费油漆匠刷下标为 1 和 2 的墙，需要 2 单位时间，开销为 0 。总开销为 2 + 2 = 4 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= cost.length &lt;= 500</code></li>
	<li><code>cost.length == time.length</code></li>
	<li><code>1 &lt;= cost[i] &lt;= 10<sup>6</sup></code></li>
	<li><code>1 &lt;= time[i] &lt;= 500</code></li>
</ul>

## 解题思路（中文）

### 方法一：记忆化搜索

> **思考**
>
> 付费油漆匠刷第 $i$ 面墙花费 $\textit{cost}[i]$ 并耗时 $\textit{time}[i]$，其间免费匠可刷同样数量的墙。枚举付费集合后验证时间，子集数为 $2^n$、 $n\le 500$，不可行。
>
> 从左到右决定当前墙给谁刷：付给费匠则剩余免费额度增加 $\textit{time}[i]$，给免费匠则额度减 $1$。状态 $(i,j)$ 表示从第 $i$ 面起、当前免费时能为 $j$ 的最少花费；剩余墙数不超过 $j$ 时花费为 $0$。记忆化后复杂度与 $n^2$ 同阶。

我们可以考虑每一堵墙是给付费油漆匠刷还是给免费油漆匠刷，设计一个函数 $\textit{dfs}(i, j)$，表示从第 $i$ 堵墙开始，且当前剩余的免费油漆匠工作时间为 $j$ 时，刷完剩余所有墙壁的最小开销。那么答案为 $\textit{dfs}(0, 0)$。

函数 $\textit{dfs}(i, j)$ 的计算过程如下：

- 如果 $n - i \le j$，表示剩余的墙壁不超过免费油漆匠的工作时间，那么剩余的墙壁都由免费油漆匠刷，开销为 $0$；
- 如果 $i \ge n$，返回 $+\infty$；
- 否则，如果第 $i$ 堵墙由付费油漆匠刷，开销为 $\textit{cost}[i]$，那么 $\textit{dfs}(i, j) = \textit{dfs}(i + 1, j + \textit{time}[i]) + \textit{cost}[i]$；如果第 $i$ 堵墙由免费油漆匠刷，开销为 $0$，那么 $\textit{dfs}(i, j) = \textit{dfs}(i + 1, j - 1)$。

注意，参数 $j$ 可能小于 $0$，因此，在实际编码过程中，除了 $\textit{Python}$ 语言外，我们对 $j$ 加上一个偏移量 $n$，使得 $j$ 的取值范围为 $[0, 2n]$。

时间复杂度 $O(n^2)$，空间复杂度 $O(n^2)$。其中 $n$ 为数组长度。

## Solution Explanation (English)

### Solution 1: Memoization

> **Thinking**
>
> A paid painter costs $\textit{cost}[i]$ and takes $\textit{time}[i]$ on wall $i$, during which a free painter can finish the same number of walls. Enumerating the paid set is $2^n$ and $n\le 500$.
>
> Decide wall $i$ from left to right: paying increases the free budget by $\textit{time}[i]$, using the free painter decreases it by $1$. State $(i,j)$ is the minimum cost from wall $i$ with free time $j$; if the remaining walls fit in $j$, the cost is $0$. Memoization is quadratic in $n$.

We can consider whether each wall is painted by a paid painter or a free painter. Design a function $\textit{dfs}(i, j)$, which means that from the $i$th wall, and the current remaining free painter working time is $j$, the minimum cost of painting all the remaining walls. Then the answer is $\textit{dfs}(0, 0)$.

The calculation process of function $\textit{dfs}(i, j)$ is as follows:

- If $n - i \le j$, it means that there are no more walls than the free painter's working time, so the remaining walls are painted by the free painter, and the cost is $0$;
- If $i \ge n$, return $+\infty$;
- Otherwise, if the $i$th wall is painted by a paid painter, the cost is $\textit{cost}[i]$, then $\textit{dfs}(i, j) = \textit{dfs}(i + 1, j + \textit{time}[i]) + \textit{cost}[i]$; if the $i$th wall is painted by a free painter, the cost is $0$, then $\textit{dfs}(i, j) = \textit{dfs}(i + 1, j - 1)$.

Note that the parameter $j$ may be less than $0$. Therefore, in the actual coding process, except for the $\textit{Python}$ language, we add an offset $n$ to $j$ so that the range of $j$ is $[0, 2n]$.

The time complexity is $O(n^2)$, and the space complexity is $O(n^2)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入刷墙费用 cost 与耗时 time"]) --> A["定义 dp[i][j]：前 i 墙获免费额度 j 的最小花费"]
    A --> B["初始化 dp[0][0] = 0，其余为正无穷"]
    B --> C["枚举第 i 墙与当前额度 j"]
    C --> D["转移给免费匠或付 cost[i] 使额度增 time[i] + 1"]
    D --> E{"是否枚举完所有墙?"}
    E -->|"否"| C
    E -->|"是"| Z(["返回 dp[n][n]（≥ n 额度最小费用）"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2742 Painting the Walls.js](./2742%20Painting%20the%20Walls.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/painting-the-walls/description/
 */

/**
 * @param {number[]} cost
 * @param {number[]} time
 * @return {number}
 */
var paintWalls = function(cost, time) {
  const n = cost.length;
  const dp = new Array(n + 1).fill().map(() => new Array(n + 1).fill(Infinity));
  dp[0][0] = 0;

  for (let i = 0; i < n; i++) {
    for (let j = 0; j <= n; j++) {
      if (dp[i][j] === Infinity) continue;

      dp[i + 1][j] = Math.min(dp[i + 1][j], dp[i][j]);

      const walls = Math.min(n, j + time[i] + 1);
      dp[i + 1][walls] = Math.min(dp[i + 1][walls], dp[i][j] + cost[i]);
    }
  }

  return dp[n][n];
};
```

### Go

> 源码：[2742 Painting the Walls.go](./2742%20Painting%20the%20Walls.go)

```go
// @desc see:https://leetcode.com/problems/painting-the-walls/description/

func paintWalls(cost []int, time []int) int {
	n := len(cost)
	f := make([][]int, n)
	for i := range f {
		f[i] = make([]int, n<<1|1)
		for j := range f[i] {
			f[i][j] = -1
		}
	}
	var dfs func(i, j int) int
	dfs = func(i, j int) int {
		if n-i <= j-n {
			return 0
		}
		if i >= n {
			return 1 << 30
		}
		if f[i][j] == -1 {
			f[i][j] = min(dfs(i+1, j+time[i])+cost[i], dfs(i+1, j-1))
		}
		return f[i][j]
	}
	return dfs(0, n)
}
```

### Rust

> 源码：[2742 Painting the Walls.rs](./2742%20Painting%20the%20Walls.rs)

```rust
// @desc see:https://leetcode.com/problems/painting-the-walls/description/

impl Solution {
    #[allow(dead_code)]
    pub fn paint_walls(cost: Vec<i32>, time: Vec<i32>) -> i32 {
        let n = cost.len();
        let mut record_vec: Vec<Vec<i32>> = vec![vec![-1; n << 1 | 1]; n];
        Self::dfs(&mut record_vec, 0, n as i32, n as i32, &time, &cost)
    }

    #[allow(dead_code)]
    fn dfs(
        record_vec: &mut Vec<Vec<i32>>,
        i: i32,
        j: i32,
        n: i32,
        time: &Vec<i32>,
        cost: &Vec<i32>,
    ) -> i32 {
        if n - i <= j - n {
            // All the remaining walls can be printed at no cost
            // Just return 0
            return 0;
        }
        if i >= n {
            // No way this case can be achieved
            // Just return +INF
            return 1 << 30;
        }
        if record_vec[i as usize][j as usize] == -1 {
            // This record hasn't been written
            record_vec[i as usize][j as usize] = std::cmp::min(
                Self::dfs(record_vec, i + 1, j + time[i as usize], n, time, cost)
                    + cost[i as usize],
                Self::dfs(record_vec, i + 1, j - 1, n, time, cost),
            );
        }
        record_vec[i as usize][j as usize]
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- 题目来源：[力扣中文 #2742](https://leetcode.cn/problems/painting-the-walls/description/) · [LeetCode #2742](https://leetcode.com/problems/painting-the-walls/description/)。
