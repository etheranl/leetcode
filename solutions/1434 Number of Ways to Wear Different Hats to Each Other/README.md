# [1434. 每个人戴不同帽子的方案数 (Number of Ways to Wear Different Hats to Each Other)](https://leetcode.cn/problems/number-of-ways-to-wear-different-hats-to-each-other/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`位运算`、`数组`、`动态规划`、`位掩码`、`二分图`、`图的匹配`、`完美匹配`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-ways-to-wear-different-hats-to-each-other/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-ways-to-wear-different-hats-to-each-other/description/) | 源码：[JavaScript](./1434%20Number%20of%20Ways%20to%20Wear%20Different%20Hats%20to%20Each%20Other.js) · [Go](./1434%20Number%20of%20Ways%20to%20Wear%20Different%20Hats%20to%20Each%20Other.go) · [Rust](./1434%20Number%20of%20Ways%20to%20Wear%20Different%20Hats%20to%20Each%20Other.rs)

## 题目描述

<p>总共有 <code>n</code>&nbsp;个人和 <code>40</code> 种不同的帽子，帽子编号从 <code>1</code> 到 <code>40</code> 。</p>

<p>给你一个整数列表的列表&nbsp;<code>hats</code>&nbsp;，其中&nbsp;<code>hats[i]</code>&nbsp;是第 <code>i</code>&nbsp;个人所有喜欢帽子的列表。</p>

<p>请你给每个人安排一顶他喜欢的帽子，确保每个人戴的帽子跟别人都不一样，并返回方案数。</p>

<p>由于答案可能很大，请返回它对&nbsp;<code>10^9 + 7</code>&nbsp;取余后的结果。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>hats = [[3,4],[4,5],[5]]
<strong>输出：</strong>1
<strong>解释：</strong>给定条件下只有一种方法选择帽子。
第一个人选择帽子 3，第二个人选择帽子 4，最后一个人选择帽子 5。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>hats = [[3,5,1],[3,5]]
<strong>输出：</strong>4
<strong>解释：</strong>总共有 4 种安排帽子的方法：
(3,5)，(5,3)，(1,3) 和 (1,5)
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>hats = [[1,2,3,4],[1,2,3,4],[1,2,3,4],[1,2,3,4]]
<strong>输出：</strong>24
<strong>解释：</strong>每个人都可以从编号为 1 到 4 的帽子中选。
(1,2,3,4) 4 个帽子的排列方案数为 24 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == hats.length</code></li>
	<li><code>1 &lt;= n &lt;= 10</code></li>
	<li><code>1 &lt;= hats[i].length &lt;= 40</code></li>
	<li><code>1 &lt;= hats[i][j] &lt;= 40</code></li>
	<li><code>hats[i]</code>&nbsp;包含一个数字互不相同的整数列表。</li>
</ul>

## 解题思路（中文）

### 方法一：状态压缩动态规划

> **思考**
>
> 人只有 $n\le 10$，帽子至多 $40$ 种。若按人分配帽子，每人最多 $40$ 个选择且要互不相同，状态不易压缩。改为枚举帽子，用二进制记录哪些人已戴帽。
>
> $f[i][j]$ 表示考虑前 $i$ 顶帽子、已分配集合为 $j$ 的方案。第 $i$ 顶可不戴，或戴给喜欢它且尚未戴帽的人 $k$。答案为 $f[m][2^n-1]$。

我们注意到 $n$ 不超过 $10$，因此我们考虑使用状态压缩动态规划的方法求解。

我们定义 $f[i][j]$ 表示在前 $i$ 个帽子中，当前被分配的人的状态为 $j$ 时的方案数。其中 $j$ 是一个二进制数，表示当前被分配的人的集合。初始时 $f[0][0]=1$，答案为 $f[m][2^n - 1]$，其中 $m$ 是帽子的最大编号，而 $n$ 是人的数量。

