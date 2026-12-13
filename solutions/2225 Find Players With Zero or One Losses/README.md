# [2225. 找出输掉零场或一场比赛的玩家 (Find Players With Zero or One Losses)](https://leetcode.cn/problems/find-players-with-zero-or-one-losses/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`计数`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/find-players-with-zero-or-one-losses/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-players-with-zero-or-one-losses/description/) | 源码：[JavaScript](./2225%20Find%20Players%20With%20Zero%20or%20One%20Losses.js) · [Go](./2225%20Find%20Players%20With%20Zero%20or%20One%20Losses.go) · [Rust](./2225%20Find%20Players%20With%20Zero%20or%20One%20Losses.rs)

## 题目描述

<p>给你一个整数数组 <code>matches</code> 其中 <code>matches[i] = [winner<sub>i</sub>, loser<sub>i</sub>]</code> 表示在一场比赛中 <code>winner<sub>i</sub></code> 击败了 <code>loser<sub>i</sub></code> 。</p>

<p>返回一个长度为 2 的列表<em> </em><code>answer</code> ：</p>

<ul>
	<li><code>answer[0]</code> 是所有 <strong>没有</strong> 输掉任何比赛的玩家列表。</li>
	<li><code>answer[1]</code> 是所有恰好输掉 <strong>一场</strong> 比赛的玩家列表。</li>
</ul>

<p>两个列表中的值都应该按 <strong>递增</strong> 顺序返回。</p>

<p><strong>注意：</strong></p>

<ul>
	<li>只考虑那些参与 <strong>至少一场</strong> 比赛的玩家。</li>
	<li>生成的测试用例保证 <strong>不存在</strong> 两场比赛结果 <strong>相同</strong> 。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>matches = [[1,3],[2,3],[3,6],[5,6],[5,7],[4,5],[4,8],[4,9],[10,4],[10,9]]
<strong>输出：</strong>[[1,2,10],[4,5,7,8]]
<strong>解释：</strong>
玩家 1、2 和 10 都没有输掉任何比赛。
玩家 4、5、7 和 8 每个都输掉一场比赛。
玩家 3、6 和 9 每个都输掉两场比赛。
因此，answer[0] = [1,2,10] 和 answer[1] = [4,5,7,8] 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>matches = [[2,3],[1,3],[5,4],[6,4]]
<strong>输出：</strong>[[1,2,5,6],[]]
<strong>解释：</strong>
玩家 1、2、5 和 6 都没有输掉任何比赛。
玩家 3 和 4 每个都输掉两场比赛。
因此，answer[0] = [1,2,5,6] 和 answer[1] = [] 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= matches.length &lt;= 10<sup>5</sup></code></li>
	<li><code>matches[i].length == 2</code></li>
	<li><code>1 &lt;= winner<sub>i</sub>, loser<sub>i</sub> &lt;= 10<sup>5</sup></code></li>
	<li><code>winner<sub>i</sub> != loser<sub>i</sub></code></li>
	<li>所有 <code>matches[i]</code> <strong>互不相同</strong></li>
</ul>

## 解题思路（中文）

### 方法一：哈希表 + 排序

> **思考**
>
> 要列出从未输过、以及恰好输过一场的选手，并各自升序。比赛场次达 $10^5$，选手编号也达 $10^5$，不宜开稠密数组再扫完全部编号。只关心出现过的人，输场次数是唯一需要累计的量。
>
> 哈希表 $\textit{cnt}$ 记下每人的败场：胜者若尚未出现则置 $0$，败者加一。再按编号排序后，把败场为 $0$ 或 $1$ 的人分别放入两个列表。排序决定时间 $O(n \log n)$。

我们用一个哈希表 $\textit{cnt}$ 记录每个玩家输掉的比赛场次。

然后遍历哈希表，将输掉 $0$ 场比赛的玩家放入 $\textit{ans}[0]$，将输掉 $1$ 场比赛的玩家放入 $\textit{ans}[1]$。

最后将 $\textit{ans}[0]$ 和 $\textit{ans}[1]$ 按照升序排序，返回结果。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 为比赛场次数。

## Solution Explanation (English)

### Solution 1: Hash Table + Sorting

