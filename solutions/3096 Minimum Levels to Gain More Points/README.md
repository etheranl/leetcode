# [3096. 得到更多分数的最少关卡数目 (Minimum Levels to Gain More Points)](https://leetcode.cn/problems/minimum-levels-to-gain-more-points/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-levels-to-gain-more-points/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-levels-to-gain-more-points/description/) | 源码：[JavaScript](./3096%20Minimum%20Levels%20to%20Gain%20More%20Points.js) · [Go](./3096%20Minimum%20Levels%20to%20Gain%20More%20Points.go) · [Rust](./3096%20Minimum%20Levels%20to%20Gain%20More%20Points.rs)

## 题目描述

<p>给你一个长度为 <code>n</code>&nbsp;的二进制数组&nbsp;<code>possible</code>&nbsp;。</p>

<p>Alice 和 Bob 正在玩一个有 <code>n</code> 个关卡的游戏，游戏中有一些关卡是 <strong>困难</strong>&nbsp;模式，其他的关卡是 <strong>简单</strong>&nbsp;模式。如果&nbsp;<code>possible[i] == 0</code>&nbsp;，那么第&nbsp;<code>i</code> 个关卡是 <strong>困难</strong>&nbsp;模式，两个玩家&nbsp;<strong>都不可能</strong> 通过。一个玩家通过一个简单模式的关卡可以获得 <code>1</code>&nbsp;分，遇到困难模式的关卡将失去 <code>1</code>&nbsp;分。</p>

<p>游戏的一开始，Alice 将从第 <code>0</code>&nbsp;级开始 <strong>按顺序</strong> 完成一些关卡，然后 Bob 会完成剩下的所有关卡。</p>

<p>假设两名玩家都采取最优策略，目的是&nbsp;<strong>最大化</strong>&nbsp;自己的得分，Alice 想知道自己&nbsp;<strong>最少</strong> 需要完成多少个关卡，才能获得比 Bob 更多的分数。</p>

<p>请你返回 Alice 获得比 Bob 更多的分数所需要完成的 <strong>最少</strong> 关卡数目，如果 <strong>无法</strong>&nbsp;达成，那么返回 <code>-1</code>&nbsp;。</p>

<p><strong>注意</strong>，每个玩家都至少需要完成&nbsp;<code>1</code> 个关卡。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>possible = [1,0,1,0]</span></p>

<p><span class="example-io"><b>输出：</b>1</span></p>

<p><strong>解释：</strong></p>

<p>我们来看一下 Alice 可以完成的关卡数目：</p>

<ul>
	<li>如果 Alice 只完成关卡 0 ，Bob 完成剩下的所有关卡，那么 Alice 获得 1 分，Bob 获得 -1 + 1 - 1 = -1 分。</li>
	<li>如果 Alice 完成到关卡 1 ，Bob 完成剩下的所有关卡，那么 Alice 获得&nbsp;1 - 1 = 0 分，Bob 获得 1 - 1 = 0 分。</li>
	<li>如果 Alice 完成到关卡 2 ，Bob 完成剩下的所有关卡，那么 Alice 获得&nbsp;1 - 1 + 1 = 1 分，Bob 获得 -1 分。</li>
</ul>

<p>Alice 需要完成至少一个关卡获得更多的分数。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>possible = [1,1,1,1,1]</span></p>

<p><span class="example-io"><b>输出：</b>3</span></p>

<p><strong>解释：</strong></p>

<p>我们来看一下 Alice 可以完成的关卡数目：</p>

<ul>
	<li>如果 Alice 只完成关卡 0 ，Bob 完成剩下的所有关卡，那么 Alice 获得 1 分，Bob 获得 4 分。</li>
	<li>如果 Alice 完成到关卡 1 ，Bob 完成剩下的所有关卡，那么 Alice 获得&nbsp;2 分，Bob 获得 3 分。</li>
	<li>如果 Alice 完成到关卡 2 ，Bob 完成剩下的所有关卡，那么 Alice 获得&nbsp;3 分，Bob 获得 2&nbsp;分。</li>
	<li>如果 Alice 完成到关卡 3&nbsp;，Bob 完成剩下的所有关卡，那么 Alice 获得 4&nbsp;分，Bob 获得 1&nbsp;分。</li>
</ul>

<p>Alice 需要完成至少三个关卡获得更多的分数。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>possible = [0,0]</span></p>

<p><span class="example-io"><b>输出：</b>-1</span></p>

<p><strong>解释：</strong></p>