考虑 $f[i][j]$，如果第 $i$ 个帽子不分配给任何人，那么 $f[i][j]=f[i-1][j]$；如果第 $i$ 个帽子分配给了喜欢它的人 $k$，那么 $f[i][j]=f[i-1][j \oplus 2^k]$。这里 $\oplus$ 表示异或运算。因此我们可以得到状态转移方程：

$$
f[i][j]=f[i-1][j]+ \sum_{k \in \textit{like}[i]} f[i-1][j \oplus 2^k]
$$

其中 $\textit{like}[i]$ 表示喜欢第 $i$ 个帽子的人的集合。

最终的答案即为 $f[m][2^n - 1]$，注意答案可能很大，需要对 $10^9 + 7$ 取模。

时间复杂度 $O(mn 2^n)$，空间复杂度 $O(m 2^n)$。其中 $m$ 是帽子的最大编号，本题中 $m \leq 40$；而 $n$ 是人的数量，本题中 $n \leq 10$。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> There are $n\le 10$ people and at most $40$ hats. Assigning hats per person is awkward to compress. Enumerate hats instead and bit-mask who already wears one.
>
> $f[i][j]$ is the number of ways using the first $i$ hats with assigned set $j$. Hat $i$ may be unused or given to a person $k$ who likes it and is still free. The answer is $f[m][2^n-1]$.

We notice that $n$ is not greater than $10$, so we consider using DP with state compression to solve this problem.

We define $f[i][j]$ as the number of ways to assign the first $i$ hats to the people whose state is $j$. Here $j$ is a binary number, which represents a set of people. We have $f[0][0]=1$ at the beginning, and the answer is $f[m][2^n - 1]$, where $m$ is the maximum number of hats and $n$ is the number of people.

Consider $f[i][j]$. If we don't assign the $i$-th hat to anyone, then $f[i][j]=f[i-1][j]$; if we assign the $i$-th hat to the person $k$ who likes it, then $f[i][j]=f[i-1][j \oplus 2^k]$. Here $\oplus$ denotes the XOR operation. Therefore, we can get the state transition equation:

$$
f[i][j]=f[i-1][j]+ \sum_{k \in \textit{like}[i]} f[i-1][j \oplus 2^k]
$$

where $\textit{like}[i]$ denotes the set of people who like the $i$-th hat.

The final answer is $f[m][2^n - 1]$, and the answer may be very large, so we need to take it modulo $10^9 + 7$.

