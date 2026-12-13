# [2410. 运动员和训练师的最大匹配数 (Maximum Matching of Players With Trainers)](https://leetcode.cn/problems/maximum-matching-of-players-with-trainers/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`双指针`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-matching-of-players-with-trainers/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-matching-of-players-with-trainers/description/) | 源码：[JavaScript](./2410%20Maximum%20Matching%20of%20Players%20With%20Trainers.js) · [Go](./2410%20Maximum%20Matching%20of%20Players%20With%20Trainers.go) · [Rust](./2410%20Maximum%20Matching%20of%20Players%20With%20Trainers.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong>&nbsp;开始的整数数组&nbsp;<code>players</code>&nbsp;，其中&nbsp;<code>players[i]</code>&nbsp;表示第 <code>i</code>&nbsp;名运动员的 <strong>能力</strong>&nbsp;值，同时给你一个下标从 <strong>0</strong>&nbsp;开始的整数数组&nbsp;<code>trainers</code>&nbsp;，其中&nbsp;<code>trainers[j]</code>&nbsp;表示第 <code>j</code>&nbsp;名训练师的 <strong>训练能力值</strong>&nbsp;。</p>

<p>如果第 <code>i</code>&nbsp;名运动员的能力值 <strong>小于等于</strong>&nbsp;第 <code>j</code>&nbsp;名训练师的能力值，那么第&nbsp;<code>i</code>&nbsp;名运动员可以 <strong>匹配</strong>&nbsp;第&nbsp;<code>j</code>&nbsp;名训练师。除此以外，每名运动员至多可以匹配一位训练师，每位训练师最多可以匹配一位运动员。</p>

<p>请你返回满足上述要求&nbsp;<code>players</code>&nbsp;和 <code>trainers</code>&nbsp;的 <strong>最大</strong> 匹配数。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>players = [4,7,9], trainers = [8,2,5,8]
<b>输出：</b>2
<b>解释：</b>
得到两个匹配的一种方案是：
- players[0] 与 trainers[0] 匹配，因为 4 &lt;= 8 。
- players[1] 与 trainers[3] 匹配，因为 7 &lt;= 8 。
可以证明 2 是可以形成的最大匹配数。
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>players = [1,1,1], trainers = [10]
<b>输出：</b>1
<b>解释：</b>
训练师可以匹配所有 3 个运动员
每个运动员至多只能匹配一个训练师，所以最大答案是 1 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= players.length, trainers.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= players[i], trainers[j] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心 + 双指针

> **思考**
>
> $n,m \le 10^5$，两两尝试配对会超时。训练师若能匹配更弱的运动员，也就能匹配更强的运动员，所以应把刚好够用的训练师分给当前最弱的运动员。
>
> 两边按能力升序排列后，从弱到强处理运动员，训练师指针只向前走：能力不足的跳过，遇到第一个够用的就配上一对。总时间由排序决定。

把运动员和训练师都按能力从小到大排序。指针 $i$ 和 $j$ 分别指向当前考虑到的运动员和训练师。

从最弱的运动员开始匹配。训练师能力低于这名运动员时，将 $j$ 右移，直到能力足够，或训练师已经用完。训练师用完后，后面的运动员只会更强，匹配结束，答案就是已经配上的人数 $i$。否则当前这一对可以匹配，两个指针各前进一步。所有运动员都匹配成功时，返回运动员人数。

时间复杂度 $O(m \log m + n \log n)$，空间复杂度 $O(\max(\log m, \log n))$。其中 $m$ 和 $n$ 分别为运动员和训练师的数量。

## Solution Explanation (English)

### Solution 1: Greedy + Two Pointers

> **Thinking**
>
> Trying every pair is too slow when $n,m \le 10^5$. A trainer who can match a weaker player can also match a stronger one, so the weakest remaining player should take the weakest trainer who is still good enough.
>
> Sort both arrays and handle players from weakest to strongest. The trainer pointer only moves forward: skip trainers who are too weak, then take the first one who can match. Sorting determines the running time.

Sort players and trainers by ability in non-decreasing order. Pointers $i$ and $j$ mark the player and the trainer under consideration.

Start from the weakest player. While the trainer's capacity is below the player's ability, move $j$ right until a trainer is strong enough or none remain. If the trainers run out, every later player is at least as strong, so matching stops and the answer is $i$, the number already matched. Otherwise this pair matches and both pointers move forward by one. If every player is matched, return the number of players.

The time complexity is $O(m \log m + n \log n)$, and the space complexity is $O(\max(\log m, \log n))$, where $m$ and $n$ are the numbers of players and trainers, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入运动员 players 与训练师 trainers"]) --> A["将 players 与 trainers 分别升序排序"]
    A --> B["初始化双指针 i = 0 与 j = 0"]
    B --> C{"j 未越界且 trainers[j] 小于 players[i]?"}
    C -->|"是"| D["训练师能力不足，j 右移跳过"]
    D --> C
    C -->|"否"| E{"j 已越界到达末尾?"}
    E -->|"是"| Z(["无可用训练师，返回匹配数 i"])
    E -->|"否"| F["匹配成功，i 与 j 同时右移继续下一位"]
    F --> C
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2410 Maximum Matching of Players With Trainers.js](./2410%20Maximum%20Matching%20of%20Players%20With%20Trainers.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-matching-of-players-with-trainers/description/
 */

/**
 * @param {number[]} players
 * @param {number[]} trainers
 * @return {number}
 */
function matchPlayersAndTrainers(players, trainers) {
    players.sort((a, b)=>a - b);
    trainers.sort((a, b)=>a - b);
    const [m, n] = [
        players.length,
        trainers.length
    ];
    for(let i = 0, j = 0; i < m; ++i, ++j){
        while(j < n && trainers[j] < players[i]){
            ++j;
        }
        if (j === n) {
            return i;
        }
    }
    return m;
}
```

### Go

> 源码：[2410 Maximum Matching of Players With Trainers.go](./2410%20Maximum%20Matching%20of%20Players%20With%20Trainers.go)

```go
// @desc see:https://leetcode.com/problems/maximum-matching-of-players-with-trainers/description/

func matchPlayersAndTrainers(players []int, trainers []int) int {
	sort.Ints(players)
	sort.Ints(trainers)
	m, n := len(players), len(trainers)
	for i, j := 0, 0; i < m; i, j = i+1, j+1 {
		for j < n && trainers[j] < players[i] {
			j++
		}
		if j == n {
			return i
		}
	}
	return m
}
```

### Rust

> 源码：[2410 Maximum Matching of Players With Trainers.rs](./2410%20Maximum%20Matching%20of%20Players%20With%20Trainers.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-matching-of-players-with-trainers/description/

impl Solution {
    pub fn match_players_and_trainers(mut players: Vec<i32>, mut trainers: Vec<i32>) -> i32 {
        players.sort();
        trainers.sort();
        let mut j = 0;
        let n = trainers.len();
        for (i, &p) in players.iter().enumerate() {
            while j < n && trainers[j] < p {
                j += 1;
            }
            if j == n {
                return i as i32;
            }
            j += 1;
        }
        players.len() as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2410](https://leetcode.cn/problems/maximum-matching-of-players-with-trainers/description/) · [LeetCode #2410](https://leetcode.com/problems/maximum-matching-of-players-with-trainers/description/)。
