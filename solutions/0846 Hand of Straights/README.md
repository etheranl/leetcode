# [846. 一手顺子 (Hand of Straights)](https://leetcode.cn/problems/hand-of-straights/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`哈希表`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/hand-of-straights/description/) · [LeetCode 英文题面](https://leetcode.com/problems/hand-of-straights/description/) | 源码：[JavaScript](./846%20Hand%20of%20Straights.js) · [Go](./846%20Hand%20of%20Straights.go) · [Rust](./846%20Hand%20of%20Straights.rs)

## 题目描述

<p>Alice 手中有一把牌，她想要重新排列这些牌，分成若干组，使每一组的牌数都是 <code>groupSize</code> ，并且由 <code>groupSize</code> 张连续的牌组成。</p>

<p>给你一个整数数组 <code>hand</code> 其中 <code>hand[i]</code> 是写在第 <code>i</code> 张牌上的<strong>数值</strong>。如果她可能重新排列这些牌，返回 <code>true</code> ；否则，返回 <code>false</code> 。</p>

<p>&nbsp;</p>

<ol>
</ol>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>hand = [1,2,3,6,2,3,4,7,8], groupSize = 3
<strong>输出：</strong>true
<strong>解释：</strong>Alice 手中的牌可以被重新排列为 <code>[1,2,3]，[2,3,4]，[6,7,8]</code>。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>hand = [1,2,3,4,5], groupSize = 4
<strong>输出：</strong>false
<strong>解释：</strong>Alice 手中的牌无法被重新排列成几个大小为 4 的组。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= hand.length &lt;= 10<sup>4</sup></code></li>
	<li><code>0 &lt;= hand[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= groupSize &lt;= hand.length</code></li>
</ul>

<p>&nbsp;</p>

<p><strong>注意：</strong>此题目与 1296 重复：<a href="https://leetcode.cn/problems/divide-array-in-sets-of-k-consecutive-numbers/" target="_blank">https://leetcode.cn/problems/divide-array-in-sets-of-k-consecutive-numbers/</a></p>

## 解题思路（中文）

### 方法一：哈希表 + 排序

> **思考**
>
> 把手牌分成若干长度为 $\textit{groupSize}$ 的连续组。张数不能整除则失败。 $n\le 10^4$，应从最小牌开始贪心取组。
>
> 计数后按牌面排序，每张仍剩余的牌作为一组起点，连续 $\textit{groupSize}$ 张各减一，缺牌则失败。

我们首先判断数组 $\textit{hand}$ 的长度是否能被 $\textit{groupSize}$ 整除，如果不能整除，说明无法将数组划分成若干个长度为 $\textit{groupSize}$ 的子数组，直接返回 $\textit{false}$。

接下来，我们用一个哈希表 $\textit{cnt}$ 统计数组 $\textit{hand}$ 中每个数字出现的次数，然后对数组 $\textit{hand}$ 进行排序。

然后，我们遍历排序后的数组 $\textit{hand}$，对于每个数字 $x$，如果 $\textit{cnt}[x]$ 不为 $0$，我们枚举 $x$ 到 $x+\textit{groupSize}-1$ 的每个数字 $y$，如果 $\textit{cnt}[y]$ 为 $0$，说明无法将数组划分成若干个长度为 $\textit{groupSize}$ 的子数组，直接返回 $\textit{false}$。否则，我们将 $\textit{cnt}[y]$ 减 $1$。

遍历结束后，说明可以将数组划分成若干个长度为 $\textit{groupSize}$ 的子数组，返回 $\textit{true}$。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 是数组 $\textit{hand}$ 的长度。

## Solution Explanation (English)

### Solution 1: Hash Table + Sorting

> **Thinking**
>
> We partition the hand into consecutive groups of length $\textit{groupSize}$. If the length is not divisible, it is impossible. $n\le 10^4$, so greedy from the smallest card is enough.
>
> Count frequencies, sort values, and start a group at every remaining card, decrementing the next $\textit{groupSize}$ consecutive ranks. A missing rank fails.

We first check whether the length of the array $\textit{hand}$ is divisible by $\textit{groupSize}$. If it is not, this means that the array cannot be partitioned into multiple subarrays of length $\textit{groupSize}$, so we return $\textit{false}$.

Next, we use a hash table $\textit{cnt}$ to count the occurrences of each number in the array $\textit{hand}$, and then we sort the array $\textit{hand}$.

After that, we iterate over the sorted array $\textit{hand}$. For each number $x$, if $\textit{cnt}[x] \neq 0$, we enumerate every number $y$ from $x$ to $x + \textit{groupSize} - 1$. If $\textit{cnt}[y] = 0$, it means that we cannot partition the array into multiple subarrays of length $\textit{groupSize}$, so we return $\textit{false}$. Otherwise, we decrement $\textit{cnt}[y]$ by $1$.

If the iteration completes successfully, it means that the array can be partitioned into multiple valid subarrays, so we return $\textit{true}$.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{hand}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 hand 与 groupSize"]) --> A{"len(hand) % groupSize == 0?"}
    A -->|"否"| F(["返回 false"])
    A -->|"是"| B["哈希表 cnt 统计牌面频次并升序排序 hand"]
    B --> C["取当前最小且 cnt[x] 大于 0 的牌 x"]
    C --> D{"x 到 x + groupSize - 1 均余牌?"}
    D -->|"否"| F
    D -->|"是"| E["对应牌频次各减 1，继续处理下一组"]
    E --> C
    E -->|"全部配完"| Z(["返回 true"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[846 Hand of Straights.js](./846%20Hand%20of%20Straights.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/hand-of-straights/description/
 */

/**
 * @param {number[]} hand
 * @param {number} groupSize
 * @return {boolean}
 */
function isNStraightHand(hand, groupSize) {
    if (hand.length % groupSize !== 0) {
        return false;
    }
    const cnt = new Map();
    for (const x of hand){
        cnt.set(x, (cnt.get(x) || 0) + 1);
    }
    hand.sort((a, b)=>a - b);
    for (const x of hand){
        if (cnt.get(x) > 0) {
            for(let y = x; y < x + groupSize; y++){
                if ((cnt.get(y) || 0) === 0) {
                    return false;
                }
                cnt.set(y, cnt.get(y) - 1);
            }
        }
    }
    return true;
}
```

### Go

> 源码：[846 Hand of Straights.go](./846%20Hand%20of%20Straights.go)

```go
// @desc see:https://leetcode.com/problems/hand-of-straights/description/

func isNStraightHand(hand []int, groupSize int) bool {
	if len(hand)%groupSize != 0 {
		return false
	}
	sort.Ints(hand)
	cnt := map[int]int{}
	for _, x := range hand {
		cnt[x]++
	}
	for _, x := range hand {
		if cnt[x] > 0 {
			for y := x; y < x+groupSize; y++ {
				if cnt[y] == 0 {
					return false
				}
				cnt[y]--
			}
		}
	}
	return true
}
```

### Rust

> 源码：[846 Hand of Straights.rs](./846%20Hand%20of%20Straights.rs)

```rust
// @desc see:https://leetcode.com/problems/hand-of-straights/description/

use std::collections::HashMap;

impl Solution {
    pub fn is_n_straight_hand(hand: Vec<i32>, group_size: i32) -> bool {
        let group_size = group_size as usize;

        if hand.len().is_multiple_of(group_size) {
            let mut cards = HashMap::new();

            for card in hand {
                cards.entry(card).and_modify(|count| *count += 1).or_insert(1);
            }

            let mut cards = cards.into_iter().collect::<Vec<_>>();

            cards.sort_unstable_by_key(|&(card, _)| card);

            if let Some(max_i) = cards.len().checked_sub(group_size) {
                for i in 0..=max_i {
                    let (&mut (first_card, first_count), rest) = cards[i..i + group_size].split_first_mut().unwrap();

                    if first_count != 0 {
                        let mut prev_card = first_card;

                        for (card, count) in rest {
                            if *card == prev_card + 1 && *count >= first_count {
                                *count -= first_count;
                                prev_card = *card;
                            } else {
                                return false;
                            }
                        }
                    }
                }

                return cards[cards.len() - group_size + 1..]
                    .iter()
                    .all(|&(_, count)| count == 0);
            }
        }

        false
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #846](https://leetcode.cn/problems/hand-of-straights/description/) · [LeetCode #846](https://leetcode.com/problems/hand-of-straights/description/)。
