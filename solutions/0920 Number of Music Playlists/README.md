# [920. 播放列表的数量 (Number of Music Playlists)](https://leetcode.cn/problems/number-of-music-playlists/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数学`、`动态规划`、`组合数学`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-music-playlists/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-music-playlists/description/) | 源码：[JavaScript](./920%20Number%20of%20Music%20Playlists.js) · [Go](./920%20Number%20of%20Music%20Playlists.go) · [Rust](./920%20Number%20of%20Music%20Playlists.rs)

## 题目描述

<p>你的音乐播放器里有 <code>n</code> 首不同的歌，在旅途中，你计划听 <code>goal</code> 首歌（不一定不同，即，允许歌曲重复）。你将会按如下规则创建播放列表：</p>

<ul>
	<li>每首歌 <strong>至少播放一次</strong> 。</li>
	<li>一首歌只有在其他 <code>k</code> 首歌播放完之后才能再次播放。</li>
</ul>

<p>给你 <code>n</code>、<code>goal</code> 和 <code>k</code> ，返回可以满足要求的播放列表的数量。由于答案可能非常大，请返回对 <code>10<sup>9</sup> + 7</code> <strong>取余</strong> 的结果。</p>
&nbsp;

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>n = 3, goal = 3, k = 1
<strong>输出：</strong>6
<strong>解释：</strong>有 6 种可能的播放列表。[1, 2, 3]，[1, 3, 2]，[2, 1, 3]，[2, 3, 1]，[3, 1, 2]，[3, 2, 1] 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>n = 2, goal = 3, k = 0
<strong>输出：</strong>6
<strong>解释：</strong>有 6 种可能的播放列表。[1, 1, 2]，[1, 2, 1]，[2, 1, 1]，[2, 2, 1]，[2, 1, 2]，[1, 2, 2] 。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>n = 2, goal = 3, k = 1
<strong>输出：</strong>2
<strong>解释：</strong>有 2 种可能的播放列表。[1, 2, 1]，[2, 1, 2] 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>0 &lt;= k &lt; n &lt;= goal &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 长度为 $\textit{goal}$ 的播放列表须恰好用到 $n$ 首不同歌，且同一首再次出现至少间隔 $k$。 $\textit{goal},n\le 100$，状态规模允许 DP。 $f[i][j]$ 表示听了 $i$ 首、其中 $j$ 首不同：新歌有 $n-j+1$ 种，老歌在 $j>k$ 时有 $j-k$ 种。目标为 $f[\textit{goal}][n]$。

我们定义 $f[i][j]$ 表示听 $i$ 首歌，且这 $i$ 首歌中有 $j$ 首不同歌曲的播放列表的数量。初始时 $f[0][0]=1$。答案为 $f[\textit{goal}][n]$。

对于 $f[i][j]$，我们可以选择没听过的歌，那么上一个状态为 $f[i - 1][j - 1]$，这样的选择有 $n - (j - 1) = n - j + 1$ 种，因此 $f[i][j] += f[i - 1][j - 1] \times (n - j + 1)$。我们也可以选择听过的歌，那么上一个状态为 $f[i - 1][j]$，这样的选择有 $j - k$ 种，因此 $f[i][j] += f[i - 1][j] \times (j - k)$，其中 $j \geq k$。

综上，我们可以得到状态转移方程：

$$
f[i][j] = \begin{cases}
1 & i = 0, j = 0 \\
f[i - 1][j - 1] \times (n - j + 1) + f[i - 1][j] \times (j - k) & i \geq 1, j \geq 1
\end{cases}
$$

最终的答案为 $f[\textit{goal}][n]$。

时间复杂度 $O(\textit{goal} n)$，空间复杂度 $O(\textit{goal} n)$。其中 $\textit{goal}$ 和 $n$ 为题目中给定的参数。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> A playlist of length $\textit{goal}$ must use exactly $n$ distinct songs, and a repeat of the same song needs a gap of at least $k$. $\textit{goal},n\le 100$, so DP fits. $f[i][j]$ is the number of lists of $i$ songs using $j$ distinct ones: $n-j+1$ choices for a new song, and $j-k$ for a repeat when $j>k$. The answer is $f[\textit{goal}][n]$.

We define $f[i][j]$ to be the number of playlists that can be made from $i$ songs with exactly $j$ different songs. We have $f[0][0] = 1$ and the answer is $f[\textit{goal}][n]$.

