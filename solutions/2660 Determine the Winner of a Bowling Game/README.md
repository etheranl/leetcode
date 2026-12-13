# [2660. 保龄球游戏的获胜者 (Determine the Winner of a Bowling Game)](https://leetcode.cn/problems/determine-the-winner-of-a-bowling-game/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/determine-the-winner-of-a-bowling-game/description/) · [LeetCode 英文题面](https://leetcode.com/problems/determine-the-winner-of-a-bowling-game/description/) | 源码：[JavaScript](./2660%20Determine%20the%20Winner%20of%20a%20Bowling%20Game.js) · [Go](./2660%20Determine%20the%20Winner%20of%20a%20Bowling%20Game.go) · [Rust](./2660%20Determine%20the%20Winner%20of%20a%20Bowling%20Game.rs)

## 题目描述

<p>给你两个下标从 <strong>0</strong> 开始的整数数组 <code>player1</code> 和 <code>player2</code> ，分别表示玩家 1 和玩家 2 击中的瓶数。</p>

<p>保龄球比赛由 <code>n</code> 轮组成，每轮的瓶数恰好为 <code>10</code> 。</p>

<p>假设玩家在第 <code>i</code> 轮中击中&nbsp;<code>x<sub>i</sub></code> 个瓶子。玩家第 <code>i</code> 轮的价值为：</p>

<ul>
	<li>如果玩家在该轮的前两轮的任何一轮中击中了 <code>10</code> 个瓶子，则为 <code>2x<sub>i</sub></code> 。</li>
	<li>否则，为&nbsp;<code>x<sub>i</sub></code> 。</li>
</ul>

<p>玩家的得分是其 <code>n</code> 轮价值的总和。</p>

<p>返回</p>

<ul>
	<li>如果玩家 1 的得分高于玩家 2 的得分，则为 <code>1</code> ；</li>
	<li>如果玩家 2 的得分高于玩家 1 的得分，则为 <code>2</code> ；</li>
	<li>如果平局，则为 <code>0</code> 。</li>
</ul>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">player1 = [5,10,3,2], player2 = [6,5,7,3]</span></p>

<p><strong>输出：</strong><span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<p>玩家 1 的分数为 5 + 10 + 2*3 + 2*2 = 25。</p>

<p>玩家 2&nbsp;的分数为 6 + 5 + 7 + 3 = 21。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">player1 = [3,5,7,6], player2 = [8,10,10,2]</span></p>

<p><strong>输出：</strong><span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<p>玩家 1 的分数为 3 + 5 + 7 + 6 = 21。</p>

<p>玩家 2&nbsp;的分数为 8 + 10 + 2*10 + 2*2 = 42。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">player1 = [2,3], player2 = [4,1]</span></p>

<p><strong>输出：</strong><span class="example-io">0</span></p>

<p><strong>解释：</strong></p>

<p>玩家 1 的分数为&nbsp;2 + 3 = 5。</p>

<p>玩家 2 的分数为&nbsp;4 + 1 = 5。</p>
</div>

<p><strong class="example">示例 4：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">player1 = [1,1,1,10,10,10,10], player2 = [10,10,10,10,1,1,1]</span></p>

<p><strong>输出：</strong><span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<p>玩家 1 的分数为 1 + 1 + 1 + 10 + 2*10 + 2*10 + 2*10 = 73。</p>

<p>玩家 2 的分数为 is 10 + 2*10 + 2*10 + 2*10 + 2*1 + 2*1 + 1 = 75。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == player1.length == player2.length</code></li>
	<li><code>1 &lt;= n &lt;= 1000</code></li>
	<li><code>0 &lt;= player1[i], player2[i] &lt;= 10</code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 得分规则只看前两轮是否击倒 $10$ 瓶。两数组长度 $\le 1000$，按规则累加后比较大小即可，无需更复杂状态。

我们可以用一个函数 $f(\textit{arr})$ 计算出两个玩家的得分，分别记为 $a$ 和 $b$，然后根据 $a$ 和 $b$ 的大小关系返回答案即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组的长度。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> The score only depends on whether a $10$ occurred in the previous two turns. Lengths are at most $1000$, so we accumulate both scores by that rule and compare.

We can define a function $f(\textit{arr})$ to calculate the scores of the two players, denoted as $a$ and $b$, respectively, and then return the answer based on the relationship between $a$ and $b$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 player1 与 player2"]) --> A["调用计分函数 f 分别计算两人得分 a, b"]
    A --> B["遍历每轮得分检查前两轮 i-1 或 i-2 是否中 10"]
    B --> C{"前两轮有 10 瓶全倒?"}
    C -->|"是"| D["本轮按双倍 2 × arr[i] 累加"]
    C -->|"否"| E["本轮按原分 arr[i] 累加"]
    D --> F["比较总分 a 与 b 返回 1、2 或平局 0"]
    E --> F
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2660 Determine the Winner of a Bowling Game.js](./2660%20Determine%20the%20Winner%20of%20a%20Bowling%20Game.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/determine-the-winner-of-a-bowling-game/description/
 */

/**
 * @param {number[]} player1
 * @param {number[]} player2
 * @return {number}
 */
function isWinner(player1, player2) {
    const f = (arr)=>{
        let s = 0;
        for(let i = 0; i < arr.length; ++i){
            s += arr[i];
            if (i && arr[i - 1] === 10 || i > 1 && arr[i - 2] === 10) {
                s += arr[i];
            }
        }
        return s;
    };
    const a = f(player1);
    const b = f(player2);
    return a > b ? 1 : a < b ? 2 : 0;
}
```

### Go

> 源码：[2660 Determine the Winner of a Bowling Game.go](./2660%20Determine%20the%20Winner%20of%20a%20Bowling%20Game.go)

```go
// @desc see:https://leetcode.com/problems/determine-the-winner-of-a-bowling-game/description/

func isWinner(player1 []int, player2 []int) int {
	f := func(arr []int) int {
		s := 0
		for i, x := range arr {
			k := 1
			if (i > 0 && arr[i-1] == 10) || (i > 1 && arr[i-2] == 10) {
				k = 2
			}
			s += k * x
		}
		return s
	}
	a, b := f(player1), f(player2)
	if a > b {
		return 1
	}
	if b > a {
		return 2
	}
	return 0
}
```

### Rust

> 源码：[2660 Determine the Winner of a Bowling Game.rs](./2660%20Determine%20the%20Winner%20of%20a%20Bowling%20Game.rs)

```rust
// @desc see:https://leetcode.com/problems/determine-the-winner-of-a-bowling-game/description/

impl Solution {
    pub fn is_winner(player1: Vec<i32>, player2: Vec<i32>) -> i32 {
        let f = |arr: &Vec<i32>| -> i32 {
            let mut s = 0;
            for i in 0..arr.len() {
                let mut k = 1;
                if (i > 0 && arr[i - 1] == 10) || (i > 1 && arr[i - 2] == 10) {
                    k = 2;
                }
                s += k * arr[i];
            }
            s
        };

        let a = f(&player1);
        let b = f(&player2);
        if a > b {
            1
        } else if a < b {
            2
        } else {
            0
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2660](https://leetcode.cn/problems/determine-the-winner-of-a-bowling-game/description/) · [LeetCode #2660](https://leetcode.com/problems/determine-the-winner-of-a-bowling-game/description/)。
