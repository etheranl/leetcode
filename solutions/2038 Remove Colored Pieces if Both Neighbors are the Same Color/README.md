# [2038. 如果相邻两个颜色均相同则删除当前颜色 (Remove Colored Pieces if Both Neighbors are the Same Color)](https://leetcode.cn/problems/remove-colored-pieces-if-both-neighbors-are-the-same-color/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数学`、`字符串`、`博弈`
>
> [力扣中文题面](https://leetcode.cn/problems/remove-colored-pieces-if-both-neighbors-are-the-same-color/description/) · [LeetCode 英文题面](https://leetcode.com/problems/remove-colored-pieces-if-both-neighbors-are-the-same-color/description/) | 源码：[JavaScript](./2038%20Remove%20Colored%20Pieces%20if%20Both%20Neighbors%20are%20the%20Same%20Color.js) · [Go](./2038%20Remove%20Colored%20Pieces%20if%20Both%20Neighbors%20are%20the%20Same%20Color.go) · [Rust](./2038%20Remove%20Colored%20Pieces%20if%20Both%20Neighbors%20are%20the%20Same%20Color.rs)

## 题目描述

<p>总共有 <code>n</code>&nbsp;个颜色片段排成一列，每个颜色片段要么是&nbsp;<code>'A'</code>&nbsp;要么是&nbsp;<code>'B'</code>&nbsp;。给你一个长度为&nbsp;<code>n</code>&nbsp;的字符串&nbsp;<code>colors</code>&nbsp;，其中&nbsp;<code>colors[i]</code>&nbsp;表示第&nbsp;<code>i</code>&nbsp;个颜色片段的颜色。</p>

<p>Alice 和 Bob 在玩一个游戏，他们 <strong>轮流</strong>&nbsp;从这个字符串中删除颜色。Alice <strong>先手</strong>&nbsp;。</p>

<ul>
	<li>如果一个颜色片段为 <code>'A'</code>&nbsp;且 <strong>相邻两个颜色</strong>&nbsp;都是颜色 <code>'A'</code>&nbsp;，那么 Alice 可以删除该颜色片段。Alice&nbsp;<strong>不可以</strong>&nbsp;删除任何颜色&nbsp;<code>'B'</code>&nbsp;片段。</li>
	<li>如果一个颜色片段为 <code>'B'</code>&nbsp;且 <strong>相邻两个颜色</strong>&nbsp;都是颜色 <code>'B'</code>&nbsp;，那么 Bob 可以删除该颜色片段。Bob <strong>不可以</strong>&nbsp;删除任何颜色 <code>'A'</code>&nbsp;片段。</li>
	<li>Alice 和 Bob <strong>不能</strong>&nbsp;从字符串两端删除颜色片段。</li>
	<li>如果其中一人无法继续操作，则该玩家 <b>输</b>&nbsp;掉游戏且另一玩家 <strong>获胜</strong>&nbsp;。</li>
</ul>

<p>假设 Alice 和 Bob 都采用最优策略，如果 Alice 获胜，请返回&nbsp;<code>true</code>，否则 Bob 获胜，返回<em>&nbsp;</em><code>false</code>。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>colors = "AAABABB"
<b>输出：</b>true
<b>解释：</b>
A<em><strong>A</strong></em>ABABB -&gt; AABABB
Alice 先操作。
她删除从左数第二个 'A' ，这也是唯一一个相邻颜色片段都是 'A' 的 'A' 。

现在轮到 Bob 操作。
Bob 无法执行任何操作，因为没有相邻位置都是 'B' 的颜色片段 'B' 。
因此，Alice 获胜，返回 true 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>colors = "AA"
<b>输出：</b>false
<strong>解释：</strong>
Alice 先操作。
只有 2 个 'A' 且它们都在字符串的两端，所以她无法执行任何操作。
因此，Bob 获胜，返回 false 。
</pre>

<p><strong>示例 3：</strong></p>

<pre><b>输入：</b>colors = "ABBBBBBBAAA"
<b>输出：</b>false
<strong>解释：</strong>
ABBBBBBBA<em><strong>A</strong></em>A -&gt; ABBBBBBBAA
Alice 先操作。
她唯一的选择是删除从右数起第二个 'A' 。

ABBBB<strong><em>B</em></strong>BBAA -&gt; ABBBBBBAA
接下来轮到 Bob 操作。
他有许多选择，他可以选择任何一个 'B' 删除。

然后轮到 Alice 操作，她无法删除任何片段。
所以 Bob 获胜，返回 false 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;=&nbsp;colors.length &lt;= 10<sup>5</sup></code></li>
	<li><code>colors</code>&nbsp;只包含字母&nbsp;<code>'A'</code>&nbsp;和&nbsp;<code>'B'</code></li>
</ul>

## 解题思路（中文）

### 方法一：计数

> **思考**
>
> 一次操作删除夹在两个同色之间的棋子，双方互不抢对方的片段。 $n \le 10^5$，只需比较两人可操作次数。
>
> 连续段长度为 $\ell$ 时，该颜色可删 $\max(\ell-2,0)$ 次。统计 `'A'` 与 `'B'` 的可删次数，先手胜当且仅当前者更大。

我们统计字符串 `colors` 中连续出现 $3$ 个 `'A'` 或 $3$ 个 `'B'` 的个数，分别记为 $a$ 和 $b$。

最后判断 $a$ 是否大于 $b$，是则返回 `true`，否则返回 `false`。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为字符串 $\textit{colors}$ 的长度。

## Solution Explanation (English)

### Solution 1: Counting

> **Thinking**
>
> A move deletes a piece between two equals; the players never steal each other's runs. With $n \le 10^5$ we only compare move counts.
>
> A run of length $\ell$ yields $\max(\ell-2,0)$ moves. Alice wins iff her total exceeds Bob's.

We count the number of times that the string `colors` contains three consecutive `'A'`s or three consecutive `'B'`s, denoted as $a$ and $b$, respectively.

Finally, we check whether $a$ is greater than $b$. If it is, we return `true`. Otherwise, we return `false`.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the string $\textit{colors}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入颜色字符串 colors"]) --> A["初始化可删次数 a = 0, b = 0"]
    A --> B["双指针扫描连续相同颜色段, 记长度为 len"]
    B --> C{"len 大于 2?"}
    C -->|"是"| D["将 len - 2 累加到对应字母计数 a 或 b"]
    C -->|"否"| E["跳过该连续段"]
    D --> B
    E --> B
    B -->|"扫描完毕"| Z(["返回 a 大于 b"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2038 Remove Colored Pieces if Both Neighbors are the Same Color.js](./2038%20Remove%20Colored%20Pieces%20if%20Both%20Neighbors%20are%20the%20Same%20Color.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/remove-colored-pieces-if-both-neighbors-are-the-same-color/description/
 */

/**
 * @param {string} colors
 * @return {boolean}
 */
function winnerOfGame(colors) {
    const n = colors.length;
    let [a, b] = [
        0,
        0
    ];
    for(let i = 0, j = 0; i < n; i = j){
        while(j < n && colors[j] === colors[i]){
            ++j;
        }
        const m = j - i - 2;
        if (m > 0) {
            if (colors[i] === 'A') {
                a += m;
            } else {
                b += m;
            }
        }
    }
    return a > b;
}
```

### Go

> 源码：[2038 Remove Colored Pieces if Both Neighbors are the Same Color.go](./2038%20Remove%20Colored%20Pieces%20if%20Both%20Neighbors%20are%20the%20Same%20Color.go)

```go
// @desc see:https://leetcode.com/problems/remove-colored-pieces-if-both-neighbors-are-the-same-color/description/

func winnerOfGame(colors string) bool {
	n := len(colors)
	a, b := 0, 0
	for i, j := 0, 0; i < n; i = j {
		for j < n && colors[j] == colors[i] {
			j++
		}
		m := j - i - 2
		if m > 0 {
			if colors[i] == 'A' {
				a += m
			} else {
				b += m
			}
		}
	}
	return a > b
}
```

### Rust

> 源码：[2038 Remove Colored Pieces if Both Neighbors are the Same Color.rs](./2038%20Remove%20Colored%20Pieces%20if%20Both%20Neighbors%20are%20the%20Same%20Color.rs)

```rust
// @desc see:https://leetcode.com/problems/remove-colored-pieces-if-both-neighbors-are-the-same-color/description/

impl Solution {
    pub fn winner_of_game(colors: String) -> bool {
        let mut length = 0_u32;
        let mut iter = colors.bytes();
        let mut alice_moves = 0;
        let mut bob_moves = 0;

        'outer: loop {
            if let Some(c) = iter.next() {
                if c == b'A' {
                    length += 1;
                } else {
                    alice_moves += length.saturating_sub(2);
                    length = 1;

                    loop {
                        if let Some(c) = iter.next() {
                            if c == b'A' {
                                bob_moves += length.saturating_sub(2);
                                length = 1;

                                break;
                            }

                            length += 1;
                        } else {
                            bob_moves += length.saturating_sub(2);

                            break 'outer;
                        }
                    }
                }
            } else {
                alice_moves += length.saturating_sub(2);

                break;
            }
        }

        alice_moves > bob_moves
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2038](https://leetcode.cn/problems/remove-colored-pieces-if-both-neighbors-are-the-same-color/description/) · [LeetCode #2038](https://leetcode.com/problems/remove-colored-pieces-if-both-neighbors-are-the-same-color/description/)。
