# [3175. 找到连续赢 K 场比赛的第一位玩家 (Find The First Player to win K Games in a Row)](https://leetcode.cn/problems/find-the-first-player-to-win-k-games-in-a-row/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/find-the-first-player-to-win-k-games-in-a-row/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-the-first-player-to-win-k-games-in-a-row/description/) | 源码：[JavaScript](./3175%20Find%20The%20First%20Player%20to%20win%20K%20Games%20in%20a%20Row.js) · [Go](./3175%20Find%20The%20First%20Player%20to%20win%20K%20Games%20in%20a%20Row.go) · [Rust](./3175%20Find%20The%20First%20Player%20to%20win%20K%20Games%20in%20a%20Row.rs)

## 题目描述

<p>有&nbsp;<code>n</code>&nbsp;位玩家在进行比赛，玩家编号依次为&nbsp;<code>0</code>&nbsp;到&nbsp;<code>n - 1</code>&nbsp;。</p>

<p>给你一个长度为 <code>n</code>&nbsp;的整数数组&nbsp;<code>skills</code>&nbsp;和一个 <strong>正</strong>&nbsp;整数&nbsp;<code>k</code>&nbsp;，其中&nbsp;<code>skills[i]</code>&nbsp;是第 <code>i</code>&nbsp;位玩家的技能等级。<code>skills</code>&nbsp;中所有整数 <strong>互不相同</strong>&nbsp;。</p>

<p>所有玩家从编号 <code>0</code>&nbsp;到 <code>n - 1</code>&nbsp;排成一列。</p>

<p>比赛进行方式如下：</p>

<ul>
	<li>队列中最前面两名玩家进行一场比赛，技能等级 <strong>更高</strong>&nbsp;的玩家胜出。</li>
	<li>比赛后，获胜者保持在队列的开头，而失败者排到队列的末尾。</li>
</ul>

<p>这个比赛的赢家是 <strong>第一位连续</strong>&nbsp;赢下&nbsp;<code>k</code>&nbsp;场比赛的玩家。</p>

<p>请你返回这个比赛的赢家编号。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>skills = [4,2,6,3,9], k = 2</span></p>

<p><b>输出：</b>2</p>

<p><strong>解释：</strong></p>

<p>一开始，队列里的玩家为&nbsp;<code>[0,1,2,3,4]</code>&nbsp;。比赛过程如下：</p>

<ul>
	<li>玩家 0 和 1 进行一场比赛，玩家 0 的技能等级高于玩家 1 ，玩家 0 胜出，队列变为&nbsp;<code>[0,2,3,4,1]</code>&nbsp;。</li>
	<li>玩家 0 和 2 进行一场比赛，玩家 2 的技能等级高于玩家 0 ，玩家 2 胜出，队列变为&nbsp;<code>[2,3,4,1,0]</code>&nbsp;。</li>
	<li>玩家 2 和 3 进行一场比赛，玩家 2 的技能等级高于玩家 3 ，玩家 2 胜出，队列变为&nbsp;<code>[2,4,1,0,3]</code>&nbsp;。</li>
</ul>

<p>玩家 2 连续赢了&nbsp;<code>k = 2</code>&nbsp;场比赛，所以赢家是玩家 2 。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>skills = [2,5,4], k = 3</span></p>

<p><b>输出：</b>1</p>

<p><strong>解释：</strong></p>

<p>一开始，队列里的玩家为&nbsp;<code>[0,1,2]</code>&nbsp;。比赛过程如下：</p>

<ul>
	<li>玩家 0 和 1 进行一场比赛，玩家 1 的技能等级高于玩家 0 ，玩家 1 胜出，队列变为&nbsp;<code>[1,2,0]</code>&nbsp;。</li>
	<li>玩家 1&nbsp;和 2&nbsp;进行一场比赛，玩家 1 的技能等级高于玩家 2&nbsp;，玩家 1 胜出，队列变为&nbsp;<code>[1,0,2]</code>&nbsp;。</li>
	<li>玩家 1&nbsp;和 0&nbsp;进行一场比赛，玩家 1 的技能等级高于玩家 0&nbsp;，玩家 1 胜出，队列变为&nbsp;<code>[1,2,0]</code>&nbsp;。</li>
</ul>

<p>玩家 1 连续赢了&nbsp;<code>k = 3</code>&nbsp;场比赛，所以赢家是玩家 1 。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == skills.length</code></li>
	<li><code>2 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= k &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= skills[i] &lt;= 10<sup>6</sup></code></li>
	<li><code>skills</code>&nbsp;中的整数互不相同。</li>
</ul>

## 解题思路（中文）

### 方法一：脑筋急转弯

> **思考**
>
> 队列头部两人比技能，败者到队尾，胜者留下。若真模拟队列， $k$ 很大时轮数可达 $O(n+k)$。
>
> 败者永远排到未出现的更强者之后，连续胜场一旦达到 $n-1$ 即当前人已是全局最大，不会再输。故 $k$ 可先与 $n-1$ 取小。
>
> 维护当前胜者下标 $i$ 与连胜 $\textit{cnt}$，遇更强者更换并重置。 $\textit{cnt}$ 到达 $k$ 或扫完数组即停。

