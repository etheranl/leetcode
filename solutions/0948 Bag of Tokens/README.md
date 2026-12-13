# [948. 令牌放置 (Bag of Tokens)](https://leetcode.cn/problems/bag-of-tokens/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`双指针`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/bag-of-tokens/description/) · [LeetCode 英文题面](https://leetcode.com/problems/bag-of-tokens/description/) | 源码：[JavaScript](./948%20Bag%20of%20Tokens.js) · [Go](./948%20Bag%20of%20Tokens.go) · [Rust](./948%20Bag%20of%20Tokens.rs)

## 题目描述

<p>你的初始 <strong>能量</strong> 为 <code>power</code>，初始 <strong>分数</strong> 为&nbsp;<code>0</code>，只有一包令牌以整数数组&nbsp;<code>tokens</code>&nbsp;给出。其中 <code>tokens[i]</code> 是第 <code>i</code> 个令牌的值（下标从 0 开始）。</p>

<p>你的目标是通过有策略地使用这些令牌以&nbsp;<strong>最大化</strong>&nbsp;总 <strong>分数</strong>。在一次行动中，你可以用两种方式中的一种来使用一个&nbsp;<strong>未被使用的</strong> 令牌（但不是对同一个令牌使用两种方式）：</p>

<ul>
	<li><strong>朝上</strong>：如果你当前&nbsp;<strong>至少</strong> 有&nbsp;<code>tokens[i]</code>&nbsp;点 <strong>能量</strong> ，可以使用令牌 <code>i</code> ，失去&nbsp;<code>tokens[i]</code>&nbsp;点 <strong>能量</strong> ，并得到&nbsp;<code>1</code>&nbsp;<strong>分</strong> 。</li>
	<li><strong>朝下</strong>：如果你当前至少有&nbsp;<code>1</code>&nbsp;<strong>分 </strong>，可以使用令牌 <code>i</code> ，获得&nbsp;<code>tokens[i]</code> 点 <strong>能量</strong> ，并失去&nbsp;<code>1</code>&nbsp;<strong>分</strong> 。</li>
</ul>

<p>在使用 <strong>任意</strong> 数量的令牌后，返回我们可以得到的最大 <strong>分数</strong> 。</p>

<p>&nbsp;</p>

<ol>
</ol>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>tokens = [100], power = 50
<strong>输出：</strong>0
<strong>解释：</strong>因为你的初始分数为 <code>0</code>，无法使令牌朝下。你也不能使令牌朝上因为你的能量（<code>50</code>）比 <code>tokens[0]</code>&nbsp;少（<code>100</code>）。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>tokens = [200,100], power = 150
<strong>输出：</strong>1
<strong>解释：</strong>使令牌 1 正面朝上，能量变为 50，分数变为 1 。
不必使用令牌 0，因为你无法使用它来提高分数。可得到的最大分数是 <code>1</code>。</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>tokens = [100,200,300,400], power = 200
<strong>输出：</strong>2
<strong>解释：</strong>按下面顺序使用令牌可以得到 2 分：
1. 令牌 0 (<code>100</code>)正面朝上，能量变为 <code>100</code> ，分数变为 <code>1</code>
2. 令牌 3 (<code>400</code>)正面朝下，能量变为 <code>500</code> ，分数变为 <code>0</code>
3. 令牌 1 (<code>200</code>)正面朝上，能量变为 <code>300</code> ，分数变为 <code>1</code>
4. 令牌 2 (<code>300</code>)正面朝上，能量变为 <code>0</code> ，分数变为 <code>2</code>

可得的最大分数是 2。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>0 &lt;= tokens.length &lt;= 1000</code></li>
	<li><code>0 &lt;= tokens[i],&nbsp;power &lt; 10<sup>4</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心 + 排序 + 双指针

> **思考**
>
> 小令牌换分、大令牌换能量，求过程中分数最大值。应花最少能量换分、在必要时用分换回最多能量。排序后左指针买最便宜的，能量不够且仍有分时右指针卖掉最贵的，并持续记录分数峰值。

令牌的使用方法有两种，一种是消耗能量得到分数，一种是消耗分数得到能量。显然，我们应该消耗尽可能少的能量来得到尽可能多的分数。

