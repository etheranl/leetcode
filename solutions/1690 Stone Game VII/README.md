# [1690. 石子游戏 VII (Stone Game VII)](https://leetcode.cn/problems/stone-game-vii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`极小化极大`、`数组`、`数学`、`动态规划`、`博弈`、`零和博弈`
>
> [力扣中文题面](https://leetcode.cn/problems/stone-game-vii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/stone-game-vii/description/) | 源码：[JavaScript](./1690%20Stone%20Game%20VII.js) · [Go](./1690%20Stone%20Game%20VII.go) · [Rust](./1690%20Stone%20Game%20VII.rs)

## 题目描述

<p>石子游戏中，爱丽丝和鲍勃轮流进行自己的回合，<strong>爱丽丝先开始</strong> 。</p>

<p>有 <code>n</code> 块石子排成一排。每个玩家的回合中，可以从行中 <strong>移除</strong> 最左边的石头或最右边的石头，并获得与该行中剩余石头值之 <strong>和</strong> 相等的得分。当没有石头可移除时，得分较高者获胜。</p>

<p>鲍勃发现他总是输掉游戏（可怜的鲍勃，他总是输），所以他决定尽力 <strong>减小得分的差值</strong> 。爱丽丝的目标是最大限度地 <strong>扩大得分的差值</strong> 。</p>

<p>给你一个整数数组 <code>stones</code> ，其中 <code>stones[i]</code> 表示 <strong>从左边开始</strong> 的第 <code>i</code> 个石头的值，如果爱丽丝和鲍勃都 <strong>发挥出最佳水平</strong> ，请返回他们 <strong>得分的差值</strong> 。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>stones = [5,3,1,4,2]
<strong>输出：</strong>6
<strong>解释：</strong>
- 爱丽丝移除 2 ，得分 5 + 3 + 1 + 4 = 13 。游戏情况：爱丽丝 = 13 ，鲍勃 = 0 ，石子 = [5,3,1,4] 。
- 鲍勃移除 5 ，得分 3 + 1 + 4 = 8 。游戏情况：爱丽丝 = 13 ，鲍勃 = 8 ，石子 = [3,1,4] 。
- 爱丽丝移除 3 ，得分 1 + 4 = 5 。游戏情况：爱丽丝 = 18 ，鲍勃 = 8 ，石子 = [1,4] 。
- 鲍勃移除 1 ，得分 4 。游戏情况：爱丽丝 = 18 ，鲍勃 = 12 ，石子 = [4] 。
- 爱丽丝移除 4 ，得分 0 。游戏情况：爱丽丝 = 18 ，鲍勃 = 12 ，石子 = [] 。
得分的差值 18 - 12 = 6 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>stones = [7,90,5,1,100,10,10,2]
<strong>输出：</strong>122</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == stones.length</code></li>
	<li><code>2 <= n <= 1000</code></li>
	<li><code>1 <= stones[i] <= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一：记忆化搜索

> **思考**
>
> 每次取走两端之一，得分为剩余石子和，求先手减后手的最大差值。区间博弈可用记忆化： $\textit{dfs}(i,j)$ 表示当前先手相对优势。
>
> 前缀和 $s$ 给出去掉左端或右端后的得分，转移取 $s[j+1]-s[i+1]-\textit{dfs}(i+1,j)$ 与 $s[j]-s[i]-\textit{dfs}(i,j-1)$ 的较大者。

我们先预处理出前缀和数组 $s$，其中 $s[i]$ 表示前 $i$ 个石头的总和。

接下来，设计一个函数 $\textit{dfs}(i, j)$，表示当剩下的石子为 $\textit{stones}[i], \textit{stones}[i + 1], \dots, \textit{stones}[j]$ 时，先手与后手的得分差值。那么答案即为 $\textit{dfs}(0, n - 1)$。

函数 $\textit{dfs}(i, j)$ 的计算过程如下：

- 如果 $i \gt j$，说明当前没有石子，返回 $0$；
- 否则，先手有两种选择，分别是移除 $\textit{stones}[i]$ 或 $\textit{stones}[j]$，然后计算得分差值，即 $a = s[j + 1] - s[i + 1] - \textit{dfs}(i + 1, j)$ 和 $b = s[j] - s[i] - \textit{dfs}(i, j - 1)$，我们取两者中的较大值作为 $\textit{dfs}(i, j)$ 的返回值。

过程中，我们使用记忆化搜索，即使用数组 $f$ 记录函数 $\textit{dfs}(i, j)$ 的返回值，避免重复计算。

时间复杂度 $O(n^2)$，空间复杂度 $O(n^2)$。其中 $n$ 为石子的数量。

## Solution Explanation (English)

### Solution 1: Memoization Search

> **Thinking**
>
> Each turn removes one end and scores the sum of what remains. The first-player minus second-player gap on an interval is a memoized game: $\textit{dfs}(i,j)$ is the current player's advantage.
>
> Prefix sums $s$ give the score after dropping the left or right end; take the larger of $s[j+1]-s[i+1]-\textit{dfs}(i+1,j)$ and $s[j]-s[i]-\textit{dfs}(i,j-1)$.

First, we preprocess to get the prefix sum array $s$, where $s[i]$ represents the total sum of the first $i$ stones.

Next, we design a function $\textit{dfs}(i, j)$, which represents the score difference between the first and second players when the remaining stones are $\textit{stones}[i], \textit{stones}[i + 1], \dots, \textit{stones}[j]$. The answer is $\textit{dfs}(0, n - 1)$.

The calculation process of the function $\textit{dfs}(i, j)$ is as follows:

- If $i > j$, it means there are no stones currently, so return $0$;
- Otherwise, the first player has two choices, which are to remove $\textit{stones}[i]$ or $\textit{stones}[j]$, and then calculate the score difference, i.e., $a = s[j + 1] - s[i + 1] - \textit{dfs}(i + 1, j)$ and $b = s[j] - s[i] - \textit{dfs}(i, j - 1)$. We take the larger of the two as the return value of $\textit{dfs}(i, j)$.

During the process, we use memoization search, i.e., use an array $f$ to record the return value of the function $\textit{dfs}(i, j)$, to avoid repeated calculations.

The time complexity is $O(n^2)$, and the space complexity is $O(n^2)$, where $n$ is the number of stones.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 stones 数组"]) --> A["预处理前缀和数组 s 与记忆化表 f"]
    A --> B["定义 dfs(i, j) 表示区间 [i, j] 先手净胜分"]
    B --> C{"i ≥ j?"}
    C -->|"是"| D(["返回 0"])
    C -->|"否"| E["取左得分 (s[j+1] - s[i+1]) - dfs(i+1, j)"]
    E --> F["取右得分 (s[j] - s[i]) - dfs(i, j-1)"]
    F --> Z(["取两者较大值缓存并返回"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1690 Stone Game VII.js](./1690%20Stone%20Game%20VII.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/stone-game-vii/description/
 */

/**
 * @param {number[]} stones
 * @return {number}
 */
function stoneGameVII(stones) {
    const n = stones.length;
    const s = Array(n + 1).fill(0);
    for(let i = 0; i < n; ++i){
        s[i + 1] = s[i] + stones[i];
    }
    const f = Array.from({
        length: n
    }, ()=>Array(n).fill(0));
    const dfs = (i, j)=>{
        if (i > j) {
            return 0;
        }
        if (f[i][j]) {
            return f[i][j];
        }
        const a = s[j + 1] - s[i + 1] - dfs(i + 1, j);
        const b = s[j] - s[i] - dfs(i, j - 1);
        return f[i][j] = Math.max(a, b);
    };
    return dfs(0, n - 1);
}
```

### Go

> 源码：[1690 Stone Game VII.go](./1690%20Stone%20Game%20VII.go)

```go
// @desc see:https://leetcode.com/problems/stone-game-vii/description/

func stoneGameVII(stones []int) int {
	n := len(stones)
	s := make([]int, n+1)
	f := make([][]int, n)
	for i, x := range stones {
		s[i+1] = s[i] + x
		f[i] = make([]int, n)
	}
	var dfs func(int, int) int
	dfs = func(i, j int) int {
		if i > j {
			return 0
		}
		if f[i][j] != 0 {
			return f[i][j]
		}
		a := s[j+1] - s[i+1] - dfs(i+1, j)
		b := s[j] - s[i] - dfs(i, j-1)
		f[i][j] = max(a, b)
		return f[i][j]
	}
	return dfs(0, n-1)
}
```

### Rust

> 源码：[1690 Stone Game VII.rs](./1690%20Stone%20Game%20VII.rs)

```rust
// @desc see:https://leetcode.com/problems/stone-game-vii/description/

impl Solution {
    pub fn stone_game_vii(stones: Vec<i32>) -> i32 {
        let mut stones = stones;
        let n = stones.len();
        let mut cache = vec![0; n].into_boxed_slice();
        let mut sum = 0;

        for stone in &mut stones {
            sum += *stone;
            *stone = sum;
        }

        for length in 2..=n {
            for start in 0..=n - length {
                let left_sum = stones[start + length - 2] - stones.get(start.wrapping_sub(1)).copied().unwrap_or(0);
                let right_sum = stones[start + length - 1] - stones[start];

                cache[start] = (left_sum - cache[start]).max(right_sum - cache[start + 1]);
            }
        }

        cache[0]
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1690](https://leetcode.cn/problems/stone-game-vii/description/) · [LeetCode #1690](https://leetcode.com/problems/stone-game-vii/description/)。
