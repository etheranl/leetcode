# [3259. 超级饮料的最大强化能量 (Maximum Energy Boost From Two Drinks)](https://leetcode.cn/problems/maximum-energy-boost-from-two-drinks/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-energy-boost-from-two-drinks/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-energy-boost-from-two-drinks/description/) | 源码：[JavaScript](./3259%20Maximum%20Energy%20Boost%20From%20Two%20Drinks.js) · [Go](./3259%20Maximum%20Energy%20Boost%20From%20Two%20Drinks.go) · [Rust](./3259%20Maximum%20Energy%20Boost%20From%20Two%20Drinks.rs)

## 题目描述

<p>来自未来的体育科学家给你两个整数数组 <code>energyDrinkA</code> 和 <code>energyDrinkB</code>，数组长度都等于 <code>n</code>。这两个数组分别代表 A、B 两种不同能量饮料每小时所能提供的强化能量。</p>

<p>你需要每小时饮用一种能量饮料来 <strong>最大化 </strong>你的总强化能量。然而，如果从一种能量饮料切换到另一种，你需要等待一小时来梳理身体的能量体系（在那个小时里你将不会获得任何强化能量）。</p>

<p>返回在接下来的 <code>n</code> 小时内你能获得的<strong> 最大 </strong>总强化能量。</p>

<p><strong>注意 </strong>你可以选择从饮用任意一种能量饮料开始。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong>energyDrinkA<span class="example-io"> = [1,3,1], </span>energyDrinkB<span class="example-io"> = [3,1,1]</span></p>

<p><strong>输出：</strong><span class="example-io">5</span></p>

<p><strong>解释：</strong></p>

<p>要想获得 5 点强化能量，需要选择只饮用能量饮料 A（或者只饮用 B）。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong>energyDrinkA<span class="example-io"> = [4,1,1], </span>energyDrinkB<span class="example-io"> = [1,1,3]</span></p>

<p><strong>输出：</strong><span class="example-io">7</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>第一个小时饮用能量饮料 A。</li>
	<li>切换到能量饮料 B ，在第二个小时无法获得强化能量。</li>
	<li>第三个小时饮用能量饮料 B ，并获得强化能量。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == energyDrinkA.length == energyDrinkB.length</code></li>
	<li><code>3 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= energyDrinkA[i], energyDrinkB[i] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 每小时喝 A 或 B，换饮料须空一小时。 $n\le 10^5$，枚举切换点不可行。第 $i$ 小时的最优只依赖上一小时喝的是哪一种。
>
> $f[i][0]$ / $f[i][1]$ 分别为第 $i$ 小时选 A / B 的最大能量：可继续同一种并加上当日值，或从上一种「空档」转移而不加当日。答案取最后一行较大者。

我们定义 $f[i][0]$ 表示在第 $i$ 小时选择能量饮料 A 获得的最大强化能量，定义 $f[i][1]$ 表示在第 $i$ 小时选择能量饮料 B 获得的最大强化能量。初始时 $f[0][0] = \textit{energyDrinkA}[0]$, $f[0][1] = \textit{energyDrinkB}[0]$。答案为 $\max(f[n - 1][0], f[n - 1][1])$。

对于 $i > 0$，我们有以下状态转移方程：

$$
\begin{aligned}
f[i][0] & = \max(f[i - 1][0] + \textit{energyDrinkA}[i], f[i - 1][1]) \\
f[i][1] & = \max(f[i - 1][1] + \textit{energyDrinkB}[i], f[i - 1][0])
\end{aligned}
$$

最后返回 $\max(f[n - 1][0], f[n - 1][1])$ 即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为数组的长度。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> Each hour we drink A or B, and switching costs a clean hour. $n\le 10^5$ forbids enumerating switch points. The optimum at hour $i$ depends only on which drink was last chosen.
>
> $f[i][0]$ / $f[i][1]$ are the best scores ending on A / B: continue the same drink and add today's value, or come from the other drink as a clean gap without adding. The answer is the larger last-row entry.

We define $f[i][0]$ to represent the maximum boost energy obtained by choosing energy drink A at the $i$-th hour, and $f[i][1]$ to represent the maximum boost energy obtained by choosing energy drink B at the $i$-th hour. Initially, $f[0][0] = \textit{energyDrinkA}[0]$, $f[0][1] = \textit{energyDrinkB}[0]$. The answer is $\max(f[n - 1][0], f[n - 1][1])$.