因此，我们可以将令牌按照消耗能量的多少进行排序，然后使用双指针，一个指针从左向右遍历，一个指针从右向左遍历，每次遍历都尽可能地消耗能量得到分数，然后更新最大分数。如果当前能量不足以消耗当前令牌，那么我们就尝试使用分数来消耗当前令牌，如果分数不足以消耗当前令牌，那么我们就停止遍历。

时间复杂度 $O(n \log n)$，空间复杂度 $O(\log n)$。其中 $n$ 是令牌的数量。

## Solution Explanation (English)

### Solution 1: Greedy + Sorting + Two Pointers

> **Thinking**
>
> Cheap tokens buy score, expensive tokens buy energy; we want the peak score. Spend the least energy for a point, and when needed cash a point for the most energy. After sorting, the left pointer buys the cheapest, and if power is short but score remains, the right pointer sells the dearest, tracking the maximum score.

There are two ways to use tokens: one is to consume energy to gain points, and the other is to consume points to gain energy. Obviously, we should consume as little energy as possible to gain as many points as possible.

Therefore, we can sort the tokens by the amount of energy they consume, and then use two pointers: one moving from left to right and the other from right to left. In each iteration, we try to consume energy to gain points as much as possible, and then update the maximum score. If the current energy is not enough to consume the current token, we try to consume the current token using points. If the points are not enough to consume the current token, we stop the iteration.

The time complexity is $O(n \log n)$, and the space complexity is $O(\log n)$, where $n$ is the number of tokens.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 tokens 与初始能量 power"]) --> A["升序排序 tokens, 初始化左右指针 i=0, j=n-1"]
    A --> B{"i ≤ j?"}
    B -->|"否"| Z(["返回记录的峰值分数 ans"])
    B -->|"是"| C{"power ≥ tokens[i]?"}
    C -->|"是"| D["耗能买分: power -= tokens[i++], score++ 更新 ans"]
    C -->|"否"| E{"score ≥ 1?"}
    E -->|"是"| F["卖分换能: power += tokens[j--], score--"]
    E -->|"否"| Z
    D --> B
    F --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[948 Bag of Tokens.js](./948%20Bag%20of%20Tokens.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/bag-of-tokens/description/
 */

/**
 * @param {number[]} tokens
 * @param {number} power
 * @return {number}
 */
function bagOfTokensScore(tokens, power) {
    tokens.sort((a, b)=>a - b);
    let [i, j] = [
        0,
        tokens.length - 1
    ];
    let [ans, score] = [
        0,
        0
    ];
    while(i <= j){
        if (power >= tokens[i]) {
            power -= tokens[i++];
            ans = Math.max(ans, ++score);
        } else if (score) {
            power += tokens[j--];
            score--;
        } else {
            break;
        }
    }
    return ans;
}
```

### Go

> 源码：[948 Bag of Tokens.go](./948%20Bag%20of%20Tokens.go)

```go
// @desc see:https://leetcode.com/problems/bag-of-tokens/description/

func bagOfTokensScore(tokens []int, power int) (ans int) {
	sort.Ints(tokens)
	i, j := 0, len(tokens)-1
	score := 0
	for i <= j {
		if power >= tokens[i] {
			power -= tokens[i]
			i++
			score++
			ans = max(ans, score)
		} else if score > 0 {
			power += tokens[j]
			j--
			score--
		} else {
			break
		}
	}
	return
}
```

### Rust

> 源码：[948 Bag of Tokens.rs](./948%20Bag%20of%20Tokens.rs)

```rust
// @desc see:https://leetcode.com/problems/bag-of-tokens/description/

impl Solution {
    pub fn bag_of_tokens_score(tokens: Vec<i32>, power: i32) -> i32 {
        let mut tokens = tokens;
        let mut power = power.cast_unsigned();

        tokens.sort_unstable();

        let mut iter = tokens.into_iter();
        let mut score = 0_u32;

        while let Some(left_value) = iter.next() {
            if let Some(next_power) = power.checked_sub(left_value.cast_unsigned()) {
                power = next_power;
                score += 1;
            } else if score != 0 {
                if let Some(right_value) = iter.next_back() {
                    power += (right_value - left_value).cast_unsigned();
                } else {
                    break;
                }
            } else {
                break;
            }
        }

        score as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #948](https://leetcode.cn/problems/bag-of-tokens/description/) · [LeetCode #948](https://leetcode.com/problems/bag-of-tokens/description/)。
