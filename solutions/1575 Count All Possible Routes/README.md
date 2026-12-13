# [1575. 统计所有可行路径 (Count All Possible Routes)](https://leetcode.cn/problems/count-all-possible-routes/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`记忆化`、`数组`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/count-all-possible-routes/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-all-possible-routes/description/) | 源码：[JavaScript](./1575%20Count%20All%20Possible%20Routes.js) · [Go](./1575%20Count%20All%20Possible%20Routes.go) · [Rust](./1575%20Count%20All%20Possible%20Routes.rs)

## 题目描述

<p>给你一个 <strong>互不相同</strong>&nbsp;的整数数组，其中&nbsp;<code>locations[i]</code>&nbsp;表示第&nbsp;<code>i</code>&nbsp;个城市的位置。同时给你&nbsp;<code>start</code>，<code>finish</code>&nbsp;和&nbsp;<code>fuel</code>&nbsp;分别表示出发城市、目的地城市和你初始拥有的汽油总量</p>

<p>每一步中，如果你在城市 <code>i</code>&nbsp;，你可以选择任意一个城市 <code>j</code>&nbsp;，满足 &nbsp;<code>j != i</code>&nbsp;且&nbsp;<code>0 &lt;= j &lt; locations.length</code>&nbsp;，并移动到城市&nbsp;<code>j</code>&nbsp;。从城市&nbsp;<code>i</code>&nbsp;移动到&nbsp;<code>j</code>&nbsp;消耗的汽油量为&nbsp;<code>|locations[i] - locations[j]|</code>，<code>|x|</code>&nbsp;表示&nbsp;<code>x</code>&nbsp;的绝对值。</p>

<p>请注意，&nbsp;<code>fuel</code>&nbsp;任何时刻都&nbsp;<strong>不能</strong>&nbsp;为负，且你&nbsp;<strong>可以</strong>&nbsp;经过任意城市超过一次（包括&nbsp;<code>start</code>&nbsp;和&nbsp;<code>finish</code>&nbsp;）。</p>

<p>请你返回从<em>&nbsp;</em><code>start</code>&nbsp;到&nbsp;<code>finish</code>&nbsp;所有可能路径的数目。</p>

<p>由于答案可能很大， 请将它对&nbsp;<code>10^9 + 7</code>&nbsp;取余后返回。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>locations = [2,3,6,8,4], start = 1, finish = 3, fuel = 5
<strong>输出：</strong>4
<strong>解释：</strong>以下为所有可能路径，每一条都用了 5 单位的汽油：
1 -&gt; 3
1 -&gt; 2 -&gt; 3
1 -&gt; 4 -&gt; 3
1 -&gt; 4 -&gt; 2 -&gt; 3
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>locations = [4,3,1], start = 1, finish = 0, fuel = 6
<strong>输出：</strong>5
<strong>解释：</strong>以下为所有可能的路径：
1 -&gt; 0，使用汽油量为 fuel = 1
1 -&gt; 2 -&gt; 0，使用汽油量为 fuel = 5
1 -&gt; 2 -&gt; 1 -&gt; 0，使用汽油量为 fuel = 5
1 -&gt; 0 -&gt; 1 -&gt; 0，使用汽油量为 fuel = 3
1 -&gt; 0 -&gt; 1 -&gt; 0 -&gt; 1 -&gt; 0，使用汽油量为 fuel = 5
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>locations = [5,2,1], start = 0, finish = 2, fuel = 3
<strong>输出：</strong>0
<strong>解释：</strong>没有办法只用 3 单位的汽油从 0 到达 2 。因为最短路径需要 4 单位的汽油。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= locations.length &lt;= 100</code></li>
	<li><code>1 &lt;= locations[i] &lt;= 10<sup>9</sup></code></li>
	<li>所有&nbsp;<code>locations</code>&nbsp;中的整数 <strong>互不相同</strong>&nbsp;。</li>
	<li><code>0 &lt;= start, finish &lt;&nbsp;locations.length</code></li>
	<li><code>1 &lt;= fuel &lt;= 200</code></li>
</ul>

## 解题思路（中文）

### 方法一：记忆化搜索

