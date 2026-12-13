# [3648. 覆盖网格的最少传感器数目 (Minimum Sensors to Cover Grid)](https://leetcode.cn/problems/minimum-sensors-to-cover-grid/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-sensors-to-cover-grid/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-sensors-to-cover-grid/description/) | 源码：[JavaScript](./3648%20Minimum%20Sensors%20to%20Cover%20Grid.js) · [Go](./3648%20Minimum%20Sensors%20to%20Cover%20Grid.go) · [Rust](./3648%20Minimum%20Sensors%20to%20Cover%20Grid.rs)

## 题目描述

<p>给你一个 <code>n × m</code> 的网格和一个整数 <code>k</code>。</p>

<p>一个放置在单元格 <code>(r, c)</code> 的传感器可以覆盖所有与 <code>(r, c)</code> 的&nbsp;<strong>切比雪夫距离</strong><strong>不超过</strong> <code>k</code> 的单元格。</p>

<p>两个单元格 <code>(r<sub>1</sub>, c<sub>1</sub>)</code> 和 <code>(r<sub>2</sub>, c<sub>2</sub>)</code> 之间的&nbsp;<strong>切比雪夫距离&nbsp;</strong>为 <code>max(|r<sub>1</sub> − r<sub>2</sub>|,|c<sub>1</sub> − c<sub>2</sub>|)</code>。</p>

<p>你的任务是返回覆盖整个网格所需传感器的&nbsp;<strong>最少&nbsp;</strong>数量。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">n = 5, m = 5, k = 1</span></p>

<p><strong>输出:</strong> <span class="example-io">4</span></p>

<p><strong>解释:</strong></p>

<p>在位置 <code>(0, 3)</code>、<code>(1, 0)</code>、<code>(3, 3)</code> 和 <code>(4, 1)</code> 放置传感器可以确保网格中的每个单元格都被覆盖。因此，答案是 4。</p>
</div>

<p><strong class="example">示例 2:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">n = 2, m = 2, k = 2</span></p>

<p><strong>输出:</strong> <span class="example-io">1</span></p>

<p><strong>解释:</strong></p>

<p>当 <code>k = 2</code> 时，无论传感器放在哪个位置，单个传感器都可以覆盖整个 <code>2 * 2</code> 的网格。因此，答案是 1。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 10<sup>3</sup></code></li>
	<li><code>1 &lt;= m &lt;= 10<sup>3</sup></code></li>
	<li><code>0 &lt;= k &lt;= 10<sup>3</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 每个传感器覆盖以自身为中心、切比雪夫距离不超过 $k$ 的正方形。覆盖 $n\times m$ 网格所需的最少传感器数是网格被 $(2k+1)$ 边长的方块划分的块数。
>
> 一行能被一个传感器覆盖的连续列数为 $2k+1$（边界不足时按实际宽度）。行方向同理。
>
> 答案为 $\lceil n/(2k+1)\rceil\cdot\lceil m/(2k+1)\rceil$。 $k=0$ 时退化为每个格子一个传感器。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> A sensor covers a Chebyshev ball of radius $k$. Covering an $n\times m$ grid is tiling it by squares of side $2k+1$.
>
> One sensor spans $2k+1$ consecutive rows and the same number of columns, clipped at the border.
>
> The count is $\lceil n/(2k+1)\rceil\cdot\lceil m/(2k+1)\rceil$. When $k=0$ every cell needs its own sensor.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入网格尺寸 n, m 与半径 k"]) --> A["计算单个传感器覆盖边长 side = 2k + 1"]
    A --> B["行方向所需块数 rCnt = ceil(n / side)"]
    B --> C["列方向所需块数 cCnt = ceil(m / side)"]
    C --> D["总传感器数 = rCnt × cCnt"]
    D --> Z(["返回最少传感器数目"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3648 Minimum Sensors to Cover Grid.js](./3648%20Minimum%20Sensors%20to%20Cover%20Grid.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-sensors-to-cover-grid/description/
 */

/**
 * @param {number} n
 * @param {number} m
 * @param {number} k
 * @return {number}
 */
var minSensors = function(n, m, k) {
  const side = 2 * k + 1;
  return Math.ceil(n / side) * Math.ceil(m / side);
};
```

### Go

> 源码：[3648 Minimum Sensors to Cover Grid.go](./3648%20Minimum%20Sensors%20to%20Cover%20Grid.go)

```go
// @desc see:https://leetcode.com/problems/minimum-sensors-to-cover-grid/description/

func minSensors(n, m, k int) int {
	size := k*2 + 1
	return ((n-1)/size + 1) * ((m-1)/size + 1)
}
```

### Rust

> 源码：[3648 Minimum Sensors to Cover Grid.rs](./3648%20Minimum%20Sensors%20to%20Cover%20Grid.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-sensors-to-cover-grid/description/

impl Solution {
    pub fn min_sensors(n: i32, m: i32, k: i32) -> i32 {
        let n = n.cast_unsigned();
        let m = m.cast_unsigned();
        let k = k.cast_unsigned();
        let size = 2 * k + 1;

        (n.div_ceil(size) * m.div_ceil(size)).cast_signed()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- Go 题解实现参考自 [EndlessCheng/codeforces-go](https://github.com/EndlessCheng/codeforces-go)。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3648](https://leetcode.cn/problems/minimum-sensors-to-cover-grid/description/) · [LeetCode #3648](https://leetcode.com/problems/minimum-sensors-to-cover-grid/description/)。
