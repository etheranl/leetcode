# [1217. 玩筹码 (Minimum Cost to Move Chips to The Same Position)](https://leetcode.cn/problems/minimum-cost-to-move-chips-to-the-same-position/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-cost-to-move-chips-to-the-same-position/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-cost-to-move-chips-to-the-same-position/description/) | 源码：[JavaScript](./1217%20Minimum%20Cost%20to%20Move%20Chips%20to%20The%20Same%20Position.js) · [Go](./1217%20Minimum%20Cost%20to%20Move%20Chips%20to%20The%20Same%20Position.go) · [Rust](./1217%20Minimum%20Cost%20to%20Move%20Chips%20to%20The%20Same%20Position.rs)

## 题目描述

<p>有&nbsp;<code>n</code>&nbsp;个筹码。第 <code>i</code> 个筹码的位置是<meta charset="UTF-8" />&nbsp;<code>position[i]</code>&nbsp;。</p>

<p>我们需要把所有筹码移到同一个位置。在一步中，我们可以将第 <code>i</code> 个筹码的位置从&nbsp;<code>position[i]</code>&nbsp;改变为:</p>

<p><meta charset="UTF-8" /></p>

<ul>
	<li><code>position[i] + 2</code>&nbsp;或&nbsp;<code>position[i] - 2</code>&nbsp;，此时&nbsp;<code>cost = 0</code></li>
	<li><code>position[i] + 1</code>&nbsp;或&nbsp;<code>position[i] - 1</code>&nbsp;，此时&nbsp;<code>cost = 1</code></li>
</ul>

<p>返回将所有筹码移动到同一位置上所需要的 <em>最小代价</em> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/chips_e1.jpg" style="height: 217px; width: 750px;" /></p>

<pre>
<strong>输入：</strong>position = [1,2,3]
<strong>输出：</strong>1
<strong>解释：</strong>第一步:将位置3的筹码移动到位置1，成本为0。
第二步:将位置2的筹码移动到位置1，成本= 1。
总成本是1。
</pre>

<p><strong>示例 2：</strong></p>

<p><img alt="" src="./images/chip_e2.jpg" style="height: 306px; width: 750px;" /></p>

<pre>
<strong>输入：</strong>position = [2,2,2,3,3]
<strong>输出：</strong>2
<strong>解释：</strong>我们可以把位置3的两个筹码移到位置2。每一步的成本为1。总成本= 2。
</pre>

<p><strong>示例 3:</strong></p>

<pre>
<strong>输入：</strong>position = [1,1000000000]
<strong>输出：</strong>1
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= position.length &lt;= 100</code></li>
	<li><code>1 &lt;= position[i] &lt;= 10^9</code></li>
</ul>

## 解题思路（中文）

### 方法一：脑筋急转弯

> **思考**
>
> 移动 $2$ 步代价为 $0$，故所有偶数位互通、所有奇数位互通，且互迁代价为 $0$。真正要付费的只有奇偶之间的一步移动，代价为 $1$。
>
> 因此只需把所有筹码先免费聚到某个偶数位和某个奇数位，再把较少的一堆移到另一堆。答案即奇数个数与偶数个数的较小者。

将所有偶数下标的芯片移动到 0 号位置，所有奇数下标的芯片移动到 1 号位置，所有的代价为 0，接下来只需要在 0/1 号位置中选择其中一个较小数量的芯片，移动到另一个位置。所需的最小代价就是那个较小的数量。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为芯片的数量。

## Solution Explanation (English)

### Solution 1: Quick Thinking

> **Thinking**
>
> A move of $2$ costs $0$, so all even positions communicate for free, and all odd positions do likewise. The only paid move is a step of $1$ between parities.
>
> We gather chips onto one even and one odd position at cost $0$, then move the smaller pile to the other. The answer is the minimum of the odd count and the even count.

Move all chips at even indices to position 0, and all chips at odd indices to position 1, all at a cost of 0. Then, choose the position (either 0 or 1) with fewer chips and move these chips to the other position. The minimum cost required is the smaller quantity of chips.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the number of chips.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入筹码位置数组 position"]) --> A["遍历统计奇数位筹码数 a"]
    A --> B["计算偶数位筹码数 b = n - a"]
    B --> C["同奇偶移动零代价，仅奇偶互迁需代价 1"]
    C --> Z(["返回 min(a, b)"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1217 Minimum Cost to Move Chips to The Same Position.js](./1217%20Minimum%20Cost%20to%20Move%20Chips%20to%20The%20Same%20Position.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-cost-to-move-chips-to-the-same-position/description/
 */

/**
 * @param {number[]} position
 * @return {number}
 */
var minCostToMoveChips = function (position) {
    let a = 0;
    for (let v of position) {
        a += v % 2;
    }
    let b = position.length - a;
    return Math.min(a, b);
};
```

### Go

> 源码：[1217 Minimum Cost to Move Chips to The Same Position.go](./1217%20Minimum%20Cost%20to%20Move%20Chips%20to%20The%20Same%20Position.go)

```go
// @desc see:https://leetcode.com/problems/minimum-cost-to-move-chips-to-the-same-position/description/

func minCostToMoveChips(position []int) int {
	a := 0
	for _, p := range position {
		a += p & 1
	}
	b := len(position) - a
	if a < b {
		return a
	}
	return b
}
```

### Rust

> 源码：[1217 Minimum Cost to Move Chips to The Same Position.rs](./1217%20Minimum%20Cost%20to%20Move%20Chips%20to%20The%20Same%20Position.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-cost-to-move-chips-to-the-same-position/description/

impl Solution {
    pub fn min_cost_to_move_chips(position: Vec<i32>) -> i32 {
        let mut even = 0;
        let mut odd = 0;

        for position in position {
            if position & 1 == 0 {
                even += 1;
            } else {
                odd += 1;
            }
        }

        even.min(odd)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1217](https://leetcode.cn/problems/minimum-cost-to-move-chips-to-the-same-position/description/) · [LeetCode #1217](https://leetcode.com/problems/minimum-cost-to-move-chips-to-the-same-position/description/)。
