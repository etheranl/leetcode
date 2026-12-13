# [3238. 求出胜利玩家的数目 (Find the Number of Winning Players)](https://leetcode.cn/problems/find-the-number-of-winning-players/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`计数`
>
> [力扣中文题面](https://leetcode.cn/problems/find-the-number-of-winning-players/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-the-number-of-winning-players/description/) | 源码：[JavaScript](./3238%20Find%20the%20Number%20of%20Winning%20Players.js) · [Go](./3238%20Find%20the%20Number%20of%20Winning%20Players.go) · [Rust](./3238%20Find%20the%20Number%20of%20Winning%20Players.rs)

## 题目描述

<p>给你一个整数&nbsp;<code>n</code>&nbsp;，表示在一个游戏中的玩家数目。同时给你一个二维整数数组&nbsp;<code>pick</code>&nbsp;，其中&nbsp;<code>pick[i] = [x<sub>i</sub>, y<sub>i</sub>]</code>&nbsp;表示玩家&nbsp;<code>x<sub>i</sub></code>&nbsp;获得了一个颜色为&nbsp;<code>y<sub>i</sub></code>&nbsp;的球。</p>

<p>如果玩家 <code>i</code>&nbsp;获得的球中任何一种颜色球的数目 <strong>严格大于</strong>&nbsp;<code>i</code>&nbsp;个，那么我们说玩家 <code>i</code>&nbsp;是胜利玩家。换句话说：</p>

<ul>
	<li>如果玩家 0 获得了任何的球，那么玩家 0 是胜利玩家。</li>
	<li>如果玩家 1 获得了至少 2 个相同颜色的球，那么玩家 1 是胜利玩家。</li>
	<li>...</li>
	<li>如果玩家 <code>i</code>&nbsp;获得了至少&nbsp;<code>i + 1</code>&nbsp;个相同颜色的球，那么玩家 <code>i</code>&nbsp;是胜利玩家。</li>
</ul>

<p>请你返回游戏中 <strong>胜利玩家</strong>&nbsp;的数目。</p>

<p><strong>注意</strong>，可能有多个玩家是胜利玩家。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>n = 4, pick = [[0,0],[1,0],[1,0],[2,1],[2,1],[2,0]]</span></p>

<p><span class="example-io"><b>输出：</b>2</span></p>

<p><strong>解释：</strong></p>

<p>玩家 0 和玩家 1 是胜利玩家，玩家 2 和玩家 3 不是胜利玩家。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>n = 5, pick = [[1,1],[1,2],[1,3],[1,4]]</span></p>

<p><span class="example-io"><b>输出：</b>0</span></p>

<p><strong>解释：</strong></p>

<p>没有胜利玩家。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>n = 5, pick = [[1,1],[2,4],[2,4],[2,4]]</span></p>

<p><span class="example-io"><b>输出：</b>1</span></p>

<p><b>解释：</b></p>

<p>玩家 2 是胜利玩家，因为玩家 2 获得了 3 个颜色为 4 的球。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= n &lt;= 10</code></li>
	<li><code>1 &lt;= pick.length &lt;= 100</code></li>
	<li><code>pick[i].length == 2</code></li>
	<li><code>0 &lt;= x<sub>i</sub> &lt;= n - 1 </code></li>
	<li><code>0 &lt;= y<sub>i</sub> &lt;= 10</code></li>
</ul>

## 解题思路（中文）

### 方法一：计数

> **思考**
>
> 玩家 $x$ 若某颜色球数大于 $x$ 则获胜。 $n\le 10$、 $\textit{pick}$ 至多 $100$，直接计数即可。
>
> 二维表记录每人每色的个数，达到阈值就把该玩家放入集合，避免同一人重复计数。最后集合大小即获胜人数。

我们可以用一个二维数组 $\textit{cnt}$ 记录每个玩家获得的每种颜色球的数量，用一个哈希表 $s$ 记录胜利玩家的编号。

遍历 $\textit{pick}$ 数组，对于每个元素 $[x, y]$，我们将 $\textit{cnt}[x][y]$ 加一，如果 $\textit{cnt}[x][y]$ 大于 $x$，则将 $x$ 加入哈希表 $s$。

最后返回哈希表 $s$ 的大小即可。

时间复杂度 $O(m + n \times M)$，空间复杂度 $O(n \times M)$。其中 $m$ 为 $\textit{pick}$ 数组的长度，而 $n$ 和 $M$ 分别为玩家数目和颜色数目。

## Solution Explanation (English)

### Solution 1: Counting

> **Thinking**
>
> Player $x$ wins if some color exceeds count $x$. $n\le 10$ and $\textit{pick}$ has length at most $100$, so direct counting is enough.
>
> A table stores each player's count per color; hitting the threshold inserts the player into a set so we do not double-count. The set size is the number of winners.

We can use a 2D array $\textit{cnt}$ to record the number of balls of each color obtained by each player, and a hash table $s$ to record the IDs of the winning players.

Traverse the $\textit{pick}$ array, for each element $[x, y]$, we increment $\textit{cnt}[x][y]$ by one. If $\textit{cnt}[x][y]$ is greater than $x$, we add $x$ to the hash table $s$.

Finally, return the size of the hash table $s$.

The time complexity is $O(m + n \times M)$, and the space complexity is $O(n \times M)$, where $m$ is the length of the $\textit{pick}$ array, and $n$ and $M$ are the number of players and the number of colors, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入玩家数 n 与球记录 pick"]) --> A["初始化二维数组 cnt[n][11] 与集合 s"]
    A --> B["遍历记录 [x, y]"]
    B --> C["累加 cnt[x][y] += 1"]
    C --> D{"cnt[x][y] 大于 x?"}
    D -->|"是"| E["将玩家 x 加入获胜集合 s"]
    D -->|"否"| B
    E --> B
    B -->|"遍历结束"| Z(["返回集合大小 s.size"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3238 Find the Number of Winning Players.js](./3238%20Find%20the%20Number%20of%20Winning%20Players.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-the-number-of-winning-players/description/
 */

/**
 * @param {number} n
 * @param {number[][]} pick
 * @return {number}
 */
function winningPlayerCount(n, pick) {
    const cnt = Array.from({
        length: n
    }, ()=>Array(11).fill(0));
    const s = new Set();
    for (const [x, y] of pick){
        if (++cnt[x][y] > x) {
            s.add(x);
        }
    }
    return s.size;
}
```

### Go

> 源码：[3238 Find the Number of Winning Players.go](./3238%20Find%20the%20Number%20of%20Winning%20Players.go)

```go
// @desc see:https://leetcode.com/problems/find-the-number-of-winning-players/description/

func winningPlayerCount(n int, pick [][]int) int {
	cnt := make([][11]int, n)
	s := map[int]struct{}{}
	for _, p := range pick {
		x, y := p[0], p[1]
		cnt[x][y]++
		if cnt[x][y] > x {
			s[x] = struct{}{}
		}
	}
	return len(s)
}
```

### Rust

> 源码：[3238 Find the Number of Winning Players.rs](./3238%20Find%20the%20Number%20of%20Winning%20Players.rs)

```rust
// @desc see:https://leetcode.com/problems/find-the-number-of-winning-players/description/

impl Solution {
    pub fn winning_player_count(n: i32, pick: Vec<Vec<i32>>) -> i32 {
        const COLORS: usize = 11;

        let mut counts = [0_u8; COLORS * 10];

        for pick in pick {
            let [player, color] = pick.try_into().ok().unwrap();

            counts[player.cast_unsigned() as usize * COLORS + color.cast_unsigned() as usize] += 1;
        }

        (0..n as _)
            .zip(counts.as_chunks::<COLORS>().0)
            .filter(|&(player, counts)| counts.iter().any(|&count| count > player))
            .count() as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3238](https://leetcode.cn/problems/find-the-number-of-winning-players/description/) · [LeetCode #3238](https://leetcode.com/problems/find-the-number-of-winning-players/description/)。
