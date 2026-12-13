# [3100. 换水问题 II (Water Bottles II)](https://leetcode.cn/problems/water-bottles-ii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数学`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/water-bottles-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/water-bottles-ii/description/) | 源码：[JavaScript](./3100%20Water%20Bottles%20II.js) · [Go](./3100%20Water%20Bottles%20II.go) · [Rust](./3100%20Water%20Bottles%20II.rs)

## 题目描述

<p>给你两个整数 <code>numBottles</code> 和 <code>numExchange</code> 。</p>

<p><code>numBottles</code> 代表你最初拥有的满水瓶数量。在一次操作中，你可以执行以下操作之一：</p>

<ul>
	<li>喝掉任意数量的满水瓶，使它们变成空水瓶。</li>
	<li>用 <code>numExchange</code> 个空水瓶交换一个满水瓶。然后，将 <code>numExchange</code> 的值增加 1 。</li>
</ul>

<p>注意，你不能使用相同的 <code>numExchange</code> 值交换多批空水瓶。例如，如果 <code>numBottles == 3</code> 并且 <code>numExchange == 1</code> ，则不能用 <code>3</code> 个空水瓶交换成 <code>3</code> 个满水瓶。</p>

<p>返回你 <strong>最多</strong> 可以喝到多少瓶水。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>
<img alt="" src="./images/exampleone1.png" style="width: 948px; height: 482px; padding: 10px; background: #fff; border-radius: .5rem;" />
<pre>
<strong>输入：</strong>numBottles = 13, numExchange = 6
<strong>输出：</strong>15
<strong>解释：</strong>上表显示了满水瓶的数量、空水瓶的数量、numExchange 的值，以及累计喝掉的水瓶数量。
</pre>

<p><strong class="example">示例 2：</strong></p>
<img alt="" src="./images/example231.png" style="width: 990px; height: 642px; padding: 10px; background: #fff; border-radius: .5rem;" />
<pre>
<strong>输入：</strong>numBottles = 10, numExchange = 3
<strong>输出：</strong>13
<strong>解释：</strong>上表显示了满水瓶的数量、空水瓶的数量、numExchange 的值，以及累计喝掉的水瓶数量。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= numBottles &lt;= 100 </code></li>
	<li><code>1 &lt;= numExchange &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 兑换阈值每次成功后都会加一，若试图用闭式公式一次算出总瓶数，需处理空瓶与递增阈值之间的二次关系，推导并不轻松。 $n$ 与 $\textit{numExchange}$ 至多为 $100$，按规则逐步兑换的循环次数与 $\sqrt{n}$ 同阶，足以在时限内完成。
>
> 注意到满瓶可先全部喝掉，此后能否继续只取决于当前空瓶数是否不少于阈值。每换一瓶便喝掉它，空瓶净减 $\textit{numExchange}-1$，阈值同时加一。
>
> 因此先把 $\textit{numBottles}$ 计入答案，再在空瓶不少于当前阈值时减去阈值、阈值加一、答案与空瓶各加一。循环结束时的累计瓶数即为最多能喝到的数量。

我们可以在一开始就喝掉所有的满水瓶，因此初始时我们喝到的水数量为 $\textit{numBottles}$。然后我们不断地进行以下操作：

- 如果当前有 $\textit{numExchange}$ 个空水瓶，我们就可以用它们换一瓶满水瓶，换完后， $\textit{numExchange}$ 的值增加 $1$。然后，我们喝掉这瓶水，喝到的水数量增加 $1$，空水瓶数量增加 $1$。
- 如果当前没有 $\textit{numExchange}$ 个空水瓶，那么我们就不能再换水了，此时我们就可以停止操作。

我们不断地进行上述操作，直到我们无法再换水为止。最终我们喝到的水的数量就是答案。

时间复杂度 $O(\sqrt{n})$，空间复杂度 $O(1)$。其中 $n$ 是初始的满水瓶数量。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> Each successful exchange increments the threshold, so a closed form must track a quadratic relation between empties and the growing cost. Both $n$ and $\textit{numExchange}$ are at most $100$, and a direct loop runs in $O(\sqrt{n})$, which fits the limits.
>
> All full bottles can be drunk first. Afterwards the only question is whether the empty count is at least the current threshold. Exchanging one bottle, drinking it, and incrementing the threshold reduces empties by $\textit{numExchange}-1$.
>
> Add $\textit{numBottles}$ to the answer, then while empties are enough subtract the threshold, increment it, and add one drunk bottle. The accumulated count is the maximum number of bottles drunk.

We can drink all the full water bottles at the beginning, so initially the amount of water we drink is $\textit{numBottles}$. Then, we repeatedly perform the following operations:

- If we currently have $\textit{numExchange}$ empty bottles, we can exchange them for one full bottle. After the exchange, the value of $\textit{numExchange}$ increases by $1$. Then, we drink this bottle, increasing the total amount of water drunk by $1$, and the number of empty bottles increases by $1$.
- If we do not have $\textit{numExchange}$ empty bottles, we cannot exchange for more water and should stop.

We repeat the above process until we can no longer exchange bottles. The total amount of water drunk is the answer.

The time complexity is $O(\sqrt{n})$, and the space complexity is $O(1)$, where $n$ is the initial number of full bottles.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 numBottles 与 numExchange"]) --> A["先喝完所有满瓶, 初始化 ans = numBottles"]
    A --> B{"空瓶 numBottles ≥ numExchange?"}
    B -->|"是"| C["消耗 numExchange 个空瓶换 1 瓶"]
    C --> D["喝掉新瓶: 空瓶加 1, 答案加 1, 阈值加 1"]
    D --> B
    B -->|"否"| Z(["返回最大喝水瓶数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3100 Water Bottles II.js](./3100%20Water%20Bottles%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/water-bottles-ii/description/
 */

/**
 * @param {number} numBottles
 * @param {number} numExchange
 * @return {number}
 */
function maxBottlesDrunk(numBottles, numExchange) {
    let ans = numBottles;
    while(numBottles >= numExchange){
        numBottles -= numExchange;
        ++numExchange;
        ++ans;
        ++numBottles;
    }
    return ans;
}
```

### Go

> 源码：[3100 Water Bottles II.go](./3100%20Water%20Bottles%20II.go)

```go
// @desc see:https://leetcode.com/problems/water-bottles-ii/description/

func maxBottlesDrunk(numBottles int, numExchange int) int {
	ans := numBottles
	for numBottles >= numExchange {
		numBottles -= numExchange
		numExchange++
		ans++
		numBottles++
	}
	return ans
}
```

### Rust

> 源码：[3100 Water Bottles II.rs](./3100%20Water%20Bottles%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/water-bottles-ii/description/

impl Solution {
    pub fn max_bottles_drunk(mut num_bottles: i32, mut num_exchange: i32) -> i32 {
        let mut ans = num_bottles;

        while num_bottles >= num_exchange {
            num_bottles -= num_exchange;
            num_exchange += 1;
            ans += 1;
            num_bottles += 1;
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3100](https://leetcode.cn/problems/water-bottles-ii/description/) · [LeetCode #3100](https://leetcode.com/problems/water-bottles-ii/description/)。
