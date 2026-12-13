# [1908. Nim 游戏 II (Game of Nim) 🔒](https://leetcode.cn/problems/game-of-nim/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`位运算`、`脑筋急转弯`、`数组`、`数学`、`动态规划`、`博弈`、`Nim 游戏`、`无偏博弈`
>
> [力扣中文题面](https://leetcode.cn/problems/game-of-nim/description/) · [LeetCode 英文题面](https://leetcode.com/problems/game-of-nim/description/) | 源码：[JavaScript](./1908%20Game%20of%20Nim.js) · [Go](./1908%20Game%20of%20Nim.go) · [Rust](./1908%20Game%20of%20Nim.rs)

## 题目描述

<p>Alice 和&nbsp;Bob 交替进行一个游戏，<strong>由 Alice 先手</strong>。</p>

<p>在游戏中，共有&nbsp;<code>n</code>&nbsp;堆石头。在每个玩家的回合中，玩家需要 <strong>选择</strong> 任一非空石头堆，从中移除任意 <strong>非零</strong> 数量的石头。如果不能移除任意的石头，就输掉游戏，同时另一人获胜。</p>

<p>给定一个整数数组&nbsp;<code>piles</code> ，<code>piles[i]</code> 为 第&nbsp;<code>i</code>&nbsp;堆石头的数量，如果 Alice 能获胜返回&nbsp;<code>true</code><em>&nbsp;</em>，反之返回&nbsp;<code>false</code><em>&nbsp;。</em></p>

<p>Alice 和 Bob 都会采取<strong> 最优策略 </strong>。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>piles = [1]
<strong>输出：</strong>true
<strong>解释：</strong>只有一种可能的情况：
- 第一回合，Alice 移除了第 1 堆中 1 块石头。piles = [0]。
- 第二回合，Bob 没有任何石头可以移除。Alice 获胜。
</pre>

<p><strong>示例&nbsp;2：</strong></p>

<pre>
<strong>输入：</strong>piles = [1,1]
<strong>输出：</strong>false
<strong>解释：</strong>可以证明，Bob一定能获胜。一种可能的情况：
- 第一回合，Alice 移除了第 1 堆中 1 块石头。 piles = [0,1]。
- 第二回合，Bob 移除了第 2 堆中 1 块石头。 piles = [0,0]。
- 第三回合，Alice 没有任何石头可以移除。Bob 获胜。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>piles = [1,2,3]
<strong>输出：</strong>false
<strong>解释：</strong>可以证明，Bob一定能获胜。一种可能的情况：
- 第一回合，Alice 移除了第 3 堆中 3 块石头。 piles = [1,2,0]。
- 第二回合，Bob 移除了第 2 堆中 1 块石头。 piles = [1,1,0]。
- 第三回合，Alice 移除了第 1 堆中 1 块石头。piles = [0,1,0]。
- 第四回合，Bob 移除了第 2 堆中 1 块石头。 piles = [0,0,0]。
- 第三回合，Alice 没有任何石头可以移除。Bob 获胜。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == piles.length</code></li>
	<li><code>1 &lt;= n &lt;= 7</code></li>
	<li><code>1 &lt;= piles[i] &lt;= 7</code></li>
</ul>

<p>&nbsp;</p>

<p><strong>进阶：</strong>你能想出一个&nbsp;<strong>线性时间&nbsp;</strong>的解决方案吗？虽然这一答案可能超出了面试所需的范围，但了解它可能会很有趣。</p>

## 解题思路（中文）

### 方法一：记忆化搜索

> **思考**
>
> Nim 的必胜条件虽可用异或和刻画，但本题堆数与堆石子数均不超过 $7$，状态总数为 $7^7$，直接按博弈定义搜索即可验证。
>
> 一局为必胜，当且仅当存在一步使后手面对必败态。将各堆石子数做成元组作为状态，记忆化后枚举「选一堆并取走 $1$ 至全部」。
>
> 若所有后继皆为必胜，则当前必败。入口对初始元组调用即可。

我们发现，一共最多有 $7$ 堆石头，每堆石头最多有 $7$ 个，那么一共有 $7^7$ 种状态，因此我们可以用一个八进制数来表示当前的状态。

接下来，我们用记忆化搜索的方法来解决这个问题。定义一个函数 $\textit{dfs}(\textit{piles})$，表示当前的状态为 $\textit{piles}$ 时，当前玩家是否能获胜。

函数 $\textit{dfs}(\textit{piles})$ 的执行过程如下：

- 如果 $\textit{piles}$ 所表示的状态已经被计算过，直接返回结果；
- 否则，我们枚举每一堆石头，尝试移除 $1,2,3,...,x$ 个石头，如果移除后的状态 $\textit{piles}'$ 不能获胜，那么当前玩家就能获胜，返回结果。
- 如果所有的移除方案都不能获胜，那么当前玩家不能获胜，返回结果。

时间复杂度 $O(7^9)$，空间复杂度 $O(7^7)$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Classic Nim uses xor, but here there are at most $7$ piles of size at most $7$, so only $7^7$ states. Searching the game graph is enough.
>
> A position is winning iff some move leaves a losing position. We memoize a tuple of pile sizes and try subtracting $1\ldots x$ from one pile.
>
> If every successor is winning, the state is losing. The answer is that predicate on the input tuple.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入石子数组 piles"]) --> A["将各堆石子数编码为八进制状态 st，查记忆化表"]
    A --> B{"当前状态 st 已有缓存结果?"}
    B -->|"是"| C(["直接返回缓存胜负布尔值"])
    B -->|"否"| D["枚举非空堆 i 与取走数量 x (1..piles[i])"]
    D --> E{"存在后继状态 dfs(next) 为必败(false)?"}
    E -->|"是"| F(["记录当前 st 为必胜 true 并返回"])
    E -->|"否"| Z(["所有后继均必胜，记录当前必败 false"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1908 Game of Nim.js](./1908%20Game%20of%20Nim.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/game-of-nim/description/
 */

function nimGame(piles) {
    const p = Array(8).fill(1);
    for(let i = 1; i < 8; ++i){
        p[i] = p[i - 1] * 8;
    }
    const f = (piles)=>{
        let st = 0;
        for(let i = 0; i < piles.length; ++i){
            st += piles[i] * p[i];
        }
        return st;
    };
    const memo = new Map();
    const dfs = (piles)=>{
        const st = f(piles);
        if (memo.has(st)) {
            return memo.get(st);
        }
        for(let i = 0; i < piles.length; ++i){
            for(let j = 1; j <= piles[i]; ++j){
                piles[i] -= j;
                if (!dfs(piles)) {
                    piles[i] += j;
                    memo.set(st, true);
                    return true;
                }
                piles[i] += j;
            }
        }
        memo.set(st, false);
        return false;
    };
    return dfs(piles);
}
```

### Go

> 源码：[1908 Game of Nim.go](./1908%20Game%20of%20Nim.go)

```go
// @desc see:https://leetcode.com/problems/game-of-nim/description/

func nimGame(piles []int) bool {
	memo := map[int]bool{}
	p := make([]int, 8)
	p[0] = 1
	for i := 1; i < 8; i++ {
		p[i] = p[i-1] * 8
	}
	f := func(piles []int) int {
		st := 0
		for i, x := range piles {
			st += x * p[i]
		}
		return st
	}
	var dfs func(piles []int) bool
	dfs = func(piles []int) bool {
		st := f(piles)
		if v, ok := memo[st]; ok {
			return v
		}
		for i, x := range piles {
			for j := 1; j <= x; j++ {
				piles[i] -= j
				if !dfs(piles) {
					piles[i] += j
					memo[st] = true
					return true
				}
				piles[i] += j
			}
		}
		memo[st] = false
		return false
	}
	return dfs(piles)
}
```

### Rust

> 源码：[1908 Game of Nim.rs](./1908%20Game%20of%20Nim.rs)

```rust
// @desc see:https://leetcode.com/problems/game-of-nim/description/

impl Solution {
    pub fn nim_game(piles: Vec<i32>) -> bool {
        piles.into_iter().fold(0, |acc, x| acc ^ x) != 0
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1908](https://leetcode.cn/problems/game-of-nim/description/) · [LeetCode #1908](https://leetcode.com/problems/game-of-nim/description/)。
