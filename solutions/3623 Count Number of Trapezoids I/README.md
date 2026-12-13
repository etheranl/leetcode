# [3623. 统计梯形的数目 I (Count Number of Trapezoids I)](https://leetcode.cn/problems/count-number-of-trapezoids-i/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`几何`、`数组`、`哈希表`、`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/count-number-of-trapezoids-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-number-of-trapezoids-i/description/) | 源码：[JavaScript](./3623%20Count%20Number%20of%20Trapezoids%20I.js) · [Go](./3623%20Count%20Number%20of%20Trapezoids%20I.go) · [Rust](./3623%20Count%20Number%20of%20Trapezoids%20I.rs)

## 题目描述

<p data-end="189" data-start="146">给你一个二维整数数组 <code>points</code>，其中 <code>points[i] = [x<sub>i</sub>, y<sub>i</sub>]</code> 表示第 <code>i</code> 个点在笛卡尔平面上的坐标。</p>

<p data-end="579" data-start="405"><strong>水平梯形</strong> 是一种凸四边形，具有&nbsp;<strong data-end="496" data-start="475">至少一对&nbsp;</strong>水平边（即平行于 x 轴的边）。两条直线平行当且仅当它们的斜率相同。</p>

<p data-end="579" data-start="405">返回可以从 <code>points</code> 中任意选择四个不同点组成的&nbsp;<strong>水平梯形 </strong>数量。</p>

<p>由于答案可能非常大，请返回结果对 <code>10<sup>9</sup> + 7</code> 取余数后的值。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">points = [[1,0],[2,0],[3,0],[2,2],[3,2]]</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<p><img alt="" src="./images/desmos-graph-6.png" style="width: 250px; height: 250px;" /> <img alt="" src="./images/desmos-graph-7.png" style="width: 250px; height: 250px;" /> <img alt="" src="./images/desmos-graph-8.png" style="width: 250px; height: 250px;" /></p>

<p>有三种不同方式选择四个点组成一个水平梯形：</p>

<ul>
	<li data-end="247" data-start="193">使用点 <code data-end="213" data-start="206">[1,0]</code>、<code data-end="222" data-start="215">[2,0]</code>、<code data-end="231" data-start="224">[3,2]</code> 和 <code data-end="244" data-start="237">[2,2]</code>。</li>
	<li data-end="305" data-start="251">使用点 <code data-end="271" data-start="264">[2,0]</code>、<code data-end="280" data-start="273">[3,0]</code>、<code data-end="289" data-start="282">[3,2]</code> 和 <code data-end="302" data-start="295">[2,2]</code>。</li>
	<li data-end="361" data-start="309">使用点 <code data-end="329" data-start="322">[1,0]</code>、<code data-end="338" data-start="331">[3,0]</code>、<code data-end="347" data-start="340">[3,2]</code> 和 <code data-end="360" data-start="353">[2,2]</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">points = [[0,0],[1,0],[0,1],[2,1]]</span></p>

<p><strong>输出：</strong> <span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<p><img alt="" src="./images/desmos-graph-5.png" style="width: 250px; height: 250px;" /></p>

<p>只有一种方式可以组成一个水平梯形。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>4 &lt;= points.length &lt;= 10<sup>5</sup></code></li>
	<li><code>–10<sup>8</sup> &lt;= x<sub>i</sub>, y<sub>i</sub> &lt;= 10<sup>8</sup></code></li>
	<li>所有点两两不同。</li>
</ul>

## 解题思路（中文）

### 方法一：枚举

> **思考**
>
> 题目只统计两腰为水平边的梯形，因此一对水平边由同一 $y$ 上至少两点确定。 $n\le 10^5$，枚举四点不可行。
>
> 按 $y$ 分组后，一组 $v$ 个点贡献 $\binom{v}{2}$ 条水平边。两条位于不同 $y$ 的水平边恰确定一个梯形。
>
> 扫描各组，用 $s$ 记录此前水平边总数，当前组贡献 $t$ 条边时累加 $s\cdot t$，再把 $t$ 加入 $s$。对 $10^9+7$ 取模。

根据题目描述，水平边满足 $y$ 坐标相同，因此我们可以根据 $y$ 坐标将点进行分组，统计每个 $y$ 坐标对应的点的数量。

我们用一个哈希表 $\textit{cnt}$ 来存储每个 $y$ 坐标对应的点的数量。对于每个 $y$ 坐标 $y_i$，假设对应的点的数量为 $v$，那么从这些点中选择两点作为水平边的方式有 $\binom{v}{2} = \frac{v(v-1)}{2}$ 种，记为 $t$。

