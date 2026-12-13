# [1518. 换水问题 (Water Bottles)](https://leetcode.cn/problems/water-bottles/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数学`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/water-bottles/description/) · [LeetCode 英文题面](https://leetcode.com/problems/water-bottles/description/) | 源码：[JavaScript](./1518%20Water%20Bottles.js) · [Go](./1518%20Water%20Bottles.go) · [Rust](./1518%20Water%20Bottles.rs)

## 题目描述

<p>超市正在促销，你可以用 <code>numExchange</code> 个空水瓶从超市兑换一瓶水。最开始，你一共购入了 <code>numBottles</code> 瓶水。</p>

<p>如果喝掉了水瓶中的水，那么水瓶就会变成空的。</p>

<p>给你两个整数 <code>numBottles</code> 和 <code>numExchange</code> ，返回你 <strong>最多</strong> 可以喝到多少瓶水。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><strong><img alt="" src="./images/sample_1_1875.png" style="height: 240px; width: 480px;" /></strong></p>

<pre>
<strong>输入：</strong>numBottles = 9, numExchange = 3
<strong>输出：</strong>13
<strong>解释：</strong>你可以用 <code>3</code> 个空瓶兑换 1 瓶水。
所以最多能喝到 9 + 3 + 1 = 13 瓶水。
</pre>

<p><strong>示例 2：</strong></p>

<p><img alt="" src="./images/sample_2_1875.png" style="height: 240px; width: 790px;" /></p>

<pre>
<strong>输入：</strong>numBottles = 15, numExchange = 4
<strong>输出：</strong>19
<strong>解释：</strong>你可以用 <code>4</code> 个空瓶兑换 1 瓶水。
所以最多能喝到 15 + 3 + 1 = 19 瓶水。
</pre>

<p>&nbsp;</p>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= numBottles &lt;= 100</code></li>
	<li><code>2 &lt;= numExchange &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 喝完的空瓶可按 $\textit{numExchange}$ 个兑换一瓶新酒，问总共能喝多少瓶。数值上限不大，按轮次模拟兑换即可，无需闭式。
>
> 先喝掉手上的 $\textit{numBottles}$ 瓶。每当空瓶数不少于兑换阈值，就拿出 $\textit{numExchange}$ 个空瓶换回一瓶，喝完后又多一个空瓶，净减少 $\textit{numExchange}-1$ 个空瓶并给答案加一。直到不够兑换为止。

我们可以直接模拟整个过程。

初始时，我们有 $\textit{numBottles}$ 瓶水，因此可以喝到 `ans = numBottles` 瓶水，然后得到 $\textit{numBottles}$ 个空瓶子。

接下来，如果我们有 $\textit{numExchange}$ 个空瓶子，那么我们可以用它们兑换一瓶水并喝掉，此时我们剩余的空瓶子数量为 `numBottles - numExchange + 1`，然后我们累加喝到的水的数量，即 $\textit{ans} = \textit{ans} + 1$。

最后，返回 $\textit{ans}$ 即可。

时间复杂度 $O(\frac{\textit{numBottles}}{\textit{numExchange}})$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Empty bottles exchange for a full one every $\textit{numExchange}$ empties; we want the total number drunk. The values are small enough to simulate each exchange rather than seek a closed form.
>
> Drink the initial $\textit{numBottles}$ first. Whenever the empty count is at least the rate, spend $\textit{numExchange}$ empties for one full bottle; after drinking it, the empty count falls by $\textit{numExchange}-1$ and the answer grows by one. Stop when a further exchange is impossible.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 numBottles 与 numExchange"]) --> A["先喝光初始瓶数：ans = numBottles，空瓶 b = numBottles"]
    A --> B{"b ≥ numExchange?"}
    B -->|"是"| C["兑换 1 瓶喝下：b -= numExchange - 1 且 ans++"]
    C --> B
    B -->|"否"| Z(["返回总饮用瓶数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1518 Water Bottles.js](./1518%20Water%20Bottles.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/water-bottles/description/
 */

/**
 * @param {number} numBottles
 * @param {number} numExchange
 * @return {number}
 */
var numWaterBottles = function (numBottles, numExchange) {
    let ans = numBottles;
    for (; numBottles >= numExchange; ++ans) {
        numBottles -= numExchange - 1;
    }
    return ans;
};
```

### Go

> 源码：[1518 Water Bottles.go](./1518%20Water%20Bottles.go)

```go
// @desc see:https://leetcode.com/problems/water-bottles/description/

func numWaterBottles(numBottles int, numExchange int) int {
	ans := numBottles
	for ; numBottles >= numExchange; ans++ {
		numBottles -= (numExchange - 1)
	}
	return ans
}
```

### Rust

> 源码：[1518 Water Bottles.rs](./1518%20Water%20Bottles.rs)

```rust
// @desc see:https://leetcode.com/problems/water-bottles/description/

impl Solution {
    pub fn num_water_bottles(num_bottles: i32, num_exchange: i32) -> i32 {
        (num_bottles * num_exchange - 1) / (num_exchange - 1)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1518](https://leetcode.cn/problems/water-bottles/description/) · [LeetCode #1518](https://leetcode.com/problems/water-bottles/description/)。
