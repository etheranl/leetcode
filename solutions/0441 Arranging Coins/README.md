# [441. 排列硬币 (Arranging Coins)](https://leetcode.cn/problems/arranging-coins/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数学`、`二分查找`
>
> [力扣中文题面](https://leetcode.cn/problems/arranging-coins/description/) · [LeetCode 英文题面](https://leetcode.com/problems/arranging-coins/description/) | 源码：[JavaScript](./441%20Arranging%20Coins.js) · [Go](./441%20Arranging%20Coins.go) · [Rust](./441%20Arranging%20Coins.rs)

## 题目描述

<p>你总共有&nbsp;<code>n</code><em>&nbsp;</em>枚硬币，并计划将它们按阶梯状排列。对于一个由 <code>k</code> 行组成的阶梯，其第 <code>i</code><em> </em>行必须正好有 <code>i</code><em> </em>枚硬币。阶梯的最后一行 <strong>可能</strong> 是不完整的。</p>

<p>给你一个数字&nbsp;<code>n</code><em> </em>，计算并返回可形成 <strong>完整阶梯行</strong> 的总行数。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/arrangecoins1-grid.jpg" style="width: 253px; height: 253px;" />
<pre>
<strong>输入：</strong>n = 5
<strong>输出：</strong>2
<strong>解释：</strong>因为第三行不完整，所以返回 2 。
</pre>

<p><strong>示例 2：</strong></p>
<img alt="" src="./images/arrangecoins2-grid.jpg" style="width: 333px; height: 333px;" />
<pre>
<strong>输入：</strong>n = 8
<strong>输出：</strong>3
<strong>解释：</strong>因为第四行不完整，所以返回 3 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 2<sup>31</sup> - 1</code></li>
</ul>

## 解题思路（中文）

### 方法一：数学推导

> **思考**
>
> 第 $x$ 行用 $x$ 枚硬币，完整行数满足 $x(x+1)/2\le n$。枚举 $x$ 是线性的， $n$ 可达 $2^{31}-1$。
>
> 解不等式得到 $x\le \sqrt{2}\,\sqrt{n+1/8}-1/2$，直接取整。把 $2n$ 拆成 $\sqrt{2}\sqrt{n+1/8}$，减轻中间溢出。
>
> 闭式一次求值，代价为常数次浮点运算。

$(1 + x) \times x / 2 \le n$，求解 $x$。

$(x + 1/2)^2 \le 2n + 1/4$，即 $x \le \sqrt{2n + 1/4} - 1/2$。

由于 $2n$ 可能溢出，故转换为 $x \le \sqrt{2} \times \sqrt{n + 1/8} - 1/2$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Row $x$ costs $x$ coins, so the last full row satisfies $x(x+1)/2\le n$. Scanning $x$ is linear and $n$ can be $2^{31}-1$.
>
> The inequality solves to $x\le \sqrt{2}\,\sqrt{n+1/8}-1/2$. Splitting $2n$ this way avoids an overflow of $2n$ in some languages.
>
> A closed form evaluates in a constant number of floating-point operations.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入硬币总数 n"]) --> A["建立完整阶梯不等式 x 乘 x 加 1 ≤ 2n"]
    A --> B["通过求根公式计算最大非负实根"]
    B --> C["向下取整得 floor((sqrt(8n + 1) - 1) / 2)"]
    C --> Z(["返回完整阶梯行数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[441 Arranging Coins.js](./441%20Arranging%20Coins.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/arranging-coins/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
var arrangeCoins = function (n) {
  return Math.floor((Math.sqrt(8 * n + 1) - 1) / 2);
};
```

### Go

> 源码：[441 Arranging Coins.go](./441%20Arranging%20Coins.go)

```go
// @desc see:https://leetcode.com/problems/arranging-coins/description/

func arrangeCoins(n int) int {
	return int(math.Sqrt(2)*math.Sqrt(float64(n)+0.125) - 0.5)
}
```

### Rust

> 源码：[441 Arranging Coins.rs](./441%20Arranging%20Coins.rs)

```rust
// @desc see:https://leetcode.com/problems/arranging-coins/description/

impl Solution {
    pub fn arrange_coins(n: i32) -> i32 {
        let n = i64::from(n);
        let mut guess = n;

        while guess * (guess + 1) > n * 2 {
            guess = (guess * guess + n * 2) / (guess * 2 + 1);
        }

        guess as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #441](https://leetcode.cn/problems/arranging-coins/description/) · [LeetCode #441](https://leetcode.com/problems/arranging-coins/description/)。
