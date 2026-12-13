# [3320. 统计能获胜的出招序列数 (Count The Number of Winning Sequences)](https://leetcode.cn/problems/count-the-number-of-winning-sequences/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`字符串`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/count-the-number-of-winning-sequences/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-the-number-of-winning-sequences/description/) | 源码：[JavaScript](./3320%20Count%20The%20Number%20of%20Winning%20Sequences.js) · [Go](./3320%20Count%20The%20Number%20of%20Winning%20Sequences.go) · [Rust](./3320%20Count%20The%20Number%20of%20Winning%20Sequences.rs)

## 题目描述

<p>Alice 和 Bob 正在玩一个幻想战斗游戏，游戏共有 <code>n</code> 回合，每回合双方各自都会召唤一个魔法生物：火龙（<code>F</code>）、水蛇（<code>W</code>）或地精（<code>E</code>）。每回合中，双方 <strong>同时 </strong>召唤魔法生物，并根据以下规则得分：</p>

<ul>
	<li>如果一方召唤火龙而另一方召唤地精，召唤 <strong>火龙 </strong>的玩家将获得一分。</li>
	<li>如果一方召唤水蛇而另一方召唤火龙，召唤 <strong>水蛇 </strong>的玩家将获得一分。</li>
	<li>如果一方召唤地精而另一方召唤水蛇，召唤 <strong>地精 </strong>的玩家将获得一分。</li>
	<li>如果双方召唤相同的生物，那么两个玩家都不会获得分数。</li>
</ul>

<p>给你一个字符串 <code>s</code>，包含 <code>n</code> 个字符 <code>'F'</code>、<code>'W'</code> 和 <code>'E'</code>，代表 Alice 每回合召唤的生物序列：</p>

<ul>
	<li>如果 <code>s[i] == 'F'</code>，Alice 召唤火龙。</li>
	<li>如果 <code>s[i] == 'W'</code>，Alice 召唤水蛇。</li>
	<li>如果 <code>s[i] == 'E'</code>，Alice 召唤地精。</li>
</ul>

<p>Bob 的出招序列未知，但保证 Bob 不会在连续两个回合中召唤相同的生物。如果在 <code>n</code> 轮后 Bob 获得的总分<strong> 严格大于</strong> Alice 的总分，则 Bob 战胜 Alice。</p>

<p>返回 Bob 可以用来战胜 Alice 的不同出招序列的数量。</p>

<p>由于答案可能非常大，请返回答案对 <code>10<sup>9</sup> + 7</code> <strong>取余</strong> 后的结果。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "FFF"</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<p>Bob 可以通过以下 3 种出招序列战胜 Alice：<code>"WFW"</code>、<code>"FWF"</code> 或 <code>"WEW"</code>。注意，其他如 <code>"WWE"</code> 或 <code>"EWW"</code> 的出招序列是无效的，因为 Bob 不能在连续两个回合中使用相同的生物。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "FWEFW"</span></p>

<p><strong>输出：</strong> <span class="example-io">18</span></p>

<p><strong>解释：</strong></p>

<p>Bob 可以通过以下出招序列战胜 Alice：<code>"FWFWF"</code>、<code>"FWFWE"</code>、<code>"FWEFE"</code>、<code>"FWEWE"</code>、<code>"FEFWF"</code>、<code>"FEFWE"</code>、<code>"FEFEW"</code>、<code>"FEWFE"</code>、<code>"WFEFE"</code>、<code>"WFEWE"</code>、<code>"WEFWF"</code>、<code>"WEFWE"</code>、<code>"WEFEF"</code>、<code>"WEFEW"</code>、<code>"WEWFW"</code>、<code>"WEWFE"</code>、<code>"EWFWE"</code> 或 <code>"EWEWE"</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 1000</code></li>
	<li><code>s[i]</code> 是 <code>'F'</code>、<code>'W'</code> 或 <code>'E'</code> 中的一个。</li>
</ul>

## 解题思路（中文）

### 方法一：记忆化搜索

> **思考**
>
> $|s| \le 1000$，Bob 每回合有 $3$ 种召唤且不能与上回合相同，直接枚举序列不可行。状态可由「回合、分差、上次召唤」刻画。
>
> 若剩余回合数已无法超越 Alice，则剪枝为 $0$。分差可正可负，Python 可直接作下标，其他语言需平移 $n$。
>
> $\textit{dfs}(i,j,k)$ 枚举本回合不同于 $k$ 的召唤，按胜负更新分差后递归，结果对 $10^9+7$ 取模。

我们设计一个函数 $\textit{dfs}(i, j, k)$，其中 $i$ 表示从字符串 $s$ 的第 $i$ 个字符开始，目前 $\textit{Alice}$ 与 $\textit{Bob}$ 的分数差为 $j$，并且 $\textit{Bob}$ 上一次召唤的生物是 $k$，一共有多少种 $\textit{Bob}$ 的出招序列可以战胜 $\textit{Alice}$。

