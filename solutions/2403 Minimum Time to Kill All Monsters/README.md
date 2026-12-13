# [2403. 杀死所有怪物的最短时间 (Minimum Time to Kill All Monsters) 🔒](https://leetcode.cn/problems/minimum-time-to-kill-all-monsters/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`位运算`、`数组`、`动态规划`、`位掩码`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-time-to-kill-all-monsters/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-time-to-kill-all-monsters/description/) | 源码：[JavaScript](./2403%20Minimum%20Time%20to%20Kill%20All%20Monsters.js) · [Go](./2403%20Minimum%20Time%20to%20Kill%20All%20Monsters.go) · [Rust](./2403%20Minimum%20Time%20to%20Kill%20All%20Monsters.rs)

## 题目描述

<p>你有一个整数数组 <code>power</code>，其中&nbsp; <code>power[i]</code> 是第 <code>i</code> 个怪物的力量。</p>

<p>你从 <code>0</code> 点法力值开始，每天获取&nbsp;<code>gain</code> 点法力值，最初 <code>gain</code> 等于 <code>1</code>。</p>

<p>每天，在获得 <code>gain</code>&nbsp;点法力值后，如果你的法力值大于或等于怪物的力量，你就可以打败怪物。当你打败怪物时:</p>

<ul>
	<li>
	<p data-group="1-1">你的法力值会被重置为 <code>0</code>，并且</p>
	</li>
	<li>
	<p data-group="1-1"><code>gain</code>&nbsp;的值增加 <code>1</code>。</p>
	</li>
</ul>

<p>返回<em>打败所有怪物所需的&nbsp;<strong>最少&nbsp;</strong>天数。</em></p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入:</strong> power = [3,1,4]
<strong>输出:</strong> 4
<strong>解释:</strong> 打败所有怪物的最佳方法是:
- 第 1 天: 获得 1 点法力值，现在总共拥有 1 点法力值。用尽所有法力值击杀第 2 个怪物。
- 第 2 天: 获得 2 点法力值，现在总共拥有 2 点法力值。
- 第 3 天: 获得 2 点法力值，现在总共拥有 4 点法力值。用尽所有法力值击杀第 3 个怪物。
- 第 4 天: 获得 3 点法力值，现在总共拥有 3 点法力值。 用尽所有法力值击杀第 1 个怪物。
可以证明，4 天是最少需要的天数。
</pre>

<p><strong>示例 2:</strong></p>

<pre>
<strong>输入:</strong> power = [1,1,4]
<strong>输出:</strong> 4
<strong>解释:</strong> 打败所有怪物的最佳方法是:
- 第 1 天: 获得 1 点法力值，现在总共拥有 1 点法力值。用尽所有法力值击杀第 1 个怪物。
- 第 2 天: 获得 2 点法力值，现在总共拥有 2 点法力值。用尽所有法力值击杀第 2 个怪物。
- 第 3 天: 获得 3 点法力值，现在总共拥有 3 点法力值。
- 第 4 天: 获得 3 点法力值，现在总共拥有 6 点法力值。用尽所有法力值击杀第 3 个怪物。
可以证明，4 天是最少需要的天数。
</pre>

<p><strong>示例 3:</strong></p>

