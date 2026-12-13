# [4050. 得到恰好 N 分的最少天数 (Minimum Days to Score Exactly N Points)](https://leetcode.cn/problems/minimum-days-to-score-exactly-n-points/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数学`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-days-to-score-exactly-n-points/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-days-to-score-exactly-n-points/description/) | 源码：[JavaScript](./4050%20Minimum%20Days%20to%20Score%20Exactly%20N%20Points.js) · [Go](./4050%20Minimum%20Days%20to%20Score%20Exactly%20N%20Points.go) · [Rust](./4050%20Minimum%20Days%20to%20Score%20Exactly%20N%20Points.rs)

## 题目描述

<p>给你一个整数 <code>n</code>，表示目标分数。</p>

<p>你的分数初始为 0，每天你既可以&nbsp;<strong>获得&nbsp;</strong>分数，也可以&nbsp;<strong>跳过&nbsp;</strong>。</p>

<p>分数是在连胜期间获得的。在连胜的第一天，你获得 1 分，第二天获得 2 分，第三天获得 3 分，依此类推。<strong>跳过&nbsp;</strong>一天将获得&nbsp;<strong>零分&nbsp;</strong>并&nbsp;<strong>重置&nbsp;</strong>连胜，因此下一次你获得分数时，将再次从 1 开始。</p>

<p>返回达到&nbsp;<strong>恰好&nbsp;</strong>为 <code>n</code> 的分数所需的&nbsp;<strong>最少&nbsp;</strong>天数（包括所有跳过的天数）。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 2</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>第 1 天：获得 1 分。分数为 1。</li>
	<li>第 2 天：跳过，这会重置连胜。如果今天获得分数会加上 2 分，从而使分数超过 <code>n = 2</code>。</li>
	<li>第 3 天：连胜已重置，因此获得 1 分。在 3 天内分数恰好达到 <code>n = 2</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 9</span></p>

<p><strong>输出：</strong> <span class="example-io">6</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>第 1 到 3 天：获得 1、2 和 3 分。分数为 <code>1 + 2 + 3 = 6</code>。</li>
	<li>第 4 天：跳过，这会重置连胜。</li>
	<li>第 5 和 6 天：获得 1 和 2 分。在 6 天内分数恰好达到 <code>6 + 1 + 2 = 9</code>。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 12</span></p>

<p><strong>输出：</strong> <span class="example-io">7</span></p>

<p><strong>解释：</strong>​​​​​​​</p>

<ul>
	<li>第 1 到 3 天：获得 1、2 和 3 分。分数为 <code>1 + 2 + 3 = 6</code>。</li>
	<li>第 4 天：跳过，这会重置连胜。</li>
	<li>第 5 到 7 天：获得 1、2 和 3 分。在 7 天内分数恰好达到 <code>6 + 1 + 2 + 3 = 12</code>。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 得分由若干段连胜拼成：一段长度为 $j$ 的连胜贡献三角数 $j(j+1)/2$。段与段之间必须插入一天跳过才能重置；最后一段之后不必再跳。
>
> $n = 10^5$，按天模拟或搜索分割方案都不合适。把「得到恰好 $i$ 分」做成完全背包：每段连胜是一件物品，费用为天数。
>
> 令 $f[0] = -1$，转移时统一加上 $j + 1$（含一次跳过）。最后一段多算的那次跳过被 $f[0] = -1$ 抵消，答案就是 $f[n]$。

一次连胜持续 $j$ 天，得分是三角数 $s = \frac{j(j+1)}{2}$。两段连胜之间需要恰好一天跳过以重置连胜，而最后一段连胜之后不必再跳过。

定义 $f[i]$ 表示得到恰好 $i$ 分的最少天数。令 $f[0] = -1$，其余位置初始化为 $+\infty$。枚举最后一段连胜的长度 $j$（对应得分 $s$），则

$$
f[i] = \min\bigl(f[i],\, f[i - s] + j + 1\bigr)
$$

其中 $j + 1$ 包含这段连胜的 $j$ 天以及一天跳过。 $f[0] = -1$ 使得最后一段连胜不会多算一天跳过：若只用一段长度为 $j$ 的连胜得到 $n$ 分，则 $f[n] = f[0] + j + 1 = j$。

由于 $n \le 10^5$，我们预处理到上限后即可 $O(1)$ 回答询问。 $j$ 最大约为 $\sqrt{2n}$。