> **思考**
>
> 从 $\textit{start}$ 出发、油量不超过 $\textit{fuel}$，统计到达 $\textit{finish}$ 的路径数，中途可停留。城市数与油量都不大，但路径可反复经过同一城，不能按简单路径枚举。
>
> 状态只需当前城市 $i$ 与剩余油量 $k$。若 $k$ 已不够直达终点则无解；否则当前若已在终点先计入一条「到此为止」的路径，再枚举下一城 $j$ 并递归 $k-|\textit{locations}[i]-\textit{locations}[j]|$。记忆化后状态数为 $O(n \textit{fuel})$。

我们设计一个函数 $\textit{dfs}(i, k)$，表示从城市 $i$ 出发，剩余汽油量为 $k$ 时，到达目的地 $\textit{finish}$ 的路径数。那么答案就是 $\textit{dfs}(\textit{start}, \textit{fuel})$。

函数 $\textit{dfs}(i, k)$ 的计算过程如下：

- 如果 $k \lt |\textit{locations}[i] - \textit{locations}[\textit{finish}]|$，那么返回 $0$。
- 如果 $i = \textit{finish}$，那么答案路径数初始时为 $1$，否则为 $0$。
- 然后，我们遍历所有城市 $j$，如果 $j \ne i$，那么我们可以从城市 $i$ 移动到城市 $j$，此时剩余汽油量为 $k - |\textit{locations}[i] - \textit{locations}[j]|$，那么我们可以将答案路径数加上 $\textit{dfs}(j, k - |\textit{locations}[i] - \textit{locations}[j]|)$。
- 最后，我们返回答案路径数。

为了避免重复计算，我们可以使用记忆化搜索。

时间复杂度 $O(n^2m)$，空间复杂度 $O(nm)$。其中 $n$ 和 $m$ 分别是数组 $\textit{locations}$ 和 $\textit{fuel}$ 的大小。

## Solution Explanation (English)

### Solution 1: Memoization

> **Thinking**
>
> Count walks from $\textit{start}$ to $\textit{finish}$ that spend at most $\textit{fuel}$. Cities and fuel are modest, but a walk may revisit a city, so we cannot list simple paths.
>
> A state is the current city $i$ and remaining fuel $k$. If $k$ cannot even reach the finish, the count is zero; otherwise add one when $i$ is already the finish, then recurse to every other city with the spent distance. Memoization keeps $O(n \textit{fuel})$ states.

We design a function $\textit{dfs}(i, k)$, which represents the number of paths from city $i$ with $k$ remaining fuel to the destination $\textit{finish}$. So the answer is $\textit{dfs}(\textit{start}, \textit{fuel})$.

The process of calculating the function $\textit{dfs}(i, k)$ is as follows:

- If $k \lt |\textit{locations}[i] - \textit{locations}[\textit{finish}]|$, then return $0$.
- If $i = \textit{finish}$, then the number of paths is $1$ at the beginning, otherwise it is $0$.
- Then, we traverse all cities $j$. If $j \ne i$, then we can move from city $i$ to city $j$, and the remaining fuel is $k - |\textit{locations}[i] - \textit{locations}[j]|$. Then we can add the number of paths to the answer $\textit{dfs}(j, k - |\textit{locations}[i] - \textit{locations}[j]|)$.
- Finally, we return the number of paths to the answer.

To avoid repeated calculations, we can use memoization.

