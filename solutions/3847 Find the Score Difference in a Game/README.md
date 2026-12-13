# [3847. 计算比赛分数差 (Find the Score Difference in a Game)](https://leetcode.cn/problems/find-the-score-difference-in-a-game/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/find-the-score-difference-in-a-game/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-the-score-difference-in-a-game/description/) | 源码：[JavaScript](./3847%20Find%20the%20Score%20Difference%20in%20a%20Game.js) · [Go](./3847%20Find%20the%20Score%20Difference%20in%20a%20Game.go) · [Rust](./3847%20Find%20the%20Score%20Difference%20in%20a%20Game.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code>，其中 <code>nums[i]</code> 表示在第 <code>i</code>&nbsp;场比赛中获得的分数。</p>

<p><strong>恰好 </strong>有两位玩家。初始时，第一位玩家为<strong>&nbsp;主动玩家</strong>，第二位玩家为&nbsp;<strong>被动玩家</strong>。</p>

<p><strong>按顺序</strong>&nbsp;将下述规则应用于每场比赛 <code>i</code>：</p>

<ul>
	<li>如果 <code>nums[i]</code> 是奇数，主动玩家和被动玩家互换角色。</li>
	<li>在每第 6 场比赛（即比赛索引为 <code>5, 11, 17, ...</code> 的比赛中），主动玩家和被动玩家互换角色。</li>
	<li>主动玩家参与第 <code>i</code>&nbsp;场比赛，并获得 <code>nums[i]</code> 分。</li>
</ul>

<p>返回<strong>&nbsp;分数差</strong>，即第一位玩家的&nbsp;<strong>总分&nbsp;</strong>减去第二位玩家的&nbsp;<strong>总分&nbsp;</strong>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,2,3]</span></p>

<p><strong>输出：</strong> <span class="example-io">0</span></p>

<p><strong>解释：</strong>​​​​​​​</p>

<ul>
	<li>第 0 场比赛：分数为奇数，第二位玩家成为主动玩家，获得 <code>nums[0] = 1</code> 分。</li>
	<li>第 1 场比赛：没有交换角色。第二位玩家获得 <code>nums[1] = 2</code> 分。</li>
	<li>第 2 场比赛：分数为奇数，第一位玩家成为主动玩家，获得 <code>nums[2] = 3</code> 分。</li>
	<li>分数差为 <code>3 - 3 = 0</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [2,4,2,1,2,1]</span></p>

<p><strong>输出：</strong> <span class="example-io">4</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>第 0 到第 2 场比赛：第一位玩家获得 <code>2 + 4 + 2 = 8</code> 分。</li>
	<li>第 3 场比赛：分数为奇数，第二位玩家成为主动玩家，获得 <code>nums[3] = 1</code> 分。</li>
	<li>第 4 场比赛：第二位玩家获得 <code>nums[4] = 2</code> 分。</li>
	<li>第 5 场比赛：分数为奇数，玩家互换角色。由于这是第 6 场比赛，玩家再次互换角色。第二位玩家获得 <code>nums[5] = 1</code> 分。</li>
	<li>分数差为 <code>8 - 4 = 4</code>。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1]</span></p>

<p><strong>输出：</strong> <span class="example-io">-1</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>第 0 场比赛：分数为奇数，第二位玩家成为主动玩家，获得 <code>nums[0] = 1</code> 分。</li>
	<li>分数差为 <code>0 - 1 = -1</code>。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 1000</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 主动玩家得分，奇数分或每第 $6$ 场会交换角色。求第一位减第二位的总分差。 $n \le 1000$，按规则模拟。
>
> 差可用符号 $k=\pm 1$ 表示当前主动方属于第一位或第二位，把分数乘 $k$ 累加。
>
> 先按奇数翻转 $k$，再按 $i \bmod 6=5$ 翻转，然后计入 $k \cdot x$。
>
> 顺序与题目「先判奇数、再判第 $6$ 场、最后得分」一致。