<pre>
<strong>输入:</strong> power = [1,2,4,9]
<strong>输出:</strong> 6
<strong>解释:</strong> 打败所有怪物的最佳方法是:
- 第 1 天: 获得 1 点法力值，现在总共拥有 1 点法力值。用尽所有法力值击杀第 1 个怪物
- 第 2 天: 获得 2 点法力值，现在总共拥有 2 点法力值。用尽所有法力值击杀第 2 个怪物。
- 第 3 天: 获得 3 点法力值，现在总共拥有 3 点法力值。
- 第 4 天: 获得 3 点法力值，现在总共拥有 6 点法力值。
- 第 5 天: 获得 3 点法力值，现在总共拥有 9 点法力值。用尽所有法力值击杀第 4 个怪物。
- 第 6 天: 获得 4 点法力值，现在总共拥有 4 点法力值。用尽所有法力值击杀第 3 个怪物。
可以证明，6 天是最少需要的天数。
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= power.length &lt;= 17</code></li>
	<li><code>1 &lt;= power[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：状态压缩 + 记忆化搜索

> **思考**
>
> 击败顺序有 $n!$ 种， $n \le 17$ 无法直接枚举。每天伤害等于「已击败数 $+1$」，同一存活集合上的最优天数可由该集合完全描述。
>
> 用二进制 $\textit{mask}$ 表示仍存活的怪物，令 $\textit{dfs}(\textit{mask})$ 为清空该集合的最少天数。当前法力由已击败数量决定，对 $\textit{mask}$ 中每位枚举下一个击败目标并记忆化，状态数 $2^n$，每次转移 $O(n)$。

我们注意带，怪物的数量最多为 $17$，这意味着我们可以使用一个 $17$ 位的二进制数来表示怪物的状态，其中第 $i$ 位为 $1$ 表示第 $i$ 个怪物还活着，为 $0$ 表示第 $i$ 个怪物已经被击败。

我们设计一个函数 $\textit{dfs}(\textit{mask})$，表示当前怪物的状态为 $\textit{mask}$ 时，打败所有怪物所需的最少天数。那么答案就是 $\textit{dfs}(2^n - 1)$，其中 $n$ 为怪物的数量。

函数 $\textit{dfs}(\textit{mask})$ 的计算方式如下：

- 如果 $\textit{mask} = 0$，表示所有怪物都已经被击败，返回 $0$；
- 否则，我们枚举每个怪物 $i$，如果第 $i$ 个怪物还活着，那么我们可以选择击败第 $i$ 个怪物，然后递归计算 $\textit{dfs}(\textit{mask} \oplus 2^i)$，并更新答案为 $\textit{ans} = \min(\textit{ans}, \textit{dfs}(\textit{mask} \oplus 2^i) + \lceil \frac{x}{\textit{gain}} \rceil)$，其中 $x$ 为第 $i$ 个怪物的力量，而 $\textit{gain} = 1 + (n - \textit{mask}.\textit{bitCount}())$，表示当前每天可以获得的法力值。

最后，我们返回 $\textit{dfs}(2^n - 1)$。

时间复杂度 $O(2^n n)$，空间复杂度 $O(2^n)$。其中 $n$ 为怪物的数量。

## Solution Explanation (English)

### Solution 1: State Compression + Memoization Search

> **Thinking**
>
> There are $n!$ kill orders; $n\le 17$ forbids listing them. Daily damage equals one plus the number already slain, so the optimum on a live set is a function of that set alone.
>
> Let $\textit{mask}$ be the live monsters and $\textit{dfs}(\textit{mask})$ the minimum days to clear it. Gain is determined by how many are already dead. Try each set bit as the next kill and memoize: $2^n$ states, $O(n)$ transitions.

We note that the number of monsters is at most $17$, which means we can use a 17-bit binary number to represent the state of the monsters. The $i$-th bit being $1$ indicates that the $i$-th monster is still alive, and $0$ indicates that the $i$-th monster has been defeated.

We design a function $\textit{dfs}(\textit{mask})$ to represent the minimum number of days needed to defeat all monsters when the current state of the monsters is $\textit{mask}$. The answer is $\textit{dfs}(2^n - 1)$, where $n$ is the number of monsters.

The calculation of the function $\textit{dfs}(\textit{mask})$ is as follows:

- If $\textit{mask} = 0$, it means all monsters have been defeated, return $0$;
- Otherwise, we enumerate each monster $i$. If the $i$-th monster is still alive, we can choose to defeat the $i$-th monster, then recursively calculate $\textit{dfs}(\textit{mask} \oplus 2^i)$, and update the answer to $\textit{ans} = \min(\textit{ans}, \textit{dfs}(\textit{mask} \oplus 2^i) + \lceil \frac{x}{\textit{gain}} \rceil)$, where $x$ is the strength of the $i$-th monster, and $\textit{gain} = 1 + (n - \textit{mask}.\textit{bit\_count}())$ represents the current daily mana gain.

Finally, we return $\textit{dfs}(2^n - 1)$.

The time complexity is $O(2^n n)$, and the space complexity is $O(2^n)$, where $n$ is the number of monsters.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入怪物血量数组 power"]) --> A["用二进制 mask 表示存活怪物集合，初始全 1"]
    A --> B{"mask == 0（怪物全部消灭）?"}
    B -->|"是"| C(["返回 0 天"])
    B -->|"否"| D["计算当前伤害 gain = 1 + 已击败怪物数"]
    D --> E["枚举 mask 中存活怪物 i，转移 ceil(power[i]/gain) + dfs(mask 去掉 i)"]
    E --> F["取所有转移最小值并记忆化存入 f[mask]"]
    F --> Z(["返回 f[全 1 掩码] 即最少总天数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2403 Minimum Time to Kill All Monsters.js](./2403%20Minimum%20Time%20to%20Kill%20All%20Monsters.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-time-to-kill-all-monsters/description/
 */

function minimumTime(power) {
    const n = power.length;
    const f = Array(1 << n).fill(-1);
    const dfs = (mask)=>{
        if (mask === 0) {
            return 0;
        }
        if (f[mask] !== -1) {
            return f[mask];
        }
        f[mask] = Infinity;
        const gain = 1 + (n - bitCount(mask));
        for(let i = 0; i < n; ++i){
            if (mask >> i & 1) {
                f[mask] = Math.min(f[mask], dfs(mask ^ 1 << i) + Math.ceil(power[i] / gain));
            }
        }
        return f[mask];
    };
    return dfs((1 << n) - 1);
}
function bitCount(i) {
    i = i - (i >>> 1 & 0x55555555);
    i = (i & 0x33333333) + (i >>> 2 & 0x33333333);
    i = i + (i >>> 4) & 0x0f0f0f0f;
    i = i + (i >>> 8);
    i = i + (i >>> 16);
    return i & 0x3f;
}
```

### Go

> 源码：[2403 Minimum Time to Kill All Monsters.go](./2403%20Minimum%20Time%20to%20Kill%20All%20Monsters.go)

```go
// @desc see:https://leetcode.com/problems/minimum-time-to-kill-all-monsters/description/

func minimumTime(power []int) int64 {
	n := len(power)
	f := make([]int64, 1<<n)
	for i := range f {
		f[i] = -1
	}
	var dfs func(mask int) int64
	dfs = func(mask int) int64 {
		if mask == 0 {
			return 0
		}
		if f[mask] != -1 {
			return f[mask]
		}
		f[mask] = 1e18
		gain := 1 + (n - bits.OnesCount(uint(mask)))
		for i, x := range power {
			if mask>>i&1 == 1 {
				f[mask] = min(f[mask], dfs(mask^(1<<i))+int64(x+gain-1)/int64(gain))
			}
		}
		return f[mask]
	}
	return dfs(1<<n - 1)
}
```

### Rust

> 源码：[2403 Minimum Time to Kill All Monsters.rs](./2403%20Minimum%20Time%20to%20Kill%20All%20Monsters.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-time-to-kill-all-monsters/description/

impl Solution {
    pub fn minimum_time(power: Vec<i32>) -> i64 {
        let n = power.len();
        let total = 1usize << n;
        let mut f = vec![-1i64; total];

        fn dfs(mask: usize, n: usize, power: &[i32], f: &mut [i64]) -> i64 {
            if mask == 0 {
                return 0;
            }
            if f[mask] != -1 {
                return f[mask];
            }
            let mut best = 1_000_000_000_000_000_000i64;
            let gain = 1 + (n as i64 - mask.count_ones() as i64);
            for (i, &x) in power.iter().enumerate() {
                if (mask >> i) & 1 == 1 {
                    let cost = (x as i64 + gain - 1) / gain;
                    best = best.min(dfs(mask ^ (1 << i), n, power, f) + cost);
                }
            }
            f[mask] = best;
            best
        }

        dfs(total - 1, n, &power, &mut f)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2403](https://leetcode.cn/problems/minimum-time-to-kill-all-monsters/description/) · [LeetCode #2403](https://leetcode.com/problems/minimum-time-to-kill-all-monsters/description/)。
