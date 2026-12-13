# [2214. 通关游戏所需的最低生命值 (Minimum Health to Beat Game) 🔒](https://leetcode.cn/problems/minimum-health-to-beat-game/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-health-to-beat-game/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-health-to-beat-game/description/) | 源码：[JavaScript](./2214%20Minimum%20Health%20to%20Beat%20Game.js) · [Go](./2214%20Minimum%20Health%20to%20Beat%20Game.go) · [Rust](./2214%20Minimum%20Health%20to%20Beat%20Game.rs)

## 题目描述

<p>你正在玩一个有 <code>n</code> 个关卡的游戏，从 <code>0</code> 到 <code>n - 1</code>。给你一个&nbsp;<strong>下标从 0&nbsp;开始&nbsp;</strong>的整数数组 <code>damage</code>，其中 <code>damage[i]</code> 是你完成第 <code>i</code> 个关卡所损失的生命值。</p>

<p>你也会得到一个整数 <code>armor</code>。你最多只能在&nbsp;<strong>任何&nbsp;</strong>关卡使用&nbsp;<strong>一次&nbsp;</strong>护甲技能，这将保护你免受 <strong>最多</strong>&nbsp;<code>armor</code> 伤害。</p>

<p>你必须按顺序完成关卡，并且你的生命值必须一直&nbsp;<strong>大于</strong> <code>0</code> 才能通关。</p>

<p>返回<em>你开始通关所需的最低生命值。</em></p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入:</strong> damage = [2,7,4,3], armor = 4
<strong>输出:</strong> 13
<strong>解释:</strong> 从 13 生命值开始通关游戏的最佳方法是:
第 1 回合，受到 2 点伤害。你还有 13 - 2 = 11 生命值。
第 2 回合，受到 7 点伤害。你还有 11 - 7 = 4 生命值。
第 3 回合，使用你的护甲保护你免受 4 点伤害。你有 4 - 0 = 4 生命值。
第 4 回合，受到 3 点伤害。你还有 4 - 3 = 1 生命值。
注意，13 是你开始时通关游戏所需的最低生命值。
</pre>

<p><strong>示例 2:</strong></p>

<pre>
<strong>输入:</strong> damage = [2,5,3,4], armor = 7
<strong>输出:</strong> 10
<strong>解释:</strong> 从 10 生命值开始通关游戏的最佳方法是:
第 1 回合，受到 2 点伤害。你还有 10 - 2 = 8 生命值。
第 2 回合，使用护甲保护自己免受 5 点伤害。你还有 8 - 0 = 8 生命值。
第 3 回合，受到 3 点伤害。你还有 8 - 3 = 5 生命值。
第 4 回合，受到 4 点伤害。你还有 5 - 4 = 1 生命值。
注意，10 是你开始通关所需的最低生命值。
</pre>

<p><strong>示例 3:</strong></p>

<pre>
<strong>输入:</strong> damage = [3,3,3], armor = 0
<strong>输出:</strong> 10
<strong>解释:</strong> 从 10 生命值开始通关游戏的最佳方法是:
第 1 回合，受到 2 点伤害。你还有 10 - 3 = 7 生命值。
第 2 回合，受到 3 点伤害。你还有 7 - 3 = 4 生命值。
第 3 回合， 受到 3 点伤害。你还有 4 - 3 = 1 生命值。
注意你没有使用护甲技能。</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>n == damage.length</code></li>
	<li><code>1 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= damage[i] &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= armor &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心

> **思考**
>
> 按顺序承受全部伤害，生命必须在每一回合后仍为正；护甲只能用在一回合，把该回合伤害变为 $\max(0, d-\textit{armor})$。若枚举护甲用在哪一回合，需要 $O(n)$ 次前缀比较， $n$ 可以接受，但结论可以一次求出。
>
> 不使用护甲时，所需生命为全部伤害之和再加 $1$。护甲能减免的量不超过自身耐久，也不超过该回合伤害，因此减免上限是 $\min(\max(\textit{damage}), \textit{armor})$。把它用在伤害最大的那一回合，即可少准备这么多生命。

我们可以贪心地选择在伤害值最大的回合中使用一次护甲技能，假设伤害值最大为 $mx$，那么我们可以免受 $\min(mx, \textit{armor})$ 的伤害，因此我们需要的最小生命值为 $\sum(\textit{damage}) - \min(mx, \textit{armor}) + 1$。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为数组 $\textit{damage}$ 的长度。

## Solution Explanation (English)

### Solution 1: Greedy

> **Thinking**
>
> Damage is taken in order and health must stay positive after every round. Armor may be used once, replacing that round's damage with $\max(0, d-\textit{armor})$. Trying every round is $O(n)$ and would pass, but the choice collapses to one comparison.
>
> Without armor the needed health is the total damage plus one. Armor never blocks more than its own value or the damage of the chosen round, so the saving is $\min(\max(\textit{damage}), \textit{armor})$. Apply it on the heaviest hit.

We can greedily choose to use the armor skill in the round with the highest damage. Suppose the maximum damage is $mx$, then we can avoid $\min(mx, \textit{armor})$ damage. Therefore, the minimum health required is $\sum(\textit{damage}) - \min(mx, \textit{armor}) + 1$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{damage}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入伤害数组 damage 与护甲 armor"]) --> A["初始化总伤害 s = 0 与最大单次伤害 mx = 0"]
    A --> B["遍历 damage 累加 s 并更新 mx"]
    B --> C["护甲抵消最大减免量 min(mx, armor)"]
    C --> D["计算最低初始生命值 s - min(mx, armor) + 1"]
    D --> Z(["返回最低生命值"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2214 Minimum Health to Beat Game.js](./2214%20Minimum%20Health%20to%20Beat%20Game.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-health-to-beat-game/description/
 */

function minimumHealth(damage, armor) {
    let s = 0;
    let mx = 0;
    for (const v of damage){
        mx = Math.max(mx, v);
        s += v;
    }
    return s - Math.min(mx, armor) + 1;
}
```

### Go

> 源码：[2214 Minimum Health to Beat Game.go](./2214%20Minimum%20Health%20to%20Beat%20Game.go)

```go
// @desc see:https://leetcode.com/problems/minimum-health-to-beat-game/description/

func minimumHealth(damage []int, armor int) int64 {
	var s int64
	var mx int
	for _, v := range damage {
		s += int64(v)
		mx = max(mx, v)
	}
	return s - int64(min(mx, armor)) + 1
}
```

### Rust

> 源码：[2214 Minimum Health to Beat Game.rs](./2214%20Minimum%20Health%20to%20Beat%20Game.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-health-to-beat-game/description/

impl Solution {
    pub fn minimum_health(damage: Vec<i32>, armor: i32) -> i64 {
        let mut s = 0i64;
        let mut mx = 0i32;
        for v in damage {
            s += v as i64;
            mx = mx.max(v);
        }
        s - mx.min(armor) as i64 + 1
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2214](https://leetcode.cn/problems/minimum-health-to-beat-game/description/) · [LeetCode #2214](https://leetcode.com/problems/minimum-health-to-beat-game/description/)。
