# [1872. 石子游戏 VIII (Stone Game VIII)](https://leetcode.cn/problems/stone-game-viii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`极小化极大`、`数组`、`数学`、`动态规划`、`博弈`、`前缀和`、`零和博弈`
>
> [力扣中文题面](https://leetcode.cn/problems/stone-game-viii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/stone-game-viii/description/) | 源码：[JavaScript](./1872%20Stone%20Game%20VIII.js) · [Go](./1872%20Stone%20Game%20VIII.go) · [Rust](./1872%20Stone%20Game%20VIII.rs)

## 题目描述

<p>Alice 和 Bob 玩一个游戏，两人轮流操作， <strong>Alice 先手</strong> 。</p>

<p>总共有 <code>n</code> 个石子排成一行。轮到某个玩家的回合时，如果石子的数目 <strong>大于 1</strong> ，他将执行以下操作：</p>

<ol>
	<li>选择一个整数 <code>x &gt; 1</code> ，并且 <strong>移除</strong> 最左边的 <code>x</code> 个石子。</li>
	<li>将<strong> 移除</strong> 的石子价值之 <strong>和</strong> 累加到该玩家的分数中。</li>
	<li>将一个 <strong>新的石子</strong> 放在最左边，且新石子的值为被移除石子值之和。</li>
</ol>

<p>当只剩下 <strong>一个</strong> 石子时，游戏结束。</p>

<p>Alice 和 Bob 的 <strong>分数之差</strong> 为 <code>(Alice 的分数 - Bob 的分数)</code> 。 Alice 的目标是<strong> 最大化</strong> 分数差，Bob 的目标是 <strong>最小化</strong> 分数差。</p>

<p>给你一个长度为 <code>n</code> 的整数数组 <code>stones</code> ，其中 <code>stones[i]</code> 是 <strong>从左边起</strong> 第 <code>i</code> 个石子的价值。请你返回在双方都采用 <strong>最优</strong> 策略的情况下，Alice 和 Bob 的 <strong>分数之差</strong> 。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>stones = [-1,2,-3,4,-5]
<b>输出：</b>5
<strong>解释：</strong>
- Alice 移除最左边的 4 个石子，得分增加 (-1) + 2 + (-3) + 4 = 2 ，并且将一个价值为 2 的石子放在最左边。stones = [2,-5] 。
- Bob 移除最左边的 2 个石子，得分增加 2 + (-5) = -3 ，并且将一个价值为 -3 的石子放在最左边。stones = [-3] 。
两者分数之差为 2 - (-3) = 5 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>stones = [7,-6,5,10,5,-2,-6]
<b>输出：</b>13
<b>解释：</b>
- Alice 移除所有石子，得分增加 7 + (-6) + 5 + 10 + 5 + (-2) + (-6) = 13 ，并且将一个价值为 13 的石子放在最左边。stones = [13] 。
两者分数之差为 13 - 0 = 13 。
</pre>

<p><strong>示例 3：</strong></p>

<pre><b>输入：</b>stones = [-10,-12]
<b>输出：</b>-22
<strong>解释：</strong>
- Alice 只有一种操作，就是移除所有石子。得分增加 (-10) + (-12) = -22 ，并且将一个价值为 -22 的石子放在最左边。stones = [-22] 。
两者分数之差为 (-22) - 0 = -22 。
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == stones.length</code></li>
	<li><code>2 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>-10<sup>4</sup> &lt;= stones[i] &lt;= 10<sup>4</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：前缀和 + 记忆化搜索

> **思考**
>
> 每次合并最左至少两堆，得分加上新的前缀和，双方都要最大化自己与对手的分差。 $n\le 10^5$，不能搜索所有切分。
>
> 合并不改变前缀和数组 $s$。从下标 $i$ 开始，当前玩家可以取 $s[i]$ 并让对手面对 $i+1$，或把决策权继续右移。 $\textit{dfs}(i)=\max(\textit{dfs}(i+1),s[i]-\textit{dfs}(i+1))$，起点为 $i=1$（至少取前两堆）。记忆化后线性个状态。

根据题目描述，每次取走最左边的 $x$ 个石子，把它们的和加到自己的分数中，然后把一个价值为这个和的石子放在最左边，相当于把这 $x$ 个石子合并成了一个价值为这个和的石子，前缀和不变。

我们可以用一个长度为 $n$ 的前缀和数组 $s$ 来表示数组 $\textit{stones}$ 的前缀和，其中 $s[i]$ 表示 $\textit{stones}[0..i]$ 的元素和。

接下来，我们设计一个函数 $\textit{dfs}(i)$，表示当前从 $\textit{stones}[i:]$ 中取石子，返回当前玩家能得到的最大分数差。

函数 $\textit{dfs}(i)$ 的执行过程如下：

- 如果 $i \geq n - 1$，说明当前只能取走全部石子，因此返回 $s[n - 1]$。
- 否则，我们可以选择从 $\textit{stones}[i + 1:]$ 中取走全部石子，得到的分数差为 $\textit{dfs}(i + 1)$；也可以选择取走 $\textit{stones}[:i]$ 的石子，得到的分数差为 $s[i] - \textit{dfs}(i + 1)$。我们取两种情况中的最大值，即为当前玩家能得到的最大分数差。

最终，我们可以得到 Alice 和 Bob 的分数之差为 $\textit{dfs}(1)$，即 $\textit{Alice}$ 必须从 $\textit{stones}[1:]$ 中取石子开始游戏。

为了避免重复计算，我们可以使用记忆化搜索。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{stones}$ 的长度。

## Solution Explanation (English)

### Solution 1: Prefix Sum + Memoization Search

> **Thinking**
>
> Each move merges a prefix of at least two piles and scores the new prefix sum; both players maximize the score difference. $n\le 10^5$ forbids searching every cut.
>
> Merging leaves the prefix-sum array $s$ unchanged. From index $i$ the current player may take $s[i]$ and leave $i+1$ to the opponent, or postpone the cut. $\textit{dfs}(i)=\max(\textit{dfs}(i+1),s[i]-\textit{dfs}(i+1))$, starting at $i=1$. Memoization yields linearly many states.

According to the problem description, each time we take the leftmost $x$ stones, add their sum to our score, and then put a stone with this sum value on the leftmost side, it is equivalent to merging these $x$ stones into a stone with this sum value, and the prefix sum remains unchanged.

We can use a prefix sum array $s$ of length $n$ to represent the prefix sum of the array $\textit{stones}$, where $s[i]$ represents the sum of the elements $\textit{stones}[0..i]$.

Next, we design a function $\textit{dfs}(i)$, which means that we currently take stones from $\textit{stones}[i:]$, and return the maximum score difference that the current player can get.

The execution process of the function $\textit{dfs}(i)$ is as follows:

- If $i \geq n - 1$, it means that we can only take all the stones at present, so we return $s[n - 1]$.
- Otherwise, we can choose to take all the stones from $\textit{stones}[i + 1:]$, and the score difference obtained is $\textit{dfs}(i + 1)$; we can also choose to take the stones $\textit{stones}[:i]$, and the score difference obtained is $s[i] - \textit{dfs}(i + 1)$. We take the maximum of the two situations, which is the maximum score difference that the current player can get.

Finally, we can get the score difference between Alice and Bob as $\textit{dfs}(1)$, that is, Alice must start the game by taking stones from $\textit{stones}[1:]$.

To avoid repeated calculations, we can use memoization search.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{stones}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["原地求石子前缀和 stones 并设记忆化数组 f"]) --> A["调用 dfs(1) 表示至少取前两堆"]
    A --> B{"下标 i ≥ n - 1?"}
    B -->|"是"| C(["返回最后全部总和 stones[n - 1]"])
    B -->|"否"| D{"f[i] 已记忆?"}
    D -->|"是"| E(["返回 f[i]"])
    D -->|"否"| F["转移 f[i] = max(dfs(i+1), stones[i] - dfs(i+1))"]
    F --> E
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1872 Stone Game VIII.js](./1872%20Stone%20Game%20VIII.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/stone-game-viii/description/
 */

/**
 * @param {number[]} stones
 * @return {number}
 */
function stoneGameVIII(stones) {
    const n = stones.length;
    const f = Array(n).fill(-1);
    for(let i = 1; i < n; ++i){
        stones[i] += stones[i - 1];
    }
    const dfs = (i)=>{
        if (i >= n - 1) {
            return stones[i];
        }
        if (f[i] === -1) {
            f[i] = Math.max(dfs(i + 1), stones[i] - dfs(i + 1));
        }
        return f[i];
    };
    return dfs(1);
}
```

### Go

> 源码：[1872 Stone Game VIII.go](./1872%20Stone%20Game%20VIII.go)

```go
// @desc see:https://leetcode.com/problems/stone-game-viii/description/

func stoneGameVIII(stones []int) int {
	n := len(stones)
	f := make([]int, n)
	for i := range f {
		f[i] = -1
	}
	for i := 1; i < n; i++ {
		stones[i] += stones[i-1]
	}
	var dfs func(int) int
	dfs = func(i int) int {
		if i >= n-1 {
			return stones[i]
		}
		if f[i] == -1 {
			f[i] = max(dfs(i+1), stones[i]-dfs(i+1))
		}
		return f[i]
	}
	return dfs(1)
}
```

### Rust

> 源码：[1872 Stone Game VIII.rs](./1872%20Stone%20Game%20VIII.rs)

```rust
// @desc see:https://leetcode.com/problems/stone-game-viii/description/

impl Solution {
    pub fn stone_game_viii(stones: Vec<i32>) -> i32 {
        let mut stones = stones;
        let stones = stones.as_mut_slice();
        let n = stones.len();

        assert!(n > 1);

        let mut sum = 0;

        for target in &mut *stones {
            sum += *target;
            *target = sum;
        }

        let mut diff = sum;

        for &value in stones[1..n - 1].iter().rev() {
            diff = diff.max(value - diff);
        }

        diff
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1872](https://leetcode.cn/problems/stone-game-viii/description/) · [LeetCode #1872](https://leetcode.com/problems/stone-game-viii/description/)。
