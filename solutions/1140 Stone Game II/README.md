# [1140. 石子游戏 II (Stone Game II)](https://leetcode.cn/problems/stone-game-ii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`极小化极大`、`数组`、`数学`、`动态规划`、`博弈`、`前缀和`、`零和博弈`
>
> [力扣中文题面](https://leetcode.cn/problems/stone-game-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/stone-game-ii/description/) | 源码：[JavaScript](./1140%20Stone%20Game%20II.js) · [Go](./1140%20Stone%20Game%20II.go) · [Rust](./1140%20Stone%20Game%20II.rs)

## 题目描述

<p>Alice&nbsp;和 Bob 继续他们的石子游戏。许多堆石子&nbsp;<strong>排成一行</strong>，每堆都有正整数颗石子&nbsp;<code>piles[i]</code>。游戏以谁手中的石子最多来决出胜负。</p>

<p>Alice&nbsp;和 Bob 轮流进行，Alice 先开始。最初，<code>M = 1</code>。</p>

<p>在每个玩家的回合中，该玩家可以拿走剩下的&nbsp;<strong>前</strong>&nbsp;<code>X</code>&nbsp;堆的所有石子，其中&nbsp;<code>1 &lt;= X &lt;= 2M</code>。然后，令&nbsp;<code>M = max(M, X)</code>。</p>

<p>游戏一直持续到所有石子都被拿走。</p>

<p>假设 Alice 和 Bob 都发挥出最佳水平，返回 Alice 可以得到的最大数量的石头。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>piles = [2,7,9,4,4]
<strong>输出：</strong>10
<strong>解释：</strong>如果一开始 Alice 取了一堆，Bob 取了两堆，然后 Alice 再取两堆。Alice 可以得到 2 + 4 + 4 = 10 堆。
如果 Alice 一开始拿走了两堆，那么 Bob 可以拿走剩下的三堆。在这种情况下，Alice 得到 2 + 7 = 9 堆。返回 10，因为它更大。
</pre>

<p><strong>示例 2:</strong></p>

<pre>
<strong>输入：</strong>piles = [1,2,3,4,5,100]
<strong>输出：</strong>104
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= piles.length &lt;= 100</code></li>
	<li><meta charset="UTF-8" /><code>1 &lt;= piles[i]&nbsp;&lt;= 10<sup>4</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：前缀和 + 记忆化搜索

> **思考**
>
> 双方轮流从剩余前缀取 $1..2M$ 堆，状态为起点下标与当前 $M$。直接搜索重复子问题很多。前缀和给出「从 $i$ 到末尾的石子总和」，当前人得到的是该总和减去对手在新状态的最优。
>
> 若 $2M$ 已覆盖剩余堆，则一次取完；否则枚举取堆数并记忆化。爱丽丝从 $(0,1)$ 出发。

由于玩家每次可以拿走前 $X$ 堆的所有石子，也就是说能拿走一个区间的石子，因此，我们可以先预处理出一个长度为 $n+1$ 的前缀和数组 $s$，其中 $s[i]$ 表示数组 `piles` 的前 $i$ 个元素的和。

然后我们设计一个函数 $\textit{dfs}(i, m)$，表示当前轮到的人可以从数组 `piles` 的下标 $i$ 开始拿，且当前的 $M$ 为 $m$ 时，当前轮到的人能够拿到的最大石子数。初始时爱丽丝从下标 $0$ 开始，且 $M=1$，所以我们需要求的答案为 $\textit{dfs}(0, 1)$。

函数 $\textit{dfs}(i, m)$ 的计算过程如下：

- 如果当前轮到的人可以拿走剩下的所有石子，能够拿到的最大石子数为 $s[n] - s[i]$；
- 否则，当前轮到的人可以拿走剩下的前 $x$ 堆的所有石子，其中 $1 \leq x \leq 2m$，能够拿到的最大石子数为 $s[n] - s[i] - \textit{dfs}(i + x, \max(m, x))$。也即是说，当前轮的人能够拿到的石子数为当前剩下的所有石子数减去下一轮对手能够拿到的石子数。我们需要枚举所有的 $x$，取其中的最大值作为函数 $\textit{dfs}(i, m)$ 的返回值。

为了避免重复计算，我们可以使用记忆化搜索。

最后，我们返回将 $\textit{dfs}(0, 1)$ 作为答案返回即可。

时间复杂度 $O(n^3)$，空间复杂度 $O(n^2)$。其中 $n$ 为数组 $\textit{piles}$ 的长度。

## Solution Explanation (English)

### Solution 1: Prefix Sum + Memoization Search

> **Thinking**
>
> Players take $1..2M$ piles from the remaining prefix; the state is the start index and $M$. Naive search repeats subproblems. A prefix sum is the suffix total from $i$; the current player gets that total minus the opponent's optimum.
>
> If $2M$ covers the rest, take it all; otherwise try each $X$ with memoization. Alice starts at $(0,1)$.

Since the player can take all the stones from the first $X$ piles each time, that is, they can take the stones from an interval, we can first preprocess a prefix sum array $s$ of length $n+1$, where $s[i]$ represents the sum of the first $i$ elements of the array `piles`.

Then we design a function $\textit{dfs}(i, m)$, which represents the maximum number of stones that the current player can take when they can start from index $i$ of the array `piles`, and the current $M$ is $m$. Initially, Alice starts from index $0$, and $M=1$, so the answer we need to find is $\textit{dfs}(0, 1)$.

The calculation process of the function $\textit{dfs}(i, m)$ is as follows:

- If the current player can take all the remaining stones, the maximum number of stones they can take is $s[n] - s[i]$;
- Otherwise, the current player can take all the stones from the first $x$ piles of the remaining ones, where $1 \leq x \leq 2m$, and the maximum number of stones they can take is $s[n] - s[i] - \textit{dfs}(i + x, \max(m, x))$. That is to say, the number of stones that the current player can take is the number of all the remaining stones minus the number of stones that the opponent can take in the next round. We need to enumerate all $x$, and take the maximum value as the return value of the function $\textit{dfs}(i, m)$.

To avoid repeated calculations, we can use memoization search.

Finally, we return $\textit{dfs}(0, 1)$ as the answer.

The time complexity is $O(n^3)$, and the space complexity is $O(n^2)$, where $n$ is the length of the array $\textit{piles}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入石子数组 piles"]) --> A["预处理后缀和 s[i] 表示剩余总石子"]
    A --> B["调用记忆化搜索 dfs(i, M)"]
    B --> C{"2M ≥ 剩余堆数 n - i?"}
    C -->|"是"| D(["直接返回剩余总和 s[i]"])
    C -->|"否"| E["枚举拿取 X ∈ [1, 2M]"]
    E --> F["取 s[i] - dfs(i+X, max(M,X)) 最大值并记忆"]
    F --> Z(["返回 dfs(0, 1)"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1140 Stone Game II.js](./1140%20Stone%20Game%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/stone-game-ii/description/
 */

/**
 * @param {number[]} piles
 * @return {number}
 */
function stoneGameII(piles) {
    const n = piles.length;
    const f = Array.from({
        length: n
    }, (_)=>new Array(n + 1).fill(0));
    const s = new Array(n + 1).fill(0);
    for(let i = 0; i < n; ++i){
        s[i + 1] = s[i] + piles[i];
    }
    const dfs = (i, m)=>{
        if (m * 2 >= n - i) {
            return s[n] - s[i];
        }
        if (f[i][m]) {
            return f[i][m];
        }
        let res = 0;
        for(let x = 1; x <= m * 2; ++x){
            res = Math.max(res, s[n] - s[i] - dfs(i + x, Math.max(m, x)));
        }
        return f[i][m] = res;
    };
    return dfs(0, 1);
}
```

### Go

> 源码：[1140 Stone Game II.go](./1140%20Stone%20Game%20II.go)

```go
// @desc see:https://leetcode.com/problems/stone-game-ii/description/

func stoneGameII(piles []int) int {
	n := len(piles)
	s := make([]int, n+1)
	f := make([][]int, n+1)
	for i, x := range piles {
		s[i+1] = s[i] + x
		f[i] = make([]int, n+1)
	}
	var dfs func(i, m int) int
	dfs = func(i, m int) int {
		if m*2 >= n-i {
			return s[n] - s[i]
		}
		if f[i][m] > 0 {
			return f[i][m]
		}
		f[i][m] = 0
		for x := 1; x <= m<<1; x++ {
			f[i][m] = max(f[i][m], s[n]-s[i]-dfs(i+x, max(m, x)))
		}
		return f[i][m]
	}
	return dfs(0, 1)
}
```

### Rust

> 源码：[1140 Stone Game II.rs](./1140%20Stone%20Game%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/stone-game-ii/description/

impl Solution {
    pub fn stone_game_ii(piles: Vec<i32>) -> i32 {
        let mut sums = piles;
        let mut sum = 0;

        for value in &mut sums {
            sum += *value;
            *value = sum;
        }

        let n = sums.len();
        let columns = usize::midpoint(n, 2);
        let mut cache = vec![0; columns * (n + 1)];

        for length in 1..=n {
            let start = n - length;

            for m in 1..=usize::midpoint(start, 2) {
                let mut max_diff = i32::MIN;

                for selection in 1..=length.min(m * 2) {
                    let score = sums[start + selection - 1] - sums.get(start.wrapping_sub(1)).copied().unwrap_or(0);

                    max_diff = max_diff.max(score - cache[columns * (length - selection) + m.max(selection) - 1]);
                }

                cache[columns * length + m - 1] = max_diff;
            }
        }

        let diff = cache[columns * n];

        i32::midpoint(sum, diff)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1140](https://leetcode.cn/problems/stone-game-ii/description/) · [LeetCode #1140](https://leetcode.com/problems/stone-game-ii/description/)。