<p>两名玩家只能各完成 1 个关卡，Alice 完成关卡 0 得到 -1 分，Bob 完成关卡 1 得到 -1 分。两名玩家得分相同，所以 Alice 无法得到更多分数。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= n == possible.length &lt;= 10<sup>5</sup></code></li>
	<li><code>possible[i]</code>&nbsp;要么是&nbsp;<code>0</code>&nbsp;要么是&nbsp;<code>1</code> 。</li>
</ul>

## 解题思路（中文）

### 方法一：枚举

> **思考**
>
> 前缀归玩家一、后缀归玩家二，通关 $+1$、失败 $-1$，要求玩家一得分严格更大且至少留一关给对方。 $n \le 10^5$。
>
> 总分 $s$ 固定，玩家一拿前 $i$ 关得分 $t$ 时，对方为 $s-t$，条件即 $t>s-t$。
>
> 先算 $s$，再扫前 $n-1$ 个位置累加 $t$ 并判断。

我们先计算得到两个玩家能得到的分数和，记为 $s$。

然后我们从小到大枚举玩家 $1$ 能完成的关卡数目 $i$，计算玩家 $1$ 得到的分数和 $t$，如果 $t > s - t$，那么玩家 $1$ 需要完成的关卡数目就是 $i$。

如果枚举完前 $n - 1$ 个关卡都没有找到满足条件的 $i$，那么就返回 $-1$。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组的长度。

## Solution Explanation (English)

### Solution 1: Enumeration

> **Thinking**
>
> The prefix goes to player one and the suffix to player two; a clear is $+1$ and a fail is $-1$. Player one must score strictly more and leave at least one level. $n \le 10^5$.
>
> The total $s$ is fixed. After $i$ levels player one has $t$ and the opponent has $s-t$, so we need $t>s-t$.
>
> Compute $s$, then accumulate $t$ over the first $n-1$ positions and test the inequality.

First, we calculate the sum of the scores that both players can get, denoted as $s$.

Then, we enumerate the number of levels that player 1 can complete, denoted as $i$, in ascending order. We calculate the sum of the scores that player 1 gets, denoted as $t$. If $t > s - t$, then the number of levels that player 1 needs to complete is $i$.

If we have enumerated the first $n - 1$ levels and have not found a satisfying $i$, then we return $-1$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入关卡数组 possible"]) --> A["遍历计算所有关卡总分 s"]
    A --> B["初始化玩家一得分 t = 0"]
    B --> C["枚举玩家一完成前 i 关 i 从 1 到 n-1"]
    C --> D["累加第 i-1 关得分到 t"]
    D --> E{"t 大于 s - t?"}
    E -->|"是"| F(["返回当前关卡数 i"])
    E -->|"否"| C
    C -->|"枚举结束未命中"| Z(["返回 -1"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3096 Minimum Levels to Gain More Points.js](./3096%20Minimum%20Levels%20to%20Gain%20More%20Points.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-levels-to-gain-more-points/description/
 */

/**
 * @param {number[]} possible
 * @return {number}
 */
function minimumLevels(possible) {
    const s = possible.reduce((acc, x)=>acc + (x === 0 ? -1 : 1), 0);
    let t = 0;
    for(let i = 1; i < possible.length; ++i){
        t += possible[i - 1] === 0 ? -1 : 1;
        if (t > s - t) {
            return i;
        }
    }
    return -1;
}
```

### Go

> 源码：[3096 Minimum Levels to Gain More Points.go](./3096%20Minimum%20Levels%20to%20Gain%20More%20Points.go)

```go
// @desc see:https://leetcode.com/problems/minimum-levels-to-gain-more-points/description/

func minimumLevels(possible []int) int {
	s := 0
	for _, x := range possible {
		if x == 0 {
			x = -1
		}
		s += x
	}
	t := 0
	for i, x := range possible[:len(possible)-1] {
		if x == 0 {
			x = -1
		}
		t += x
		if t > s-t {
			return i + 1
		}
	}
	return -1
}
```

### Rust

> 源码：[3096 Minimum Levels to Gain More Points.rs](./3096%20Minimum%20Levels%20to%20Gain%20More%20Points.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-levels-to-gain-more-points/description/

impl Solution {
    pub fn minimum_levels(possible: Vec<i32>) -> i32 {
        let to_score = |&x| x * 2 - 1;
        let sum = possible.iter().map(to_score).sum::<i32>();
        let mut acc = 0;

        (1..)
            .zip(possible[..possible.len() - 1].iter().map(to_score))
            .find_map(|(i, score)| {
                acc += score;

                (acc * 2 > sum).then_some(i)
            })
            .unwrap_or(-1)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3096](https://leetcode.cn/problems/minimum-levels-to-gain-more-points/description/) · [LeetCode #3096](https://leetcode.com/problems/minimum-levels-to-gain-more-points/description/)。
