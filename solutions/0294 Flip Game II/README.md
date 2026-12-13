# [294. 翻转游戏 II (Flip Game II) 🔒](https://leetcode.cn/problems/flip-game-ii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`记忆化`、`极小化极大`、`数学`、`动态规划`、`回溯`、`博弈`、`无偏博弈`
>
> [力扣中文题面](https://leetcode.cn/problems/flip-game-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/flip-game-ii/description/) | 源码：[JavaScript](./294%20Flip%20Game%20II.js) · [Go](./294%20Flip%20Game%20II.go) · [Rust](./294%20Flip%20Game%20II.rs)

## 题目描述

<p>你和朋友玩一个叫做「翻转游戏」的游戏。游戏规则如下：</p>

<p>给你一个字符串 <code>currentState</code> ，其中只含 <code>'+'</code> 和 <code>'-'</code> 。你和朋友轮流将&nbsp;<strong>连续 </strong>的两个&nbsp;<code>"++"</code>&nbsp;反转成&nbsp;<code>"--"</code> 。当一方无法进行有效的翻转时便意味着游戏结束，则另一方获胜。默认每个人都会采取最优策略。</p>

<p>请你写出一个函数来判定起始玩家 <strong>是否存在必胜的方案</strong> ：如果存在，返回 <code>true</code> ；否则，返回 <code>false</code> 。</p>
&nbsp;

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>currentState = "++++"
<strong>输出：</strong>true
<strong>解释：</strong>起始玩家可将中间的 <code>"++"</code> 翻转变为 <code>"+--+" 从而得胜。</code></pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>currentState = "+"
<strong>输出：</strong>false
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= currentState.length &lt;= 60</code></li>
	<li><code>currentState[i]</code> 不是 <code>'+'</code> 就是 <code>'-'</code></li>
	<li>不能有超过 20 个连续的&nbsp;<code>'+'</code>。</li>
</ul>

<p>&nbsp;</p>

<p><strong>进阶：</strong>请推导你算法的时间复杂度。</p>

## 解题思路（中文）

### 方法一：状态压缩 + 记忆化搜索

> **思考**
>
> 双方轮流翻 $++$，无法行动者负。状态可用长度为 $n$ 的位掩码表示 $+$ 的位置，枚举合法翻转后看对手是否必败。
>
> 同一掩码会反复出现，记忆化 $\textit{dfs}(\textit{mask})$：存在一步使对手返回假则先手胜。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Players flip $++$ in turn; the one who cannot move loses. A bit mask of length $n$ records pluses; we try each legal flip and see whether the opponent loses.
>
> Masks repeat, so we memoize $\textit{dfs}(\textit{mask})$: the position is winning if some move returns false for the opponent.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入状态串 state"]) --> A{"记忆表 map 是否已有 state?"}
    A -->|"是"| Z(["直接返回缓存布尔结果"])
    A -->|"否"| B["枚举所有相邻的 ++ 位置"]
    B --> C["翻为 -- 得 next 并递归 canWin(next)"]
    C --> D{"存在任一使对手返回 false 的走法?"}
    D -->|"是"| E["记录 map[state] = true 并返回"]
    D -->|"否"| F["记录 map[state] = false 并返回"]
```

## 代码实现 / Implementation

### JavaScript

> 源码：[294 Flip Game II.js](./294%20Flip%20Game%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/flip-game-ii/description/
 */

/**
 * @param {string} currentState
 * @return {boolean}
 */
var canWin = function(currentState) {
  const map = new Map();

  return canWinFrom(currentState);

  function canWinFrom(state) {
    if (map.has(state)) return map.get(state);

    for (let i = 0; i < state.length - 1; i++) {
      if (state[i] === '+' && state[i + 1] === '+') {
        const nextState = state.slice(0, i) + '--' + state.slice(i + 2);
        if (!canWinFrom(nextState)) {
          map.set(state, true);
          return true;
        }
      }
    }

    map.set(state, false);
    return false;
  }
};
```

### Go

> 源码：[294 Flip Game II.go](./294%20Flip%20Game%20II.go)

```go
// @desc see:https://leetcode.com/problems/flip-game-ii/description/

func canWin(currentState string) bool {
	n := len(currentState)
	memo := map[int]bool{}
	mask := 0
	for i, c := range currentState {
		if c == '+' {
			mask |= 1 << i
		}
	}
	var dfs func(int) bool
	dfs = func(mask int) bool {
		if v, ok := memo[mask]; ok {
			return v
		}
		for i := 0; i < n-1; i++ {
			if (mask&(1<<i)) == 0 || (mask&(1<<(i+1))) == 0 {
				continue
			}
			if dfs(mask ^ (1 << i) ^ (1 << (i + 1))) {
				continue
			}
			memo[mask] = true
			return true
		}
		memo[mask] = false
		return false
	}
	return dfs(mask)
}
```

### Rust

> 源码：[294 Flip Game II.rs](./294%20Flip%20Game%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/flip-game-ii/description/

use std::collections::HashMap;

impl Solution {
    pub fn can_win(s: String) -> bool {
        let mut s: Vec<char> = s.chars().collect();
        let n = s.len();
        if n == 0 {
            return false;
        }
        let mut memo: HashMap<Vec<char>, bool> = HashMap::new();
        Self::dp(&mut s, &mut memo, n)
    }
    fn dp(s: &mut Vec<char>, memo: &mut HashMap<Vec<char>, bool>, n: usize) -> bool {
        if let Some(&res) = memo.get(s) {
            return res;
        }
        let mut res = false;
        for i in 0..n - 1 {
            if res {
                break;
            }
            if s[i] == '+' && s[i + 1] == '+' {
                s[i] = '-';
                s[i + 1] = '-';
                res |= !Self::dp(s, memo, n);
                s[i] = '+';
                s[i + 1] = '+';
            }
        }
        memo.insert(s.to_vec(), res);
        res
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #294](https://leetcode.cn/problems/flip-game-ii/description/) · [LeetCode #294](https://leetcode.com/problems/flip-game-ii/description/)。