> **Thinking**
>
> We must list players who never lost and those who lost exactly once, each in increasing order. There are up to $10^5$ matches, so scanning every possible id is wasteful. Only players who appear matter, and the only statistic is the loss count.
>
> A hash map $\textit{cnt}$ stores losses: a winner is inserted with $0$ if new, a loser is incremented. After sorting by id, players with $0$ or $1$ loss go into the two answer lists.

We use a hash table $\textit{cnt}$ to record the number of matches each player has lost.

Then we traverse the hash table, put the players who lost 0 matches into `ans[0]`, and put the players who lost 1 match into `ans[1]`.

Finally, we sort `ans[0]` and `ans[1]` in ascending order and return the result.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the number of matches.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入比赛结果 matches"]) --> A["初始化败场哈希表 cnt"]
    A --> B["遍历 [winner, loser]，胜者若未记录则置 0，败者败场加 1"]
    B --> C["遍历 cnt，将 0 败与 1 败选手分别存入 ans[0]、ans[1]"]
    C --> D["对两个结果列表分别升序排序"]
    D --> Z(["返回 [零败列表, 一败列表]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2225 Find Players With Zero or One Losses.js](./2225%20Find%20Players%20With%20Zero%20or%20One%20Losses.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-players-with-zero-or-one-losses/description/
 */

/**
 * @param {number[][]} matches
 * @return {number[][]}
 */
var findWinners = function (matches) {
    const cnt = new Map();
    for (const [winner, loser] of matches) {
        if (!cnt.has(winner)) {
            cnt.set(winner, 0);
        }
        cnt.set(loser, (cnt.get(loser) || 0) + 1);
    }
    const ans = [[], []];
    for (const [x, v] of cnt) {
        if (v < 2) {
            ans[v].push(x);
        }
    }
    ans[0].sort((a, b) => a - b);
    ans[1].sort((a, b) => a - b);
    return ans;
};
```

### Go

> 源码：[2225 Find Players With Zero or One Losses.go](./2225%20Find%20Players%20With%20Zero%20or%20One%20Losses.go)

```go
// @desc see:https://leetcode.com/problems/find-players-with-zero-or-one-losses/description/

func findWinners(matches [][]int) [][]int {
	cnt := map[int]int{}
	for _, e := range matches {
		if _, ok := cnt[e[0]]; !ok {
			cnt[e[0]] = 0
		}
		cnt[e[1]]++
	}
	ans := make([][]int, 2)
	for x, v := range cnt {
		if v < 2 {
			ans[v] = append(ans[v], x)
		}
	}
	sort.Ints(ans[0])
	sort.Ints(ans[1])
	return ans
}
```

### Rust

> 源码：[2225 Find Players With Zero or One Losses.rs](./2225%20Find%20Players%20With%20Zero%20or%20One%20Losses.rs)

```rust
// @desc see:https://leetcode.com/problems/find-players-with-zero-or-one-losses/description/

use std::collections::hash_map::Entry;
use std::collections::{HashMap, HashSet};

impl Solution {
    pub fn find_winners(matches: Vec<Vec<i32>>) -> Vec<Vec<i32>> {
        let mut states = HashMap::new();
        let mut all_players = HashSet::new();

        for match_ in matches {
            let [winner, loser] = match_.try_into().ok().unwrap();
            let (winner, loser) = (winner.cast_unsigned(), loser.cast_unsigned());

            all_players.extend([winner, loser]);

            match states.entry(loser) {
                Entry::Occupied(entry) => *entry.into_mut() = true,
                Entry::Vacant(entry) => {
                    entry.insert(false);
                }
            }
        }

        let mut all_players = all_players.into_iter().collect::<Box<_>>();

        all_players.sort_unstable();

        let mut no_loses = Vec::new();
        let mut one_loses = Vec::new();

        for &player in &*all_players {
            match states.get(&player) {
                None => no_loses.push(player as i32),
                Some(false) => one_loses.push(player as i32),
                Some(true) => {}
            }
        }

        vec![no_loses, one_loses]
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2225](https://leetcode.cn/problems/find-players-with-zero-or-one-losses/description/) · [LeetCode #2225](https://leetcode.com/problems/find-players-with-zero-or-one-losses/description/)。
