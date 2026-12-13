# [464. 我能赢吗 (Can I Win)](https://leetcode.cn/problems/can-i-win/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`位运算`、`记忆化`、`数学`、`动态规划`、`位掩码`、`博弈`
>
> [力扣中文题面](https://leetcode.cn/problems/can-i-win/description/) · [LeetCode 英文题面](https://leetcode.com/problems/can-i-win/description/) | 源码：[JavaScript](./464%20Can%20I%20Win.js) · [Go](./464%20Can%20I%20Win.go) · [Rust](./464%20Can%20I%20Win.rs)

## 题目描述

<p>在 "100 game" 这个游戏中，两名玩家轮流选择从 <code>1</code> 到 <code>10</code> 的任意整数，累计整数和，先使得累计整数和 <strong>达到或超过</strong>&nbsp; 100 的玩家，即为胜者。</p>

<p>如果我们将游戏规则改为 “玩家 <strong>不能</strong> 重复使用整数” 呢？</p>

<p>例如，两个玩家可以轮流从公共整数池中抽取从 1 到 15 的整数（不放回），直到累计整数和 &gt;= 100。</p>

<p>给定两个整数&nbsp;<code>maxChoosableInteger</code>&nbsp;（整数池中可选择的最大数）和&nbsp;<code>desiredTotal</code>（累计和），若先出手的玩家能稳赢则返回 <code>true</code>&nbsp;，否则返回 <code>false</code> 。假设两位玩家游戏时都表现 <strong>最佳</strong> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>maxChoosableInteger = 10, desiredTotal = 11
<strong>输出：</strong>false
<strong>解释：
</strong>无论第一个玩家选择哪个整数，他都会失败。
第一个玩家可以选择从 1 到 10 的整数。
如果第一个玩家选择 1，那么第二个玩家只能选择从 2 到 10 的整数。
第二个玩家可以通过选择整数 10（那么累积和为 11 &gt;= desiredTotal），从而取得胜利.
同样地，第一个玩家选择任意其他整数，第二个玩家都会赢。
</pre>

<p><strong>示例 2:</strong></p>

<pre>
<b>输入：</b>maxChoosableInteger = 10, desiredTotal = 0
<b>输出：</b>true
</pre>

<p><strong>示例 3:</strong></p>

<pre>
<strong>输入：</strong>maxChoosableInteger = 10, desiredTotal = 1
<strong>输出：</strong>true
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= maxChoosableInteger &lt;= 20</code></li>
	<li><code>0 &lt;= desiredTotal &lt;= 300</code></li>
</ul>

## 解题思路（中文）

### 方法一：状态压缩 + 记忆化搜索

> **思考**
>
> 两人轮流从 $1..n$ 里不放回取数，累计先达到目标者胜。 $n\le 20$，状态是已选集合，全集枚举博弈树会重复。
>
> 总和不足则无人能赢。否则 $\textit{dfs}(\textit{mask},s)$：枚举未选的 $i$，若 $s+i$ 已达目标或对手在新状态下必败，则当前赢。对 $\textit{mask}$ 记忆化。
>
> 位掩码把集合压成整数，子问题至多 $2^{n}$ 个。先判总和，避免在必输局面上搜索。

我们首先判断可以选择的所有整数的和是否小于目标值，如果是，说明无论如何都无法赢，直接返回 `false`。

然后，我们设计一个函数 $\textit{dfs}(\textit{mask}, s)$，其中 $\textit{mask}$ 表示当前已选择的整数的状态，`s` 表示当前的累计和。函数返回值为当前玩家是否能赢。

函数 $\textit{dfs}(\textit{mask}, s)$ 的执行过程如下：

我们遍历 $1$ 到 $\textit{maxChoosableInteger}$ 中的每个整数 $i$，如果 $i$ 还没有被选择，我们可以选择 $i$，如果选择 $i$ 后的累计和 $s + i$ 大于等于目标值 `desiredTotal`，或者对手选择 $i$ 后的结果是输的，那么当前玩家就是赢的，返回 `true`。

如果没有任何一个选择能让当前玩家赢，那么当前玩家就是输的，返回 `false`。

为了避免重复计算，我们使用一个哈希表 `f` 记录已经计算过的状态，键为 $\textit{mask}$，值为当前玩家是否能赢。

时间复杂度 $O(2^n)$，空间复杂度 $O(2^n)$。其中 $n$ 是 $\textit{maxChoosableInteger}$。

## Solution Explanation (English)

### Solution 1: State Compression + Memoization

> **Thinking**
>
> Players draw without replacement from $1..n$ and the first to reach the target wins. $n\le 20$, so the state is the used set; a raw game tree repeats positions.
>
> If the total is too small, nobody can win. Otherwise $\textit{dfs}(\textit{mask},s)$ tries each unused $i$: a win if $s+i$ already meets the target or the opponent loses afterwards. Memoize on $\textit{mask}$.
>
> A bit mask packs the set; at most $2^{n}$ subproblems. The total check skips a hopeless search.

First, we check if the sum of all selectable integers is less than the target value. If so, it means that we cannot win no matter what, so we directly return `false`.

Then, we design a function `dfs(mask, s)`, where $\textit{mask}$ represents the current state of the selected integers, and `s` represents the current cumulative sum. The return value of the function is whether the current player can win.

The execution process of the function `dfs(mask, s)` is as follows:

We iterate through each integer `i` from `1` to `maxChoosableInteger`. If `i` has not been selected, we can choose `i`. If the cumulative sum `s + i` after choosing `i` is greater than or equal to the target value `desiredTotal`, or if the result of the opponent choosing `i` is losing, then the current player is winning, return `true`.

If no choice can make the current player win, then the current player is losing, return `false`.

To avoid repeated calculations, we use a hash table `f` to record the calculated states, where the key is $\textit{mask}$, and the value is whether the current player can win.

The time complexity is $O(2^n)$, and the space complexity is $O(2^n)$, where $n$ is $\textit{maxChoosableInteger}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入可选上限 maxChoosable 与目标 desiredTotal"]) --> A{"desiredTotal ≤ 0 或总和不足?"}
    A -->|"target ≤ 0"| Z(["直接返回 true"])
    A -->|"总和小于目标"| B(["直接返回 false"])
    A -->|"有解空间"| C["记忆化 DFS(mask, sum) 枚举未选数字 i"]
    C --> D{"sum + i ≥ target 或对手在新状态必败?"}
    D -->|"是"| E["记录 memo[mask] = 1 并返回 true"]
    D -->|"否"| F["尝试下一数字或标记必败返回 false"]
```

## 代码实现 / Implementation

### JavaScript

> 源码：[464 Can I Win.js](./464%20Can%20I%20Win.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/can-i-win/description/
 */

/**
 * @param {number} maxChoosableInteger
 * @param {number} desiredTotal
 * @return {boolean}
 */
var canIWin = function (maxChoosableInteger, desiredTotal) {
  if (desiredTotal <= 0) return true;
  if (maxChoosableInteger * (maxChoosableInteger + 1) / 2 < desiredTotal) return false;
  const memo = new Int8Array(1 << maxChoosableInteger);
  const win = (used, remain) => {
    if (memo[used]) return memo[used] === 1;
    for (let i = maxChoosableInteger; i >= 1; i--) {
      const bit = 1 << (i - 1);
      if (used & bit) continue;
      if (i >= remain || !win(used | bit, remain - i)) {
        memo[used] = 1;
        return true;
      }
    }
    memo[used] = -1;
    return false;
  };
  return win(0, desiredTotal);
};
```

### Go

> 源码：[464 Can I Win.go](./464%20Can%20I%20Win.go)

```go
// @desc see:https://leetcode.com/problems/can-i-win/description/

func canIWin(maxChoosableInteger int, desiredTotal int) bool {
	if (1+maxChoosableInteger)*maxChoosableInteger/2 < desiredTotal {
		return false
	}
	f := map[int]bool{}
	var dfs func(int, int) bool
	dfs = func(mask, s int) bool {
		if v, ok := f[mask]; ok {
			return v
		}
		for i := 1; i <= maxChoosableInteger; i++ {
			if mask>>i&1 == 0 {
				if s+i >= desiredTotal || !dfs(mask|1<<i, s+i) {
					f[mask] = true
					return true
				}
			}
		}
		f[mask] = false
		return false
	}
	return dfs(0, 0)
}
```

### Rust

> 源码：[464 Can I Win.rs](./464%20Can%20I%20Win.rs)

```rust
// @desc see:https://leetcode.com/problems/can-i-win/description/

use std::cmp::Ordering;
use std::collections::HashMap;
use std::iter;

impl Solution {
    fn get_choosable_integers(state: u32) -> impl Iterator<Item = u32> {
        let mut choosable_integers = state & ((1 << 20) - 1);

        iter::from_fn(move || {
            if choosable_integers == 0 {
                None
            } else {
                let zeros = choosable_integers.trailing_zeros();

                choosable_integers &= choosable_integers - 1;

                Some(zeros + 1)
            }
        })
    }

    fn can_i_win_this_round(state: u32) -> bool {
        let max_choosable_integer = 32 - (state & ((1 << 20) - 1)).leading_zeros();
        let desired_total = state >> 20;

        max_choosable_integer >= desired_total
    }

    fn remove_integer(state: u32, integer: u32) -> u32 {
        (state & !(1 << (integer - 1))) - (integer << 20)
    }

    fn helper(state: u32, cache: &mut HashMap<u32, bool>) -> bool {
        if let Some(&result) = cache.get(&state) {
            result
        } else if Self::can_i_win_this_round(state) {
            true
        } else {
            let result = Self::get_choosable_integers(state)
                .any(|choose| !Self::helper(Self::remove_integer(state, choose), cache));

            cache.insert(state, result);

            result
        }
    }

    pub fn can_i_win(max_choosable_integer: i32, desired_total: i32) -> bool {
        let total = (1 + max_choosable_integer) * max_choosable_integer / 2;

        match total.cmp(&desired_total) {
            Ordering::Less => false,
            Ordering::Equal => max_choosable_integer % 2 != 0,
            Ordering::Greater => {
                let choosable_integers = (1_u32 << max_choosable_integer) - 1;

                Self::helper(
                    choosable_integers | (desired_total.cast_unsigned() << 20),
                    &mut HashMap::new(),
                )
            }
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #464](https://leetcode.cn/problems/can-i-win/description/) · [LeetCode #464](https://leetcode.com/problems/can-i-win/description/)。
