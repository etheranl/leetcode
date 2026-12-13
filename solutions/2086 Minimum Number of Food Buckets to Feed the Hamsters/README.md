# [2086. 喂食仓鼠的最小食物桶数 (Minimum Number of Food Buckets to Feed the Hamsters)](https://leetcode.cn/problems/minimum-number-of-food-buckets-to-feed-the-hamsters/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`字符串`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-number-of-food-buckets-to-feed-the-hamsters/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-number-of-food-buckets-to-feed-the-hamsters/description/) | 源码：[JavaScript](./2086%20Minimum%20Number%20of%20Food%20Buckets%20to%20Feed%20the%20Hamsters.js) · [Go](./2086%20Minimum%20Number%20of%20Food%20Buckets%20to%20Feed%20the%20Hamsters.go) · [Rust](./2086%20Minimum%20Number%20of%20Food%20Buckets%20to%20Feed%20the%20Hamsters.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong>&nbsp;开始的字符串&nbsp;<code>hamsters</code>&nbsp;，其中&nbsp;<code>hamsters[i]</code>&nbsp; 要么是：</p>

<ul>
	<li><code>'H'</code>&nbsp;表示有一个仓鼠在下标&nbsp;<code>i</code>&nbsp;，或者</li>
	<li><code>'.'</code>&nbsp;表示下标&nbsp;<code>i</code>&nbsp;是空的。</li>
</ul>

<p>你将要在空的位置上添加一定数量的食物桶来喂养仓鼠。如果仓鼠的左边或右边至少有一个食物桶，就可以喂食它。更正式地说，如果你在位置&nbsp;<code>i - 1</code>&nbsp;<strong>或者</strong> <code>i + 1</code>&nbsp;放置一个食物桶，就可以喂养位置为 <code>i</code>&nbsp;处的仓鼠。</p>

<p>在 <strong>空的位置</strong> 放置食物桶以喂养所有仓鼠的前提下，请你返回需要的 <strong>最少</strong>&nbsp;食物桶数。如果无解请返回 <code>-1</code>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><strong><img alt="" src="./images/example1.png" style="width: 482px; height: 162px;" /></strong></p>

<pre>
<b>输入：</b>hamsters = "H..H"
<b>输出：</b>2
<strong>解释：</strong>
我们可以在下标为 1 和 2 处放食物桶。
可以发现如果我们只放置 1 个食物桶，其中一只仓鼠将得不到喂养。
</pre>

<p><strong>示例 2：</strong></p>

<p><strong><img alt="" src="./images/example2.png" style="width: 602px; height: 162px;" /></strong></p>

<pre>
<b>输入：</b>street = ".H.H."
<b>输出：</b>1
<strong>解释：</strong>
我们可以在下标为 2 处放置一个食物桶。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<b>输入：</b>street = ".HHH."
<b>输出：</b>-1
<strong>解释：</strong>
如果我们如图那样在每个空位放置食物桶，下标 2 处的仓鼠将吃不到食物。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= hamsters.length &lt;= 10<sup>5</sup></code></li>
	<li><code>hamsters[i]</code>&nbsp;要么是&nbsp;<code>'H'</code>&nbsp;，要么是&nbsp;<code>'.'</code> 。</li>
</ul>

## 解题思路（中文）

### 方法一：贪心

> **思考**
>
> 每只仓鼠须与桶相邻，桶放在空位。从左到右贪心：优先把桶放在仓鼠右侧，这样可能同时喂下一只；右侧无空则用左侧，两侧皆无则无解。
>
> 放在右侧时下标多跳一格，避免重复安置。线性扫描。