For $i > 0$, we have the following state transition equations:

$$
\begin{aligned}
f[i][0] & = \max(f[i - 1][0] + \textit{energyDrinkA}[i], f[i - 1][1]) \\
f[i][1] & = \max(f[i - 1][1] + \textit{energyDrinkB}[i], f[i - 1][0])
\end{aligned}
$$

Finally, return $\max(f[n - 1][0], f[n - 1][1])$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 energyDrinkA 与 energyDrinkB"]) --> A["初始化 f[0][0] = A[0], f[0][1] = B[0]"]
    A --> B["遍历小时 i = 1 到 n - 1"]
    B --> C["f[i][0] = max(f[i-1][0] + A[i], f[i-1][1])"]
    C --> D["f[i][1] = max(f[i-1][1] + B[i], f[i-1][0])"]
    D --> E{"所有小时处理完毕?"}
    E -->|"否"| B
    E -->|"是"| Z(["返回 max(f[n-1][0], f[n-1][1])"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3259 Maximum Energy Boost From Two Drinks.js](./3259%20Maximum%20Energy%20Boost%20From%20Two%20Drinks.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-energy-boost-from-two-drinks/description/
 */

/**
 * @param {number[]} energyDrinkA
 * @param {number[]} energyDrinkB
 * @return {number}
 */
function maxEnergyBoost(energyDrinkA, energyDrinkB) {
    const n = energyDrinkA.length;
    const f = Array.from({
        length: n
    }, ()=>[
            0,
            0
        ]);
    f[0][0] = energyDrinkA[0];
    f[0][1] = energyDrinkB[0];
    for(let i = 1; i < n; i++){
        f[i][0] = Math.max(f[i - 1][0] + energyDrinkA[i], f[i - 1][1]);
        f[i][1] = Math.max(f[i - 1][1] + energyDrinkB[i], f[i - 1][0]);
    }
    return Math.max(...f[n - 1]);
}
```

### Go

> 源码：[3259 Maximum Energy Boost From Two Drinks.go](./3259%20Maximum%20Energy%20Boost%20From%20Two%20Drinks.go)

```go
// @desc see:https://leetcode.com/problems/maximum-energy-boost-from-two-drinks/description/

func maxEnergyBoost(energyDrinkA []int, energyDrinkB []int) int64 {
	n := len(energyDrinkA)
	f := make([][2]int64, n)
	f[0][0] = int64(energyDrinkA[0])
	f[0][1] = int64(energyDrinkB[0])
	for i := 1; i < n; i++ {
		f[i][0] = max(f[i-1][0]+int64(energyDrinkA[i]), f[i-1][1])
		f[i][1] = max(f[i-1][1]+int64(energyDrinkB[i]), f[i-1][0])
	}
	return max(f[n-1][0], f[n-1][1])
}
```

### Rust

> 源码：[3259 Maximum Energy Boost From Two Drinks.rs](./3259%20Maximum%20Energy%20Boost%20From%20Two%20Drinks.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-energy-boost-from-two-drinks/description/

impl Solution {
    pub fn max_energy_boost(energy_drink_a: Vec<i32>, energy_drink_b: Vec<i32>) -> i64 {
        let [energy_drink_a, energy_drink_b] =
            [energy_drink_a, energy_drink_b].map(|v| v.into_iter().map(i32::cast_unsigned).collect::<Vec<_>>());

        let (max_boost_1, max_boost_2, _) =
            energy_drink_a
                .iter()
                .zip(&energy_drink_b)
                .fold((0, 0, 0), |cache, (&boost_1, &boost_2)| {
                    let [boost_1, boost_2] = [boost_1, boost_2].map(u64::from);

                    (
                        (cache.0).max(cache.2) + boost_1,
                        (cache.1).max(cache.2) + boost_2,
                        cache.0.max(cache.1),
                    )
                });

        max_boost_1.max(max_boost_2).cast_signed()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3259](https://leetcode.cn/problems/maximum-energy-boost-from-two-drinks/description/) · [LeetCode #3259](https://leetcode.com/problems/maximum-energy-boost-from-two-drinks/description/)。
