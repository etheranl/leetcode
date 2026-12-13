# [1244. 力扣排行榜 (Design A Leaderboard) 🔒](https://leetcode.cn/problems/design-a-leaderboard/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`设计`、`哈希表`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/design-a-leaderboard/description/) · [LeetCode 英文题面](https://leetcode.com/problems/design-a-leaderboard/description/) | 源码：[JavaScript](./1244%20Design%20A%20Leaderboard.js) · [Go](./1244%20Design%20A%20Leaderboard.go) · [Rust](./1244%20Design%20A%20Leaderboard.rs)

## 题目描述

<p>新一轮的「力扣杯」编程大赛即将启动，为了动态显示参赛者的得分数据，需要设计一个排行榜 Leaderboard。</p>

<p>请你帮忙来设计这个 <code>Leaderboard</code> 类，使得它有如下 3 个函数：</p>

<ol>
	<li><code>addScore(playerId, score)</code>：
    <ul>
    	<li>假如参赛者已经在排行榜上，就给他的当前得分增加 <code>score</code> 点分值并更新排行。</li>
    	<li>假如该参赛者不在排行榜上，就把他添加到榜单上，并且将分数设置为 <code>score</code>。</li>
    </ul>
    </li>
    <li><code>top(K)</code>：返回前 <code>K</code> 名参赛者的 <strong>得分总和</strong>。</li>
    <li><code>reset(playerId)</code>：将指定参赛者的成绩清零（换句话说，将其从排行榜中删除）。题目保证在调用此函数前，该参赛者已有成绩，并且在榜单上。</li>

</ol>

<p>请注意，在初始状态下，排行榜是空的。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入： </strong>
["Leaderboard","addScore","addScore","addScore","addScore","addScore","top","reset","reset","addScore","top"]
[[],[1,73],[2,56],[3,39],[4,51],[5,4],[1],[1],[2],[2,51],[3]]
<strong>输出：</strong>
[null,null,null,null,null,null,73,null,null,null,141]

<strong>解释： </strong>
Leaderboard leaderboard = new Leaderboard ();
leaderboard.addScore(1,73);   // leaderboard = [[1,73]];
leaderboard.addScore(2,56);   // leaderboard = [[1,73],[2,56]];
leaderboard.addScore(3,39);   // leaderboard = [[1,73],[2,56],[3,39]];
leaderboard.addScore(4,51);   // leaderboard = [[1,73],[2,56],[3,39],[4,51]];
leaderboard.addScore(5,4);    // leaderboard = [[1,73],[2,56],[3,39],[4,51],[5,4]];
leaderboard.top(1);           // returns 73;
leaderboard.reset(1);         // leaderboard = [[2,56],[3,39],[4,51],[5,4]];
leaderboard.reset(2);         // leaderboard = [[3,39],[4,51],[5,4]];
leaderboard.addScore(2,51);   // leaderboard = [[2,51],[3,39],[4,51],[5,4]];
leaderboard.top(3);           // returns 141 = 51 + 51 + 39;
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= playerId, K <= 10000</code></li>
	<li>题目保证 <code>K</code> 小于或等于当前参赛者的数量</li>
	<li><code>1 <= score <= 100</code></li>
	<li>最多进行 <code>1000</code> 次函数调用</li>
</ul>

## 解题思路（中文）

### 方法一：哈希表 + 有序列表

> **思考**
>
> 需要按选手改分、重置，并求和最高的 $K$ 个分数。调用次数 $1000$，线性扫全部选手偏慢。哈希表按 $\textit{playerId}$ 存当前分，有序表按分数维护多重集合。
>
> 加分时先删旧分再插入新分；重置对称删除； $\textit{top}(K)$ 取有序表末尾 $K$ 项求和。哈希给出 $O(1)$ 定位，有序表给出对数更新与有序后缀。

我们用哈希表 $d$ 记录每个参赛者的分数，用有序列表 $\textit{rank}$ 记录所有参赛者的分数。

当调用 $\textit{addScore}$ 函数时，我们先判断参赛者是否在哈希表 $d$ 中，如果不在，我们将其分数加入有序列表 $\textit{rank}$ 中，否则我们先将其分数从有序列表 $\textit{rank}$ 中删除，再将其分数加入有序列表 $\textit{rank}$ 中，最后更新哈希表 $d$ 中的分数。时间复杂度 $O(\log n)$。

当调用 $\textit{top}$ 函数时，我们直接返回有序列表 $\textit{rank}$ 中前 $K$ 个元素的和。时间复杂度 $O(K \log n)$。

当调用 $\textit{reset}$ 函数时，我们先移除哈希表 $d$ 中的参赛者，再将其分数从有序列表 $\textit{rank}$ 中移除。时间复杂度 $O(\log n)$。

空间复杂度 $O(n)$。其中 $n$ 为参赛者的数量。

## Solution Explanation (English)

### Solution 1: Hash Table + Ordered List

> **Thinking**
>
> We update and reset a player's score and sum the top $K$ scores. A thousand calls make a linear scan of all players unattractive. A hash map stores the score by $\textit{playerId}$; a sorted list holds the multiset of scores.
>
> Adding a score removes the old value then inserts the new one; reset deletes symmetrically; $\textit{top}(K)$ sums the last $K$ entries. The map locates a player in $O(1)$; the sorted list updates in logarithmic time and exposes an ordered suffix.