从左到右遍历字符串，遇到 `H` 时，优先考虑右边是否有空位，如果有则放置水桶，并且跳过水桶的下一个位置；如果右边没有空位，则考虑左边是否有空位，如果有则放置水桶，否则无解。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为字符串 $\textit{street}$ 的长度。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Each hamster needs an adjacent bucket on an empty cell. A left-to-right greedy prefers the right empty cell, which may feed the next hamster; else the left; else fail.
>
> Placing on the right skips one extra index so the bucket is not reused incorrectly. One linear scan.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入街道字符串 hamsters"]) --> A["从左向右扫描下标 i"]
    A --> B{"当前位置为仓鼠 H?"}
    B -->|"否"| A
    B -->|"是"| C{"右侧 i + 1 为空位 . ?"}
    C -->|"是"| D["在右侧放桶, ans 加 1 并令下标跳过 i + 2"]
    C -->|"否"| E{"左侧 i - 1 为空位 . ?"}
    E -->|"是"| F["在左侧放桶, ans 加 1"]
    E -->|"否"| G(["无法喂食, 返回 -1"])
    D --> A
    F --> A
    A -->|"扫描完毕"| Z(["返回最少食物桶数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2086 Minimum Number of Food Buckets to Feed the Hamsters.js](./2086%20Minimum%20Number%20of%20Food%20Buckets%20to%20Feed%20the%20Hamsters.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-number-of-food-buckets-to-feed-the-hamsters/description/
 */

/**
 * @param {string} hamsters
 * @return {number}
 */
var minimumBuckets = function (hamsters) {
    const n = hamsters.length;
    let ans = 0;
    for (let i = 0; i < n; ++i) {
        if (hamsters[i] === 'H') {
            if (i + 1 < n && hamsters[i + 1] === '.') {
                ++ans;
                i += 2;
            } else if (i - 1 >= 0 && hamsters[i - 1] === '.') {
                ++ans;
            } else {
                return -1;
            }
        }
    }
    return ans;
};
```

### Go

> 源码：[2086 Minimum Number of Food Buckets to Feed the Hamsters.go](./2086%20Minimum%20Number%20of%20Food%20Buckets%20to%20Feed%20the%20Hamsters.go)

```go
// @desc see:https://leetcode.com/problems/minimum-number-of-food-buckets-to-feed-the-hamsters/description/

func minimumBuckets(street string) int {
	ans, n := 0, len(street)
	for i := 0; i < n; i++ {
		if street[i] == 'H' {
			if i+1 < n && street[i+1] == '.' {
				ans++
				i += 2
			} else if i > 0 && street[i-1] == '.' {
				ans++
			} else {
				return -1
			}
		}
	}
	return ans
}
```

### Rust

> 源码：[2086 Minimum Number of Food Buckets to Feed the Hamsters.rs](./2086%20Minimum%20Number%20of%20Food%20Buckets%20to%20Feed%20the%20Hamsters.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-number-of-food-buckets-to-feed-the-hamsters/description/

enum State {
    Start,
    Empty,
    Hamster,
    EmptyHamster,
    Food,
}

impl Solution {
    pub fn minimum_buckets(hamsters: String) -> i32 {
        let mut result = 0;
        let mut state = State::Start;

        for c in hamsters.into_bytes() {
            let is_empty = c == b'.';

            state = match state {
                State::Start => {
                    if is_empty {
                        State::Empty
                    } else {
                        State::Hamster
                    }
                }
                State::Empty => {
                    if is_empty {
                        State::Empty
                    } else {
                        State::EmptyHamster
                    }
                }
                State::Hamster => {
                    if is_empty {
                        result += 1;

                        State::Food
                    } else {
                        return -1;
                    }
                }
                State::EmptyHamster => {
                    result += 1;

                    if is_empty { State::Food } else { State::Hamster }
                }
                State::Food => {
                    if is_empty {
                        State::Empty
                    } else {
                        State::Start
                    }
                }
            };
        }

        result += match state {
            State::Start | State::Empty | State::Food => 0,
            State::Hamster => return -1,
            State::EmptyHamster => 1,
        };

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2086](https://leetcode.cn/problems/minimum-number-of-food-buckets-to-feed-the-hamsters/description/) · [LeetCode #2086](https://leetcode.com/problems/minimum-number-of-food-buckets-to-feed-the-hamsters/description/)。