我们用一个变量 $k$ 来表示当前玩家的角色，初始时 $k = 1$，当 $k = 1$ 时表示第一位玩家是主动玩家，当 $k = -1$ 时表示第二位玩家是主动玩家。对于每场比赛，我们根据题目描述更新 $k$ 的值，并将当前比赛的分数乘以 $k$ 加到答案中。最后返回答案即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> The active player scores; an odd value or every sixth game swaps roles. We want the first player's score minus the second's. $n \le 1000$, so we simulate.
>
> A sign $k=\pm 1$ records whether the first player is currently active; we add $k$ times the points.
>
> Flip $k$ on an odd value, flip again when $i \bmod 6=5$, then accumulate $k \cdot x$.
>
> That order matches the statement: odd check, sixth-game check, then score.

We use a variable $k$ to represent the role of the current player. Initially $k = 1$, when $k = 1$ it means the first player is the active player, and when $k = -1$ it means the second player is the active player. For each game, we update the value of $k$ according to the problem description, and add the score of the current game multiplied by $k$ to the answer. Finally, we return the answer.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入各场得分数组 nums"]) --> A["初始化分差 ans = 0 与当前角色符号 k = 1"]
    A --> B["按顺序遍历第 i 场得分 x"]
    B --> C{"x 为奇数?"}
    C -->|"是"| D["翻转角色 k = -k"]
    C -->|"否"| E{"i % 6 == 5?"}
    D --> E
    E -->|"是"| F["翻转角色 k = -k"]
    E -->|"否"| G["累加分差 ans += k * x"]
    F --> G
    G --> B
    B -->|"比赛结束"| Z(["返回总分差 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3847 Find the Score Difference in a Game.js](./3847%20Find%20the%20Score%20Difference%20in%20a%20Game.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-the-score-difference-in-a-game/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function scoreDifference(nums) {
    let ans = 0;
    let k = 1;
    nums.forEach((x, i)=>{
        if (x % 2 !== 0) {
            k = -k;
        }
        if (i % 6 === 5) {
            k = -k;
        }
        ans += k * x;
    });
    return ans;
}
```

### Go

> 源码：[3847 Find the Score Difference in a Game.go](./3847%20Find%20the%20Score%20Difference%20in%20a%20Game.go)

```go
// @desc see:https://leetcode.com/problems/find-the-score-difference-in-a-game/description/

func scoreDifference(nums []int) int {
	ans := 0
	k := 1
	for i, x := range nums {
		if x%2 != 0 {
			k = -k
		}
		if i%6 == 5 {
			k = -k
		}
		ans += k * x
	}
	return ans
}
```

### Rust

> 源码：[3847 Find the Score Difference in a Game.rs](./3847%20Find%20the%20Score%20Difference%20in%20a%20Game.rs)

```rust
// @desc see:https://leetcode.com/problems/find-the-score-difference-in-a-game/description/

impl Solution {
    pub fn score_difference(nums: Vec<i32>) -> i32 {
        let mut diff = 0;
        let mut second_player_active = false;
        let (chunks, rest) = nums.as_chunks::<6>();
        for chunk in chunks {
            let (&last, left) = chunk.split_last().unwrap();

            for &value in left {
                if value & 1 != 0 {
                    second_player_active = !second_player_active;
                }

                if second_player_active {
                    diff -= value;
                } else {
                    diff += value;
                }
            }

            if last & 1 == 0 {
                second_player_active = !second_player_active;
            }

            if second_player_active {
                diff -= last;
            } else {
                diff += last;
            }
        }

        for value in rest {
            if value & 1 != 0 {
                second_player_active = !second_player_active;
            }

            if second_player_active {
                diff -= value;
            } else {
                diff += value;
            }
        }

        diff
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3847](https://leetcode.cn/problems/find-the-score-difference-in-a-game/description/) · [LeetCode #3847](https://leetcode.com/problems/find-the-score-difference-in-a-game/description/)。