The time complexity is $O(n^2m)$, and the space complexity is $O(nm)$, where $n$ and $m$ are the size of the array $\textit{locations}$ and $\textit{fuel}$ respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 locations、start、finish、fuel"]) --> A["初始化记忆化表 f[n][fuel+1]，调用 dfs(start, fuel)"]
    A --> B{"剩余油量 k 小于直达终点的距离?"}
    B -->|"是"| C(["不可达终点，返回 0"])
    B -->|"否"| D{"已缓存 f[i][k]?"}
    D -->|"是"| E(["直接返回 f[i][k]"])
    D -->|"否"| F["若 i == finish 初值计 1，否则计 0"]
    F --> G["枚举下一城 j ≠ i，累加耗油可行时的 dfs(j, k - 绝对距离)"]
    G --> Z(["模 10^9+7 存入 f[i][k] 并返回"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1575 Count All Possible Routes.js](./1575%20Count%20All%20Possible%20Routes.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-all-possible-routes/description/
 */

/**
 * @param {number[]} locations
 * @param {number} start
 * @param {number} finish
 * @param {number} fuel
 * @return {number}
 */
function countRoutes(locations, start, finish, fuel) {
    const n = locations.length;
    const f = Array.from({
        length: n
    }, ()=>Array(fuel + 1).fill(-1));
    const mod = 1e9 + 7;
    const dfs = (i, k)=>{
        if (k < Math.abs(locations[i] - locations[finish])) {
            return 0;
        }
        if (f[i][k] !== -1) {
            return f[i][k];
        }
        let ans = i === finish ? 1 : 0;
        for(let j = 0; j < n; ++j){
            if (j !== i) {
                const x = Math.abs(locations[i] - locations[j]);
                ans = (ans + dfs(j, k - x)) % mod;
            }
        }
        return f[i][k] = ans;
    };
    return dfs(start, fuel);
}
```

### Go

> 源码：[1575 Count All Possible Routes.go](./1575%20Count%20All%20Possible%20Routes.go)

```go
// @desc see:https://leetcode.com/problems/count-all-possible-routes/description/

func countRoutes(locations []int, start int, finish int, fuel int) int {
	n := len(locations)
	f := make([][]int, n)
	for i := range f {
		f[i] = make([]int, fuel+1)
		for j := range f[i] {
			f[i][j] = -1
		}
	}
	const mod = 1e9 + 7
	var dfs func(int, int) int
	dfs = func(i, k int) (ans int) {
		if k < abs(locations[i]-locations[finish]) {
			return 0
		}
		if f[i][k] != -1 {
			return f[i][k]
		}
		if i == finish {
			ans = 1
		}
		for j, x := range locations {
			if j != i {
				ans = (ans + dfs(j, k-abs(locations[i]-x))) % mod
			}
		}
		f[i][k] = ans
		return
	}
	return dfs(start, fuel)
}

func abs(x int) int {
	if x < 0 {
		return -x
	}
	return x
}
```

### Rust

> 源码：[1575 Count All Possible Routes.rs](./1575%20Count%20All%20Possible%20Routes.rs)

```rust
// @desc see:https://leetcode.com/problems/count-all-possible-routes/description/

impl Solution {
    fn normalize(mut x: u32) -> u32 {
        const MODULUS: u32 = 1_000_000_007;

        x = x.checked_sub(MODULUS).unwrap_or(x);

        x.checked_sub(MODULUS).unwrap_or(x)
    }

    pub fn count_routes(locations: Vec<i32>, start: i32, finish: i32, fuel: i32) -> i32 {
        // Sort locations.

        let mut locations = locations.into_boxed_slice();

        let start_location = locations[start.cast_unsigned() as usize];
        let finish_location = locations[finish.cast_unsigned() as usize];

        locations.sort_unstable();

        let start = locations.binary_search(&start_location).unwrap();
        let finish = locations.binary_search(&finish_location).unwrap();

        // Dynamic programming.

        let n = locations.len();
        let fuel = fuel.cast_unsigned() as usize;
        let mut cache = vec![(0_u32, 0_u32); n * (fuel + 1)].into_boxed_slice();
        let index = |fuel, i| n.wrapping_mul(fuel).wrapping_add(i);

        for fuel in 1..=fuel {
            for (i, &location) in locations.iter().enumerate() {
                let location = location.cast_unsigned() as usize;

                // Move left.

                let left = i.wrapping_sub(1);

                let left_count = locations
                    .get(left)
                    .and_then(|&left_location| {
                        let next = cache.get(index(
                            fuel.wrapping_sub(location - left_location.cast_unsigned() as usize),
                            left,
                        ))?;

                        Some(Self::normalize(next.0 * 2 + u32::from(left == finish) + next.1))
                    })
                    .unwrap_or(0);

                // Move right.

                let right = i + 1;

                let right_count = locations
                    .get(right)
                    .and_then(|&right_location| {
                        let next = cache.get(index(
                            fuel.wrapping_sub(right_location.cast_unsigned() as usize - location),
                            right,
                        ))?;

                        Some(Self::normalize(next.0 + u32::from(right == finish) + next.1 * 2))
                    })
                    .unwrap_or(0);

                cache[index(fuel, i)] = (left_count, right_count);
            }
        }

        let count = cache[index(fuel, start)];

        Self::normalize(count.0 + u32::from(start == finish) + count.1) as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1575](https://leetcode.cn/problems/count-all-possible-routes/description/) · [LeetCode #1575](https://leetcode.com/problems/count-all-possible-routes/description/)。