For $f[i][j]$, we can choose a song that we have not listened before, so the previous state is $f[i - 1][j - 1]$, and there are $n - (j - 1) = n - j + 1$ options. Thus, $f[i][j] += f[i - 1][j - 1] \times (n - j + 1)$. We can also choose a song that we have listened before, so the previous state is $f[i - 1][j]$, and there are $j - k$ options. Thus, $f[i][j] += f[i - 1][j] \times (j - k)$, where $j \geq k$.

Therefore, we have the transition equation:

$$
f[i][j] = \begin{cases}
1 & i = 0, j = 0 \\
f[i - 1][j - 1] \times (n - j + 1) + f[i - 1][j] \times (j - k) & i \geq 1, j \geq 1
\end{cases}
$$

The final answer is $f[\textit{goal}][n]$.

The time complexity is $O(\textit{goal} n)$, and the space complexity is $O(\textit{goal} n)$, where $\textit{goal}$ and $n$ are the parameters given in the problem.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 n, goal, k"]) --> A["初始化 DP 表 f[0][0] = 1"]
    A --> B["外层枚举播放长度 i = 1..goal"]
    B --> C["内层枚举不同歌曲数 j = 1..n"]
    C --> D["选新歌: f[i-1][j-1] × (n-j+1)"]
    D --> E{"j 大于 k?"}
    E -->|"是"| F["选老歌: 累加 f[i-1][j] × (j-k) 取模"]
    E -->|"否"| G["无法重播老歌, 跳过"]
    F --> Z(["返回 f[goal][n]"])
    G --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[920 Number of Music Playlists.js](./920%20Number%20of%20Music%20Playlists.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-music-playlists/description/
 */

/**
 * @param {number} n
 * @param {number} goal
 * @param {number} k
 * @return {number}
 */
function numMusicPlaylists(n, goal, k) {
    const mod = 1e9 + 7;
    const f = new Array(goal + 1).fill(0).map(()=>new Array(n + 1).fill(0));
    f[0][0] = 1;
    for(let i = 1; i <= goal; ++i){
        for(let j = 1; j <= n; ++j){
            f[i][j] = f[i - 1][j - 1] * (n - j + 1);
            if (j > k) {
                f[i][j] += f[i - 1][j] * (j - k);
            }
            f[i][j] %= mod;
        }
    }
    return f[goal][n];
}
```

### Go

> 源码：[920 Number of Music Playlists.go](./920%20Number%20of%20Music%20Playlists.go)

```go
// @desc see:https://leetcode.com/problems/number-of-music-playlists/description/

func numMusicPlaylists(n int, goal int, k int) int {
	const mod = 1e9 + 7
	f := make([][]int, goal+1)
	for i := range f {
		f[i] = make([]int, n+1)
	}
	f[0][0] = 1
	for i := 1; i <= goal; i++ {
		for j := 1; j <= n; j++ {
			f[i][j] = f[i-1][j-1] * (n - j + 1)
			if j > k {
				f[i][j] += f[i-1][j] * (j - k)
			}
			f[i][j] %= mod
		}
	}
	return f[goal][n]
}
```

### Rust

> 源码：[920 Number of Music Playlists.rs](./920%20Number%20of%20Music%20Playlists.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-music-playlists/description/

impl Solution {
    #[allow(dead_code)]
    pub fn num_music_playlists(n: i32, goal: i32, k: i32) -> i32 {
        let mut dp: Vec<Vec<i64>> = vec![vec![0; n as usize + 1]; goal as usize + 1];

        // Initialize the dp vector
        dp[0][0] = 1;

        // Begin the dp process
        for i in 1..=goal as usize {
            for j in 1..=n as usize {
                // Choose the song that has not been chosen before
                // We have n - (j - 1) songs to choose
                dp[i][j] += dp[i - 1][j - 1] * ((n - ((j as i32) - 1)) as i64);

                // Choose the song that has been chosen before
                // We have j - k songs to choose if j > k
                if (j as i32) > k {
                    dp[i][j] += dp[i - 1][j] * (((j as i32) - k) as i64);
                }

                // Update dp[i][j]
                dp[i][j] %= ((1e9 as i32) + 7) as i64;
            }
        }

        dp[goal as usize][n as usize] as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #920](https://leetcode.cn/problems/number-of-music-playlists/description/) · [LeetCode #920](https://leetcode.com/problems/number-of-music-playlists/description/)。