那么答案就是 $\textit{dfs}(0, 0, -1)$。其中 $-1$ 表示 $\textit{Bob}$ 还没有召唤过生物。在除了 $\textit{Python}$ 之外的语言中，由于分数差可能为负数，我们可以将分数差加上 $n$，这样就可以保证分数差为非负数。

函数 $\textit{dfs}(i, j, k)$ 的计算过程如下：

- 如果 $n - i \leq j$，那么剩余的回合数不足以使 $\textit{Bob}$ 的分数超过 $\textit{Alice}$ 的分数，此时返回 $0$。
- 如果 $i \geq n$，那么所有回合已经结束，如果 $\textit{Bob}$ 的分数小于 $0$，那么返回 $1$，否则返回 $0$。
- 否则，我们枚举 $\textit{Bob}$ 这一回合召唤的生物，如果这一回合召唤的生物与上一回合召唤的生物相同，那么这一回合 $\textit{Bob}$ 无法获胜，直接跳过。否则，我们递归计算 $\textit{dfs}(i + 1, j + \textit{calc}(d[s[i]], l), l)$，其中 $\textit{calc}(x, y)$ 表示 $x$ 与 $y$ 之间的胜负关系，而 $d$ 是一个映射，将字符映射到 $\textit{012}$。我们将所有的结果相加并对 $10^9 + 7$ 取模。

时间复杂度 $O(n^2k^2)$，空间复杂度 $O(n^2k)$。其中 $n$ 是字符串 $s$ 的长度，而 $k$ 表示字符集的大小。

## Solution Explanation (English)

### Solution 1: Memoization Search

> **Thinking**
>
> With $|s| \le 1000$ and three creatures per turn (distinct from the previous one), enumerating sequences is impossible. The state is the turn, the score gap, and Bob's last creature.
>
> If the remaining turns cannot overtake Alice, the state is $0$. The gap may be negative; Python can index it directly, other languages shift by $n$.
>
> $\textit{dfs}(i,j,k)$ tries each creature other than $k$, updates the gap from the round outcome, and adds the results modulo $10^9+7$.

We design a function $\textit{dfs}(i, j, k)$, where $i$ represents starting from the $i$-th character of the string $s$, $j$ represents the current score difference between $\textit{Alice}$ and $\textit{Bob}$, and $k$ represents the last creature summoned by $\textit{Bob}$. The function calculates how many sequences of moves $\textit{Bob}$ can make to defeat $\textit{Alice}$.

The answer is $\textit{dfs}(0, 0, -1)$, where $-1$ indicates that $\textit{Bob}$ has not summoned any creatures yet. In languages other than Python, since the score difference can be negative, we can add $n$ to the score difference to ensure it is non-negative.

The calculation process of the function $\textit{dfs}(i, j, k)$ is as follows:

- If $n - i \leq j$, then the remaining rounds are not enough for $\textit{Bob}$ to surpass $\textit{Alice}$'s score, so return $0$.
- If $i \geq n$, then all rounds have ended. If $\textit{Bob}$'s score is less than $0$, return $1$; otherwise, return $0$.
- Otherwise, we enumerate the creatures $\textit{Bob}$ can summon this round. If the creature summoned this round is the same as the one summoned in the previous round, $\textit{Bob}$ cannot win this round, so we skip it. Otherwise, we recursively calculate $\textit{dfs}(i + 1, j + \textit{calc}(d[s[i]], l), l)$, where $\textit{calc}(x, y)$ represents the outcome between $x$ and $y$, and $d$ is a mapping that maps characters to $\textit{012}$. We sum all the results and take the modulo $10^9 + 7$.

