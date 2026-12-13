# [2260. 必须拿起的最小连续卡牌数 (Minimum Consecutive Cards to Pick Up)](https://leetcode.cn/problems/minimum-consecutive-cards-to-pick-up/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-consecutive-cards-to-pick-up/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-consecutive-cards-to-pick-up/description/) | 源码：[JavaScript](./2260%20Minimum%20Consecutive%20Cards%20to%20Pick%20Up.js) · [Go](./2260%20Minimum%20Consecutive%20Cards%20to%20Pick%20Up.go) · [Rust](./2260%20Minimum%20Consecutive%20Cards%20to%20Pick%20Up.rs)

## 题目描述

<p>给你一个整数数组 <code>cards</code> ，其中 <code>cards[i]</code> 表示第 <code>i</code> 张卡牌的 <strong>值</strong> 。如果两张卡牌的值相同，则认为这一对卡牌 <strong>匹配</strong> 。</p>

<p>返回你必须拿起的最小连续卡牌数，以使在拿起的卡牌中有一对匹配的卡牌。如果无法得到一对匹配的卡牌，返回 <code>-1</code> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>cards = [3,4,2,3,4,7]
<strong>输出：</strong>4
<strong>解释：</strong>拿起卡牌 [3,4,2,3] 将会包含一对值为 3 的匹配卡牌。注意，拿起 [4,2,3,4] 也是最优方案。</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>cards = [1,0,5,3]
<strong>输出：</strong>-1
<strong>解释：</strong>无法找出含一对匹配卡牌的一组连续卡牌。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= cards.length &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= cards[i] &lt;= 10<sup>6</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：哈希表

> **思考**
>
> 要拿起至少两张相同点数的连续段，长度尽量短。 $n \le 10^5$，枚举左右端再检查是否有重复过慢。最短段一定以某次「同一点数的相邻两次出现」为两端。
>
> 哈希表记下每个点数上次出现的下标，再次遇到时用 $i-\textit{last}[x]+1$ 更新最短长度。没有重复则返回 $-1$。

我们初始化答案为 $+\infty$，遍历数组，对于每个数字 $x$，如果 $\textit{last}[x]$ 存在，则表示 $x$ 有一对匹配卡牌，此时更新答案为 $\textit{ans} = \min(\textit{ans}, i - \textit{last}[x] + 1)$，最后如果答案为 $+\infty$，则返回 $-1$，否则返回答案。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为数组长度。

## Solution Explanation (English)

### Solution 1: Hash Table

> **Thinking**
>
> We want the shortest subarray that contains some value twice. $n \le 10^5$ rules out checking every interval. The shortest such subarray is always the gap between two consecutive occurrences of the same value.
>
> A map stores the last index of each value; a repeat updates the answer by $i-\textit{last}[x]+1$. If none exists, return $-1$.

We initialize the answer as $+\infty$. We traverse the array, and for each number $x$, if $\textit{last}[x]$ exists, it means $x$ has a matching pair of cards. In this case, we update the answer to $\textit{ans} = \min(\textit{ans}, i - \textit{last}[x] + 1)$. Finally, if the answer is $+\infty$, we return $-1$; otherwise, we return the answer.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入卡牌数组 cards"]) --> A["初始化哈希表 last 与 ans = ∞"]
    A --> B["遍历卡牌 x = cards[i]"]
    B --> C{"last 中已记录 x?"}
    C -->|"是"| D["用 i - last[x] + 1 更新最短距离"]
    C -->|"否"| E["记录或更新 last[x] = i"]
    D --> E
    E --> B
    B -->|"遍历结束"| Z(["返回最短连续长度或 -1"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2260 Minimum Consecutive Cards to Pick Up.js](./2260%20Minimum%20Consecutive%20Cards%20to%20Pick%20Up.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-consecutive-cards-to-pick-up/description/
 */

/**
 * @param {number[]} cards
 * @return {number}
 */
function minimumCardPickup(cards) {
    const n = cards.length;
    const last = new Map();
    let ans = n + 1;
    for(let i = 0; i < n; ++i){
        if (last.has(cards[i])) {
            ans = Math.min(ans, i - last.get(cards[i]) + 1);
        }
        last.set(cards[i], i);
    }
    return ans > n ? -1 : ans;
}
```

### Go

> 源码：[2260 Minimum Consecutive Cards to Pick Up.go](./2260%20Minimum%20Consecutive%20Cards%20to%20Pick%20Up.go)

```go
// @desc see:https://leetcode.com/problems/minimum-consecutive-cards-to-pick-up/description/

func minimumCardPickup(cards []int) int {
	last := map[int]int{}
	n := len(cards)
	ans := n + 1
	for i, x := range cards {
		if j, ok := last[x]; ok && ans > i-j+1 {
			ans = i - j + 1
		}
		last[x] = i
	}
	if ans > n {
		return -1
	}
	return ans
}
```

### Rust

> 源码：[2260 Minimum Consecutive Cards to Pick Up.rs](./2260%20Minimum%20Consecutive%20Cards%20to%20Pick%20Up.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-consecutive-cards-to-pick-up/description/

use std::collections::HashMap;
use std::collections::hash_map::Entry;

impl Solution {
    pub fn minimum_card_pickup(cards: Vec<i32>) -> i32 {
        let mut prevs = HashMap::new();
        let mut result = u32::MAX - 1;

        for (i, value) in (0_u32..).zip(cards) {
            match prevs.entry(value) {
                Entry::Occupied(entry) => {
                    let prev = entry.into_mut();

                    result = result.min(i - *prev);

                    *prev = i;
                }
                Entry::Vacant(entry) => {
                    entry.insert(i);
                }
            }
        }

        (result + 1) as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2260](https://leetcode.cn/problems/minimum-consecutive-cards-to-pick-up/description/) · [LeetCode #2260](https://leetcode.com/problems/minimum-consecutive-cards-to-pick-up/description/)。