We use a hash table $d$ to record the scores of each player, and an ordered list $\textit{rank}$ to record the scores of all players.

When the $\textit{addScore}$ function is called, we first check if the player is in the hash table $d$. If not, we add their score to the ordered list $\textit{rank}$. Otherwise, we first remove their score from the ordered list $\textit{rank}$, then add their updated score to the ordered list $\textit{rank}$, and finally update the score in the hash table $d$. The time complexity is $O(\log n)$.

When the $\textit{top}$ function is called, we directly return the sum of the first $K$ elements in the ordered list $\textit{rank}$. The time complexity is $O(K \log n)$.

When the $\textit{reset}$ function is called, we first remove the player from the hash table $d$, then remove their score from the ordered list $\textit{rank}$. The time complexity is $O(\log n)$.

The space complexity is $O(n)$, where $n$ is the number of players.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["接收 addScore / top / reset 操作"]) --> A["维护玩家哈希表 scores 与有序分数表 rank"]
    A --> B{"操作类型为何?"}
    B -->|"addScore"| C["删去旧分后在 scores 与 rank 插入新总分"]
    B -->|"reset"| D["从 scores 与 rank 移除该玩家记录"]
    B -->|"top(K)"| E["取有序表 rank 末尾前 K 项累加求和"]
    C --> Z(["完成排行榜状态更新或返回总分"])
    D --> Z
    E --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1244 Design A Leaderboard.js](./1244%20Design%20A%20Leaderboard.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/design-a-leaderboard/description/
 */

var Leaderboard = function() {
  this.scores = new Map();
};

/**
 * @param {number} playerId
 * @param {number} score
 * @return {void}
 */
Leaderboard.prototype.addScore = function(playerId, score) {
  this.scores.set(playerId, (this.scores.get(playerId) || 0) + score);
};

/**
 * @param {number} K
 * @return {number}
 */
Leaderboard.prototype.top = function(K) {
  const sortedScores = Array.from(this.scores.values()).sort((a, b) => b - a);
  return sortedScores.slice(0, K).reduce((sum, score) => sum + score, 0);
};

/**
 * @param {number} playerId
 * @return {void}
 */
Leaderboard.prototype.reset = function(playerId) {
  this.scores.delete(playerId);
};
```

### Go

> 源码：[1244 Design A Leaderboard.go](./1244%20Design%20A%20Leaderboard.go)

```go
// @desc see:https://leetcode.com/problems/design-a-leaderboard/description/

import "sort"

type Leaderboard struct {
	scores map[int]int
}

func Constructor() Leaderboard {
	return Leaderboard{
		scores: make(map[int]int),
	}
}

func (this *Leaderboard) AddScore(playerId int, score int) {
	this.scores[playerId] += score
}

func (this *Leaderboard) Top(K int) int {
	vals := make([]int, 0, len(this.scores))
	for _, s := range this.scores {
		vals = append(vals, s)
	}
	sort.Slice(vals, func(i, j int) bool {
		return vals[i] > vals[j]
	})
	limit := K
	if limit > len(vals) {
		limit = len(vals)
	}
	sum := 0
	for i := 0; i < limit; i++ {
		sum += vals[i]
	}
	return sum
}

func (this *Leaderboard) Reset(playerId int) {
	delete(this.scores, playerId)
}
```

### Rust

> 源码：[1244 Design A Leaderboard.rs](./1244%20Design%20A%20Leaderboard.rs)

```rust
// @desc see:https://leetcode.com/problems/design-a-leaderboard/description/

use std::collections::BTreeMap;

#[allow(dead_code)]
struct Leaderboard {
    /// This also keeps track of the top K players since it's implicitly sorted
    record_map: BTreeMap<i32, i32>,
}

impl Leaderboard {
    #[allow(dead_code)]
    fn new() -> Self {
        Self {
            record_map: BTreeMap::new(),
        }
    }

    #[allow(dead_code)]
    fn add_score(&mut self, player_id: i32, score: i32) {
        if self.record_map.contains_key(&player_id) {
            // The player exists, just add the score
            self.record_map
                .insert(player_id, self.record_map.get(&player_id).unwrap() + score);
        } else {
            // Add the new player to the map
            self.record_map.insert(player_id, score);
        }
    }

    #[allow(dead_code)]
    fn top(&self, k: i32) -> i32 {
        let mut cur_vec: Vec<(i32, i32)> = self.record_map.iter().map(|(k, v)| (*k, *v)).collect();
        cur_vec.sort_by(|lhs, rhs| rhs.1.cmp(&lhs.1));
        // Iterate reversely for K
        let mut sum = 0;
        let mut i = 0;
        for (_, value) in &cur_vec {
            if i == k {
                break;
            }
            sum += value;
            i += 1;
        }

        sum
    }

    #[allow(dead_code)]
    fn reset(&mut self, player_id: i32) {
        // The player is ensured to exist in the board
        // Just set the score to 0
        self.record_map.insert(player_id, 0);
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- 题目来源：[力扣中文 #1244](https://leetcode.cn/problems/design-a-leaderboard/description/) · [LeetCode #1244](https://leetcode.com/problems/design-a-leaderboard/description/)。
