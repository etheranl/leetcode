# [1686. 石子游戏 VI (Stone Game VI)](https://leetcode.cn/problems/stone-game-vi/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`极小化极大`、`数组`、`数学`、`博弈`、`排序`、`堆（优先队列）`、`零和博弈`
>
> [力扣中文题面](https://leetcode.cn/problems/stone-game-vi/description/) · [LeetCode 英文题面](https://leetcode.com/problems/stone-game-vi/description/) | 源码：[JavaScript](./1686%20Stone%20Game%20VI.js) · [Go](./1686%20Stone%20Game%20VI.go) · [Rust](./1686%20Stone%20Game%20VI.rs)

## 题目描述

<p>Alice 和 Bob 轮流玩一个游戏，Alice 先手。</p>

<p>一堆石子里总共有 <code>n</code> 个石子，轮到某个玩家时，他可以 <strong>移出</strong> 一个石子并得到这个石子的价值。Alice 和 Bob 对石子价值有 <strong>不一样的的评判标准</strong> 。双方都知道对方的评判标准。</p>

<p>给你两个长度为 <code>n</code> 的整数数组 <code>aliceValues</code> 和 <code>bobValues</code> 。<code>aliceValues[i]</code> 和 <code>bobValues[i]</code> 分别表示 Alice 和 Bob 认为第 <code>i</code> 个石子的价值。</p>

<p>所有石子都被取完后，得分较高的人为胜者。如果两个玩家得分相同，那么为平局。两位玩家都会采用 <b>最优策略</b> 进行游戏。</p>

<p>请你推断游戏的结果，用如下的方式表示：</p>

<ul>
	<li>如果 Alice 赢，返回 <code>1</code> 。</li>
	<li>如果 Bob 赢，返回 <code>-1</code> 。</li>
	<li>如果游戏平局，返回 <code>0</code> 。</li>
</ul>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>aliceValues = [1,3], bobValues = [2,1]
<b>输出：</b>1
<strong>解释：</strong>
如果 Alice 拿石子 1 （下标从 0开始），那么 Alice 可以得到 3 分。
Bob 只能选择石子 0 ，得到 2 分。
Alice 获胜。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>aliceValues = [1,2], bobValues = [3,1]
<b>输出：</b>0
<strong>解释：</strong>
Alice 拿石子 0 ， Bob 拿石子 1 ，他们得分都为 1 分。
打平。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<b>输入：</b>aliceValues = [2,4,3], bobValues = [1,6,7]
<b>输出：</b>-1
<strong>解释：</strong>
不管 Alice 怎么操作，Bob 都可以得到比 Alice 更高的得分。
比方说，Alice 拿石子 1 ，Bob 拿石子 2 ， Alice 拿石子 0 ，Alice 会得到 6 分而 Bob 得分为 7 分。
Bob 会获胜。
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == aliceValues.length == bobValues.length</code></li>
	<li><code>1 <= n <= 10<sup>5</sup></code></li>
	<li><code>1 <= aliceValues[i], bobValues[i] <= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心 + 排序

> **思考**
>
> 双方轮流取石，取走一枚自己得分、对手失去对应分数。比较价值时应同时考虑「自己得到 $a_i$」与「不让对手得到 $b_i$」，即按 $a_i+b_i$ 降序轮流拿。
>
> 排序后 Alice 取偶数位、Bob 取奇数位，比较两人得分给出 $1$、 $0$ 或 $-1$。

选取石头的最优化的策略是，让自己得分最高，同时让对手失分最多。因此，我们创建一个数组 $\textit{vals}$，其中 $\textit{vals}[i] = (\textit{aliceValues}[i] + \textit{bobValues}[i], i)$，表示第 $i$ 个石头的总价值和编号。然后我们对 $\textit{vals}$ 按照总价值降序排序。

然后我们按照 $\textit{vals}$ 的顺序，让 Alice 和 Bob 交替选取石头。Alice 选取 $\textit{vals}$ 中的偶数位置的石头，Bob 选取 $\textit{vals}$ 中的奇数位置的石头。最后比较 Alice 和 Bob 的得分，返回对应的结果。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{aliceValues}$ 和 $\textit{bobValues}$ 的长度。

## Solution Explanation (English)

### Solution 1: Greedy + Sorting

> **Thinking**
>
> Players alternate taking a stone, scoring their own value and denying the opponent's. The comparison should count both “I gain $a_i$” and “they lose $b_i$”, so take stones in decreasing $a_i+b_i$.
>
> After that sort Alice takes even indices and Bob odd ones; compare the two scores for $1$, $0$, or $-1$.

The optimal strategy for picking stones is to maximize one's own score while making the opponent lose as much as possible. Therefore, we create an array $\textit{vals}$, where $\textit{vals}[i] = (\textit{aliceValues}[i] + \textit{bobValues}[i], i)$ represents the total value and index of the $i$-th stone. Then we sort $\textit{vals}$ in descending order by total value.

Next, we let Alice and Bob pick stones alternately according to the order of $\textit{vals}$. Alice picks the stones at even positions in $\textit{vals}$, and Bob picks the stones at odd positions in $\textit{vals}$. Finally, we compare the scores of Alice and Bob and return the corresponding result.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the length of the arrays $\textit{aliceValues}$ and $\textit{bobValues}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 aliceValues 与 bobValues"]) --> A["构建数组 vals 存储 (a[i] + b[i], i)"]
    A --> B["按 a[i] + b[i] 降序排列 vals"]
    B --> C["轮流取石子：偶数轮归 Alice，奇数轮归 Bob"]
    C --> D["分别累加 Alice 与 Bob 得分 a, b"]
    D --> E{"比较 a 与 b 的大小"}
    E -->|"a 大于 b"| F(["返回 1"])
    E -->|"a == b"| G(["返回 0"])
    E -->|"a 小于 b"| Z(["返回 -1"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1686 Stone Game VI.js](./1686%20Stone%20Game%20VI.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/stone-game-vi/description/
 */

/**
 * @param {number[]} aliceValues
 * @param {number[]} bobValues
 * @return {number}
 */
function stoneGameVI(aliceValues, bobValues) {
    const n = aliceValues.length;
    const vals = [];
    for(let i = 0; i < n; ++i){
        vals.push([
            aliceValues[i] + bobValues[i],
            i
        ]);
    }
    vals.sort((a, b)=>b[0] - a[0]);
    let [a, b] = [
        0,
        0
    ];
    for(let k = 0; k < n; ++k){
        const i = vals[k][1];
        if (k % 2 == 0) {
            a += aliceValues[i];
        } else {
            b += bobValues[i];
        }
    }
    if (a === b) {
        return 0;
    }
    return a > b ? 1 : -1;
}
```

### Go

> 源码：[1686 Stone Game VI.go](./1686%20Stone%20Game%20VI.go)

```go
// @desc see:https://leetcode.com/problems/stone-game-vi/description/

func stoneGameVI(aliceValues []int, bobValues []int) int {
	vals := make([][2]int, len(aliceValues))
	for i, a := range aliceValues {
		vals[i] = [2]int{a + bobValues[i], i}
	}
	slices.SortFunc(vals, func(a, b [2]int) int { return b[0] - a[0] })
	a, b := 0, 0
	for k, v := range vals {
		i := v[1]
		if k%2 == 0 {
			a += aliceValues[i]
		} else {
			b += bobValues[i]
		}
	}
	if a > b {
		return 1
	}
	if a < b {
		return -1
	}
	return 0
}
```

### Rust

> 源码：[1686 Stone Game VI.rs](./1686%20Stone%20Game%20VI.rs)

```rust
// @desc see:https://leetcode.com/problems/stone-game-vi/description/

use std::cmp::Reverse;

impl Solution {
    pub fn stone_game_vi(alice_values: Vec<i32>, bob_values: Vec<i32>) -> i32 {
        let mut values = alice_values
            .into_iter()
            .zip(bob_values)
            .map(|(alice_value, bob_value)| (alice_value + bob_value, alice_value))
            .collect::<Box<_>>();

        values.sort_unstable_by_key(|&(total_value, _)| Reverse(total_value));

        let mut is_odd = false;
        let mut alice_score = 0;
        let mut bob_score = 0;

        for &(total_value, alice_value) in &*values {
            if is_odd {
                bob_score += total_value - alice_value;
            } else {
                alice_score += alice_value;
            }

            is_odd = !is_odd;
        }

        alice_score.cmp(&bob_score) as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1686](https://leetcode.cn/problems/stone-game-vi/description/) · [LeetCode #1686](https://leetcode.com/problems/stone-game-vi/description/)。