时间复杂度 $O(n \sqrt{n})$（预处理），空间复杂度 $O(n)$。单次询问为 $O(1)$。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> The score is a sum of streaks: a streak of length $j$ contributes the triangular number $j(j+1)/2$. Consecutive streaks must be separated by a skip that resets the streak; the last streak needs no trailing skip.
>
> $n = 10^5$ rules out day-by-day simulation and searching over partitions. Treat “exactly $i$ points” as an unbounded knapsack whose items are streaks and whose cost is the number of days.
>
> Set $f[0] = -1$ and always add $j + 1$ (the extra skip) in the transition. The extra skip on the last streak is cancelled by $f[0] = -1$, so the answer is $f[n]$.

A streak of $j$ days scores the triangular number $s = \frac{j(j+1)}{2}$. Two consecutive streaks must be separated by exactly one skipped day that resets the streak, while the last streak needs no extra skip.

Let $f[i]$ be the minimum number of days needed to score exactly $i$ points. Set $f[0] = -1$ and initialize the remaining entries to $+\infty$. Enumerate the length $j$ of the last streak (with score $s$):

$$
f[i] = \min\bigl(f[i],\, f[i - s] + j + 1\bigr)
$$

The $j + 1$ accounts for the $j$ earning days plus one skip. $f[0] = -1$ cancels the extra skip on the last streak: if a single streak of length $j$ already scores $n$, then $f[n] = f[0] + j + 1 = j$.

Since $n \le 10^5$, we precompute up to the limit and answer each query in $O(1)$. The largest useful $j$ is about $\sqrt{2n}$.

The time complexity is $O(n \sqrt{n})$ for preprocessing, and the space complexity is $O(n)$. Each query is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入目标得分 n"]) --> A["初始化完全背包 f[0]=-1, 其余为 INF"]
    A --> B["外层枚举分数 i 从 1 至上限"]
    B --> C["内层枚举连胜长度 j 满足三角数 s ≤ i"]
    C --> D["转移 f[i] = min(f[i], f[i-s] + j + 1)"]
    D --> E{"是否预处理至目标分数 n?"}
    E -->|"否"| B
    E -->|"是"| Z(["返回最少天数 f[n]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[4050 Minimum Days to Score Exactly N Points.js](./4050%20Minimum%20Days%20to%20Score%20Exactly%20N%20Points.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-days-to-score-exactly-n-points/description/
 */

const MX = 100001;
const f = new Array(MX).fill(Infinity);
f[0] = -1;
for(let i = 1; i < MX; i++){
    for(let j = 1; j * (j + 1) / 2 <= i; j++){
        const s = j * (j + 1) / 2;
        f[i] = Math.min(f[i], f[i - s] + j + 1);
    }
}
/**
 * @param {number} n
 * @return {number}
 */
function minDays(n) {
    return f[n];
}
```

### Go

> 源码：[4050 Minimum Days to Score Exactly N Points.go](./4050%20Minimum%20Days%20to%20Score%20Exactly%20N%20Points.go)

```go
// @desc see:https://leetcode.com/problems/minimum-days-to-score-exactly-n-points/description/

const mx = 100001

var f = func() []int {
	f := make([]int, mx)

	for i := range f {
		f[i] = int(^uint(0) >> 1)
	}

	f[0] = -1

	for i := 1; i < mx; i++ {
		for j := 1; j*(j+1)/2 <= i; j++ {
			s := j * (j + 1) / 2
			f[i] = min(f[i], f[i-s]+j+1)
		}
	}

	return f
}()

func minDays(n int) int {
	return f[n]
}
```

### Rust

> 源码：[4050 Minimum Days to Score Exactly N Points.rs](./4050%20Minimum%20Days%20to%20Score%20Exactly%20N%20Points.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-days-to-score-exactly-n-points/description/

use std::sync::OnceLock;

impl Solution {
    pub fn min_days(n: i32) -> i32 {
        static TABLE: OnceLock<Vec<i32>> = OnceLock::new();
        let f = TABLE.get_or_init(|| {
            const MX: usize = 100_001;
            let mut f = vec![i32::MAX / 2; MX];
            f[0] = -1;
            for i in 1..MX {
                let mut j = 1usize;
                while j * (j + 1) / 2 <= i {
                    let s = j * (j + 1) / 2;
                    f[i] = f[i].min(f[i - s] + j as i32 + 1);
                    j += 1;
                }
            }
            f
        });
        f[n as usize]
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #4050](https://leetcode.cn/problems/minimum-days-to-score-exactly-n-points/description/) · [LeetCode #4050](https://leetcode.com/problems/minimum-days-to-score-exactly-n-points/description/)。