我们注意到，每次会比较数组的前两个元素，不管结果怎么样，下一次的比较，一定是轮到了数组中的下一个元素和当前的胜者进行比较。因此，如果循环了 $n-1$ 次，那么最后的胜者一定是数组中的最大元素。否则，如果某个元素连续胜出了 $k$ 次，那么这个元素就是最后的胜者。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组的长度。

相似题目：

- [1535. 找到数组中的赢家](https://github.com/doocs/leetcode/blob/main/solution/1500-1599/1535.Find%20the%20Winner%20of%20an%20Array%20Game/README.md)

## Solution Explanation (English)

### Solution 1: Quick Thinking

> **Thinking**
>
> The front two players compare and the loser goes to the tail. A literal queue can run $O(n+k)$ steps when $k$ is huge.
>
> A loser never returns before a yet-unseen stronger player. After $n-1$ consecutive wins the current player is the global maximum, so $k$ may be capped at $n-1$.
>
> Keep the champion index $i$ and a streak $\textit{cnt}$, resetting on a stronger opponent. Stop when $\textit{cnt}=k$ or the array ends.

We notice that each time the first two elements of the array are compared, regardless of the result, the next comparison will always be between the next element in the array and the current winner. Therefore, if we have looped $n-1$ times, the final winner must be the maximum element in the array. Otherwise, if an element has won consecutively $k$ times, then this element is the final winner.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array.

Similar problems:

- [1535. Find the Winner of an Array Game](https://github.com/doocs/leetcode/blob/main/solution/1500-1599/1535.Find%20the%20Winner%20of%20an%20Array%20Game/README_EN.md)

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 skills 与 k"]) --> A["令 k = min(k, n - 1), 擂主 i=0, cnt=0"]
    A --> B["从 j = 1 遍历其余玩家"]
    B --> C{"skills[i] 小于 skills[j]?"}
    C -->|"是"| D["易主 i = j 且 cnt = 1"]
    C -->|"否"| E["连胜 cnt += 1"]
    D --> F{"cnt = k?"}
    E --> F
    F -->|"是"| Z(["提前返回擂主下标 i"])
    F -->|"否"| B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3175 Find The First Player to win K Games in a Row.js](./3175%20Find%20The%20First%20Player%20to%20win%20K%20Games%20in%20a%20Row.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-the-first-player-to-win-k-games-in-a-row/description/
 */

/**
 * @param {number[]} skills
 * @param {number} k
 * @return {number}
 */
function findWinningPlayer(skills, k) {
    const n = skills.length;
    k = Math.min(k, n - 1);
    let [i, cnt] = [
        0,
        0
    ];
    for(let j = 1; j < n; ++j){
        if (skills[i] < skills[j]) {
            i = j;
            cnt = 1;
        } else {
            ++cnt;
        }
        if (cnt === k) {
            break;
        }
    }
    return i;
}
```

### Go

> 源码：[3175 Find The First Player to win K Games in a Row.go](./3175%20Find%20The%20First%20Player%20to%20win%20K%20Games%20in%20a%20Row.go)

```go
// @desc see:https://leetcode.com/problems/find-the-first-player-to-win-k-games-in-a-row/description/

func findWinningPlayer(skills []int, k int) int {
	n := len(skills)
	k = min(k, n-1)
	i, cnt := 0, 0
	for j := 1; j < n; j++ {
		if skills[i] < skills[j] {
			i = j
			cnt = 1
		} else {
			cnt++
		}
		if cnt == k {
			break
		}
	}
	return i
}
```

### Rust

> 源码：[3175 Find The First Player to win K Games in a Row.rs](./3175%20Find%20The%20First%20Player%20to%20win%20K%20Games%20in%20a%20Row.rs)

```rust
// @desc see:https://leetcode.com/problems/find-the-first-player-to-win-k-games-in-a-row/description/

impl Solution {
    pub fn find_winning_player(skills: Vec<i32>, k: i32) -> i32 {
        let skills = skills.into_iter().map(i32::cast_unsigned).collect::<Vec<_>>();
        let mut iter = skills.iter().copied();
        let k = k.cast_unsigned();
        let mut best_index = 0;
        let mut best_skill = iter.next().unwrap();
        let mut best_wins = 0;

        for (index, skill) in (1..).zip(iter) {
            if skill > best_skill {
                best_index = index;
                best_skill = skill;
                best_wins = 1;
            } else {
                best_wins += 1;
            }

            if best_wins >= k {
                break;
            }
        }

        best_index
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3175](https://leetcode.cn/problems/find-the-first-player-to-win-k-games-in-a-row/description/) · [LeetCode #3175](https://leetcode.com/problems/find-the-first-player-to-win-k-games-in-a-row/description/)。