The time complexity is $O(mn 2^n)$, and the space complexity is $O(m 2^n)$, where $m$ is the maximum number of hats, which is no more than $40$ in this problem; and $n$ is the number of people, which is no more than $10$ in this problem.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入每人喜欢的帽子列表 hats"]) --> A["按帽子编号预处理喜欢该帽子的行人列表 g[hat]"]
    A --> B["初始化状压 DP：f[0][0] = 1（mask 记已戴帽人群）"]
    B --> C["外层枚举帽子 i = 1 到 m"]
    C --> D["继承上一轮状态（第 i 顶帽子不分配）"]
    D --> E["枚举喜欢帽子 i 且在 mask 中未戴帽的人 k 转移 f[i][mask 或 (1左移k)]"]
    E --> F{"是否枚举完所有 m 顶帽子?"}
    F -->|"否"| C
    F -->|"是"| Z(["返回 f[m][(1 左移 n) - 1] mod M"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1434 Number of Ways to Wear Different Hats to Each Other.js](./1434%20Number%20of%20Ways%20to%20Wear%20Different%20Hats%20to%20Each%20Other.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-ways-to-wear-different-hats-to-each-other/description/
 */

/**
 * @param {number[][]} hats
 * @return {number}
 */
function numberWays(hats) {
    const n = hats.length;
    const m = Math.max(...hats.flat());
    const g = Array.from({
        length: m + 1
    }, ()=>[]);
    for(let i = 0; i < n; ++i){
        for (const v of hats[i]){
            g[v].push(i);
        }
    }
    const f = Array.from({
        length: m + 1
    }, ()=>Array.from({
            length: 1 << n
        }, ()=>0));
    f[0][0] = 1;
    const mod = 1e9 + 7;
    for(let i = 1; i <= m; ++i){
        for(let j = 0; j < 1 << n; ++j){
            f[i][j] = f[i - 1][j];
            for (const k of g[i]){
                if ((j >> k & 1) === 1) {
                    f[i][j] = (f[i][j] + f[i - 1][j ^ 1 << k]) % mod;
                }
            }
        }
    }
    return f[m][(1 << n) - 1];
}
```

### Go

> 源码：[1434 Number of Ways to Wear Different Hats to Each Other.go](./1434%20Number%20of%20Ways%20to%20Wear%20Different%20Hats%20to%20Each%20Other.go)

```go
// @desc see:https://leetcode.com/problems/number-of-ways-to-wear-different-hats-to-each-other/description/

func numberWays(hats [][]int) int {
	n := len(hats)
	m := 0
	for _, h := range hats {
		m = max(m, slices.Max(h))
	}
	g := make([][]int, m+1)
	for i, h := range hats {
		for _, v := range h {
			g[v] = append(g[v], i)
		}
	}
	const mod = 1e9 + 7
	f := make([][]int, m+1)
	for i := range f {
		f[i] = make([]int, 1<<n)
	}
	f[0][0] = 1
	for i := 1; i <= m; i++ {
		for j := 0; j < 1<<n; j++ {
			f[i][j] = f[i-1][j]
			for _, k := range g[i] {
				if j>>k&1 == 1 {
					f[i][j] = (f[i][j] + f[i-1][j^(1<<k)]) % mod
				}
			}
		}
	}
	return f[m][(1<<n)-1]
}
```

### Rust

> 源码：[1434 Number of Ways to Wear Different Hats to Each Other.rs](./1434%20Number%20of%20Ways%20to%20Wear%20Different%20Hats%20to%20Each%20Other.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-ways-to-wear-different-hats-to-each-other/description/

impl Solution {
    fn combinations(n: u8, k: u8, base: u16, f: &mut impl FnMut(u16)) {
        if k == 0 {
            f(base);
        } else {
            for i in (k - 1)..n {
                Self::combinations(i, k - 1, base | (1 << i), f);
            }
        }
    }

    pub fn number_ways(hats: Vec<Vec<i32>>) -> i32 {
        let n = hats.len() as u8;
        let mut hat_to_people = [0; 41];
        let mut all_hats = 0_u64;
        let all_people = (1 << n) - 1;

        // Get a hat-to-people map.

        for (i, hats) in hats.into_iter().enumerate() {
            for hat in hats {
                hat_to_people[hat.cast_unsigned() as usize] |= 1 << i;
                all_hats |= 1 << hat;
            }
        }

        // Get a list of states that is sorted by bit count.

        let mut states_by_bit_count = [0_u16; 1024];
        let mut i = 0;

        for k in 0..=n {
            Self::combinations(n, k, 0, &mut |state| {
                states_by_bit_count[i] = state;
                i += 1;
            });
        }

        let states_by_bit_count = &states_by_bit_count[..1 << n];

        // Dynamic programming.

        // Stores number of ways to wear hats for a people configuration represented by bits.
        let mut cache = [0_u64; 1024];

        cache[all_people] = 1;

        while all_hats != 0 {
            let current_hat = all_hats.trailing_zeros();

            // List of people we can assign this hat to.
            let candidates = hat_to_people[current_hat as usize];

            for &state in states_by_bit_count {
                let current_count = cache[usize::from(state)];
                let mut candidate = state & candidates;

                while candidate != 0 {
                    let mask = candidate & !(candidate - 1);
                    let target = &mut cache[usize::from(state ^ mask)];

                    *target += current_count;
                    *target = target.checked_sub(1_000_000_007).unwrap_or(*target);

                    candidate &= candidate - 1;
                }
            }

            all_hats &= all_hats - 1;
        }

        cache[0] as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1434](https://leetcode.cn/problems/number-of-ways-to-wear-different-hats-to-each-other/description/) · [LeetCode #1434](https://leetcode.com/problems/number-of-ways-to-wear-different-hats-to-each-other/description/)。
