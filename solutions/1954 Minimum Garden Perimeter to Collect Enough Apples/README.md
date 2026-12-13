# [1954. 收集足够苹果的最小花园周长 (Minimum Garden Perimeter to Collect Enough Apples)](https://leetcode.cn/problems/minimum-garden-perimeter-to-collect-enough-apples/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数学`、`二分查找`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-garden-perimeter-to-collect-enough-apples/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-garden-perimeter-to-collect-enough-apples/description/) | 源码：[JavaScript](./1954%20Minimum%20Garden%20Perimeter%20to%20Collect%20Enough%20Apples.js) · [Go](./1954%20Minimum%20Garden%20Perimeter%20to%20Collect%20Enough%20Apples.go) · [Rust](./1954%20Minimum%20Garden%20Perimeter%20to%20Collect%20Enough%20Apples.rs)

## 题目描述

<p>给你一个用无限二维网格表示的花园，<strong>每一个</strong>&nbsp;整数坐标处都有一棵苹果树。整数坐标&nbsp;<code>(i, j)</code>&nbsp;处的苹果树有 <code>|i| + |j|</code>&nbsp;个苹果。</p>

<p>你将会买下正中心坐标是 <code>(0, 0)</code>&nbsp;的一块 <strong>正方形土地</strong>&nbsp;，且每条边都与两条坐标轴之一平行。</p>

<p>给你一个整数&nbsp;<code>neededApples</code>&nbsp;，请你返回土地的&nbsp;<strong>最小周长</strong>&nbsp;，使得&nbsp;<strong>至少</strong>&nbsp;有<strong>&nbsp;</strong><code>neededApples</code>&nbsp;个苹果在土地&nbsp;<strong>里面或者边缘上</strong>。</p>

<p><code>|x|</code>&nbsp;的值定义为：</p>

<ul>
	<li>如果&nbsp;<code>x &gt;= 0</code>&nbsp;，那么值为&nbsp;<code>x</code></li>
	<li>如果&nbsp;<code>x &lt;&nbsp;0</code>&nbsp;，那么值为&nbsp;<code>-x</code></li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/1627790803-qcBKFw-image.png" style="width: 442px; height: 449px;" />
<pre>
<b>输入：</b>neededApples = 1
<b>输出：</b>8
<b>解释：</b>边长长度为 1 的正方形不包含任何苹果。
但是边长为 2 的正方形包含 12 个苹果（如上图所示）。
周长为 2 * 4 = 8 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>neededApples = 13
<b>输出：</b>16
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<b>输入：</b>neededApples = 1000000000
<b>输出：</b>5040
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= neededApples &lt;= 10<sup>15</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：数学 + 枚举

> **思考**
>
> 边长为 $2x$ 的正方形内苹果数为 $2x(x+1)(2x+1)$，周长为 $8x$。 $\textit{neededApples}$ 很大，但 $x$ 只需立方根量级。
>
> 自 $x=1$ 递增直到公式达到需求，返回 $8x$。

假设正方形右上角坐标为 $(n, n)$，那么它的边长为 $2n$，周长为 $8n$，里面的苹果总数为：

$$
\begin{aligned}
&\sum_{x=-n}^{n} \sum_{y=-n}^{n} |x| + |y| \\
\end{aligned}
$$

由于 $x$ 和 $y$ 是对称的，所以可以化简为：

$$
\begin{aligned}
&\sum_{x=-n}^{n} \sum_{y=-n}^{n} |x| + |y| \\
&= 2 \sum_{x=-n}^{n} \sum_{y=-n}^{n} |x| \\
&= 2 \sum_{x=-n}^{n} (2n + 1) |x| \\
&= 2 (2n + 1) \sum_{x=-n}^{n} |x| \\
&= 2n(n+1)(2n+1)
\end{aligned}
$$

所以，我们只需要枚举 $n$，直到找到第一个满足 $2n(n+1)(2n+1) \geq \textit{neededApples}$ 的 $n$ 即可。

时间复杂度 $O(m^{\frac{1}{3}})$，空间复杂度 $O(1)$。其中 $m$ 为 $\textit{neededApples}$ 的值。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> A square with corner $(x,x)$ contains $2x(x+1)(2x+1)$ apples and has perimeter $8x$. $x$ is on the order of a cube root.
>
> Increment $x$ from $1$ until the formula meets the demand and return $8x$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入所需苹果数 neededApples"]) --> A["初始化花园半边长 x = 1"]
    A --> B["计算边长 2x 区域内苹果数 total = 2x(x+1)(2x+1)"]
    B --> C{"total 小于 neededApples?"}
    C -->|"是"| D["半边长扩大: x++"]
    C -->|"否"| Z(["返回最小周长 8 × x"])
    D --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1954 Minimum Garden Perimeter to Collect Enough Apples.js](./1954%20Minimum%20Garden%20Perimeter%20to%20Collect%20Enough%20Apples.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-garden-perimeter-to-collect-enough-apples/description/
 */

/**
 * @param {number} neededApples
 * @return {number}
 */
function minimumPerimeter(neededApples) {
    let x = 1;
    while(2 * x * (x + 1) * (2 * x + 1) < neededApples){
        ++x;
    }
    return 8 * x;
}
```

### Go

> 源码：[1954 Minimum Garden Perimeter to Collect Enough Apples.go](./1954%20Minimum%20Garden%20Perimeter%20to%20Collect%20Enough%20Apples.go)

```go
// @desc see:https://leetcode.com/problems/minimum-garden-perimeter-to-collect-enough-apples/description/

func minimumPerimeter(neededApples int64) int64 {
	var x int64 = 1
	for 2*x*(x+1)*(2*x+1) < neededApples {
		x++
	}
	return 8 * x
}
```

### Rust

> 源码：[1954 Minimum Garden Perimeter to Collect Enough Apples.rs](./1954%20Minimum%20Garden%20Perimeter%20to%20Collect%20Enough%20Apples.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-garden-perimeter-to-collect-enough-apples/description/

impl Solution {
    pub fn minimum_perimeter(num: i64) -> i64 {
        let num = num.cast_unsigned();

        #[expect(clippy::cast_precision_loss, reason = "optimal")]
        let mut x = ((num / 4) as f64).cbrt() as u64;

        loop {
            x = (x * x * (x * 8 + 6) + num) / (x * (x * 12 + 12) + 2);

            let count = x * (x * (x * 4 + 6) + 2);

            if count <= num {
                if count < num {
                    x += 1;
                }

                break;
            }
        }

        (x * 8) as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1954](https://leetcode.cn/problems/minimum-garden-perimeter-to-collect-enough-apples/description/) · [LeetCode #1954](https://leetcode.com/problems/minimum-garden-perimeter-to-collect-enough-apples/description/)。