我们用一个变量 $s$ 来记录之前所有 $y$ 坐标对应的水平边的数量之和。那么，我们可以将当前 $y$ 坐标对应的水平边的数量 $t$ 与之前所有 $y$ 坐标对应的水平边的数量之和 $s$ 相乘，得到以当前 $y$ 坐标为一对水平边的梯形的数量，并将其累加到答案中。最后，我们将当前 $y$ 坐标对应的水平边的数量 $t$ 累加到 $s$ 中，以便后续计算。

注意，由于答案可能非常大，我们需要对 $10^9 + 7$ 取余数。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是点的数量。

## Solution Explanation (English)

### Solution 1: Enumeration

> **Thinking**
>
> Only trapezoids with two horizontal sides are counted, so a horizontal side is a pair of points sharing a $y$. Four-point enumeration fails at $n\le 10^5$.
>
> Group by $y$; a group of $v$ points contributes $\binom{v}{2}$ horizontal sides. Any two such sides on distinct $y$ determine one trapezoid.
>
> Scan groups, let $s$ be the number of horizontal sides already seen, add $s\cdot t$ for the current group of $t$ sides, then add $t$ into $s$. Reduce modulo $10^9+7$.

According to the problem description, horizontal edges have the same $y$ coordinate. Therefore, we can group points by their $y$ coordinates and count the number of points for each $y$ coordinate.

We use a hash table $\textit{cnt}$ to store the number of points for each $y$ coordinate. For each $y$ coordinate $y_i$, assuming the number of corresponding points is $v$, the number of ways to select two points from these points as a horizontal edge is $\binom{v}{2} = \frac{v(v-1)}{2}$, denoted as $t$.

We use a variable $s$ to record the sum of the number of horizontal edges for all previous $y$ coordinates. Then, we can multiply the number of horizontal edges $t$ for the current $y$ coordinate by the sum $s$ of the number of horizontal edges for all previous $y$ coordinates to get the number of trapezoids with the current $y$ coordinate as one pair of horizontal edges, and add it to the answer. Finally, we add the number of horizontal edges $t$ for the current $y$ coordinate to $s$ for subsequent calculations.

Note that since the answer may be very large, we need to take the modulo $10^9 + 7$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the number of points.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二维点集 points"]) --> A["用哈希表按纵坐标 y 统计每条水平线上的点数"]
    A --> B["初始化前缀水平边数 s = 0 与答案 ans = 0"]
    B --> C["遍历每组点数 v 计算本组水平边数 t = v * (v - 1) / 2"]
    C --> D["累加梯形数 ans += s * t 并取模"]
    D --> E["更新前缀边数 s += t"]
    E --> Z(["遍历结束返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3623 Count Number of Trapezoids I.js](./3623%20Count%20Number%20of%20Trapezoids%20I.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-number-of-trapezoids-i/description/
 */

/**
 * @param {number[][]} points
 * @return {number}
 */
function countTrapezoids(points) {
    const mod = 1_000_000_007;
    const cnt = new Map();
    for (const p of points){
        cnt.set(p[1], (cnt.get(p[1]) ?? 0) + 1);
    }
    let ans = 0;
    let s = 0;
    for (const v of cnt.values()){
        const t = v * (v - 1) / 2;
        const mul = BigInt(s) * BigInt(t);
        ans = Number((BigInt(ans) + mul) % BigInt(mod));
        s += t;
    }
    return ans;
}
```

### Go

> 源码：[3623 Count Number of Trapezoids I.go](./3623%20Count%20Number%20of%20Trapezoids%20I.go)

```go
// @desc see:https://leetcode.com/problems/count-number-of-trapezoids-i/description/

func countTrapezoids(points [][]int) int {
	const mod = 1_000_000_007
	cnt := make(map[int]int)
	for _, p := range points {
		cnt[p[1]]++
	}

	var ans, s int64
	for _, v := range cnt {
		t := int64(v) * int64(v-1) / 2
		ans = (ans + s*t) % mod
		s += t
	}
	return int(ans)
}
```

### Rust

> 源码：[3623 Count Number of Trapezoids I.rs](./3623%20Count%20Number%20of%20Trapezoids%20I.rs)

```rust
// @desc see:https://leetcode.com/problems/count-number-of-trapezoids-i/description/

use std::collections::HashMap;

impl Solution {
    pub fn count_trapezoids(points: Vec<Vec<i32>>) -> i32 {
        const MOD: i64 = 1_000_000_007;
        let mut cnt: HashMap<i32, i64> = HashMap::new();
        for p in points {
            *cnt.entry(p[1]).or_insert(0) += 1;
        }
        let mut ans = 0i64;
        let mut s = 0i64;
        for &v in cnt.values() {
            let t = v * (v - 1) / 2 % MOD;
            ans = (ans + s * t) % MOD;
            s = (s + t) % MOD;
        }
        ans as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3623](https://leetcode.cn/problems/count-number-of-trapezoids-i/description/) · [LeetCode #3623](https://leetcode.com/problems/count-number-of-trapezoids-i/description/)。