The time complexity is $O(n^2k^2)$, and the space complexity is $O(n^2k)$, where $n$ is the length of the string $s$, and $k$ represents the size of the character set.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 Alice 出招串 s"]) --> A["定义记忆化搜索 dfs(i, diff, last)"]
    A --> B{"剩余回合 (n - i) ≤ -diff 无法反超?"}
    B -->|"是"| C["剪枝返回 0"]
    B -->|"否"| D{"i 等于 n 到终点?"}
    D -->|"是"| E["返回 diff 大于 0 ? 1 : 0"]
    D -->|"否"| F["枚举不同于 last 的 3 种召唤，更新分差并累加递归结果"]
    F --> G["缓存状态并对 10^9 + 7 取模"]
    G --> Z(["返回三种首轮出招方案总和"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3320 Count The Number of Winning Sequences.js](./3320%20Count%20The%20Number%20of%20Winning%20Sequences.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-the-number-of-winning-sequences/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
var countWinningSequences = function(s) {
  const MOD = 1000000007;
  const n = s.length;
  const offset = n;
  const width = 2 * n + 1;

  const mapCode = (ch) => (ch === 'F' ? 0 : ch === 'W' ? 1 : 2);
  const score = (a, b) => {
    const d = (b - a + 3) % 3;
    return d === 1 ? 1 : d === 2 ? -1 : 0;
  };

  let dp = [new Int32Array(width), new Int32Array(width), new Int32Array(width)];
  let ndp = [new Int32Array(width), new Int32Array(width), new Int32Array(width)];

  const a0 = mapCode(s[0]);
  for (let b = 0; b < 3; b++) {
    dp[b][offset + score(a0, b)] = 1;
  }

  for (let i = 1; i < n; i++) {
    const a = mapCode(s[i]);
    const lo = offset - i;
    const hi = offset + i;
    for (let b = 0; b < 3; b++) {
      ndp[b].fill(0, lo - 1, hi + 2);
      const delta = score(a, b);
      const p1 = (b + 1) % 3;
      const p2 = (b + 2) % 3;
      const dp1 = dp[p1];
      const dp2 = dp[p2];
      const target = ndp[b];
      for (let j = lo; j <= hi; j++) {
        let sum = dp1[j] + dp2[j];
        if (sum >= MOD) sum -= MOD;
        target[j + delta] = sum;
      }
    }
    const tmp = dp;
    dp = ndp;
    ndp = tmp;
  }

  let ans = 0;
  for (let j = offset + 1; j <= offset + n; j++) {
    ans += dp[0][j];
    if (ans >= MOD) ans -= MOD;
    ans += dp[1][j];
    if (ans >= MOD) ans -= MOD;
    ans += dp[2][j];
    if (ans >= MOD) ans -= MOD;
  }
  return ans;
};
```

### Go

> 源码：[3320 Count The Number of Winning Sequences.go](./3320%20Count%20The%20Number%20of%20Winning%20Sequences.go)

```go
// @desc see:https://leetcode.com/problems/count-the-number-of-winning-sequences/description/

func countWinningSequences(s string) int {
	const mod int = 1e9 + 7
	d := [26]int{}
	d['W'-'A'] = 1
	d['E'-'A'] = 2
	n := len(s)
	f := make([][][4]int, n)
	for i := range f {
		f[i] = make([][4]int, n+n+1)
		for j := range f[i] {
			for k := range f[i][j] {
				f[i][j][k] = -1
			}
		}
	}
	calc := func(x, y int) int {
		if x == y {
			return 0
		}
		if x < y {
			if x == 0 && y == 2 {
				return 1
			}
			return -1
		}
		if x == 2 && y == 0 {
			return -1
		}
		return 1
	}
	var dfs func(int, int, int) int
	dfs = func(i, j, k int) int {
		if n-i <= j-n {
			return 0
		}
		if i >= n {
			if j-n < 0 {
				return 1
			}
			return 0
		}
		if v := f[i][j][k]; v != -1 {
			return v
		}
		ans := 0
		for l := 0; l < 3; l++ {
			if l == k {
				continue
			}
			ans = (ans + dfs(i+1, j+calc(d[s[i]-'A'], l), l)) % mod
		}
		f[i][j][k] = ans
		return ans
	}
	return dfs(0, n, 3)
}
```

### Rust

> 源码：[3320 Count The Number of Winning Sequences.rs](./3320%20Count%20The%20Number%20of%20Winning%20Sequences.rs)

```rust
// @desc see:https://leetcode.com/problems/count-the-number-of-winning-sequences/description/

impl Solution {
    pub fn count_winning_sequences(s: String) -> i32 {
        const MOD: i32 = 1_000_000_007;
        let s = s.as_bytes();
        let n = s.len();

        fn code(b: u8) -> usize {
            match b {
                b'W' => 1,
                b'E' => 2,
                _ => 0,
            }
        }

        fn calc(x: usize, y: usize) -> isize {
            if x == y {
                0
            } else if x < y {
                if x == 0 && y == 2 { 1 } else { -1 }
            } else if x == 2 && y == 0 {
                -1
            } else {
                1
            }
        }

        fn dfs(
            i: usize,
            j: usize,
            k: usize,
            s: &[u8],
            memo: &mut [Vec<[i32; 4]>],
        ) -> i32 {
            let n = s.len();
            if (n - i) as isize <= j as isize - n as isize {
                return 0;
            }
            if i >= n {
                return if j < n { 1 } else { 0 };
            }
            if memo[i][j][k] != -1 {
                return memo[i][j][k];
            }
            let mut ans = 0;
            for l in 0..3 {
                if l == k {
                    continue;
                }
                let nj = (j as isize + calc(code(s[i]), l)) as usize;
                ans = (ans + dfs(i + 1, nj, l, s, memo)) % MOD;
            }
            memo[i][j][k] = ans;
            ans
        }

        let mut memo = vec![vec![[-1i32; 4]; 2 * n + 1]; n];
        dfs(0, n, 3, s, &mut memo)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3320](https://leetcode.cn/problems/count-the-number-of-winning-sequences/description/) · [LeetCode #3320](https://leetcode.com/problems/count-the-number-of-winning-sequences/description/)。
