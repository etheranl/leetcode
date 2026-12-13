# [1515. 服务中心的最佳位置 (Best Position for a Service Centre)](https://leetcode.cn/problems/best-position-for-a-service-centre/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`几何`、`数组`、`数学`、`随机化`
>
> [力扣中文题面](https://leetcode.cn/problems/best-position-for-a-service-centre/description/) · [LeetCode 英文题面](https://leetcode.com/problems/best-position-for-a-service-centre/description/) | 源码：[JavaScript](./1515%20Best%20Position%20for%20a%20Service%20Centre.js) · [Go](./1515%20Best%20Position%20for%20a%20Service%20Centre.go) · [Rust](./1515%20Best%20Position%20for%20a%20Service%20Centre.rs)

## 题目描述

<p>一家快递公司希望在新城市建立新的服务中心。公司统计了该城市所有客户在二维地图上的坐标，并希望能够以此为依据为新的服务中心选址：使服务中心 <strong>到所有客户的欧几里得距离的总和最小</strong> 。</p>

<p>给你一个数组 <code>positions</code> ，其中 <code>positions[i] = [x<sub>i</sub>, y<sub>i</sub>]</code> 表示第 <code>i</code> 个客户在二维地图上的位置，返回到所有客户的 <strong>欧几里得距离的最小总和 。</strong></p>

<p>换句话说，请你为服务中心选址，该位置的坐标 <code>[x<sub>centre</sub>, y<sub>centre</sub>]</code> 需要使下面的公式取到最小值：</p>

<p><img alt="" src="./images/q4_edited.jpg" /></p>

<p>与真实值误差在 <code>10<sup>-5</sup></code>之内的答案将被视作正确答案。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/q4_e1.jpg" /></p>

<pre>
<strong>输入：</strong>positions = [[0,1],[1,0],[1,2],[2,1]]
<strong>输出：</strong>4.00000
<strong>解释：</strong>如图所示，你可以选 [x<sub>centre</sub>, y<sub>centre</sub>] = [1, 1] 作为新中心的位置，这样一来到每个客户的距离就都是 1，所有距离之和为 4 ，这也是可以找到的最小值。
</pre>

<p><strong>示例 2：</strong></p>

<p><img alt="" src="./images/q4_e3.jpg" /></p>

<pre>
<strong>输入：</strong>positions = [[1,1],[3,3]]
<strong>输出：</strong>2.82843
<strong>解释：</strong>欧几里得距离可能的最小总和为 sqrt(2) + sqrt(2) = 2.82843
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= positions.length &lt;= 50</code></li>
	<li><code>positions[i].length == 2</code></li>
	<li><code>0 &lt;= x<sub>i</sub>, y<sub>i</sub>&nbsp;&lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：梯度下降法

> **思考**
>
> 几何中位（费马—韦伯点）使到各客户的欧氏距离之和最小，目标函数对平面坐标可微但没有简单闭式。客户数不大，允许迭代逼近，误差不超过 $10^{-5}$。
>
> 从质心出发做梯度下降：梯度是各点方向单位向量之和。学习率按 $0.999$ 衰减，并在距离为零处加上微小分母以免除零。步长分量均小于 $10^{-6}$ 时停止，返回当前距离和。

我们可以先设定一个初始的服务中心位置为所有客户坐标的几何中心 $(x, y)$。接下来，使用梯度下降法不断迭代，设定一个学习率 $\alpha=0.5$，衰减率 $\textit{decay}=0.999$。每次一次迭代，计算当前位置到所有客户的距离之和，然后计算当前位置的梯度，最后更新当前位置。当梯度的绝对值都小于 $10^{-6}$ 时，停止迭代，返回当前位置到所有客户的距离之和。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> The geometric median minimizes the sum of Euclidean distances to the customers. The objective is differentiable in the plane but has no simple closed form. The instance is small enough for iterative approximation within $10^{-5}$.
>
> Start at the centroid and descend the gradient, which is the sum of unit vectors toward the clients. Decay the learning rate by $0.999$, and add a tiny term in the denominator to avoid division by zero on a client. Stop when both step components fall below $10^{-6}$, and return the current distance sum.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入客户坐标集 positions"]) --> A["计算几何中心 (x, y)，置初始步长 alpha = 0.5"]
    A --> B["累加各点到 (x, y) 的归一化方向向量得梯度"]
    B --> C["沿负梯度按 alpha 移动 (x, y)，并令 alpha *= 0.999"]
    C --> D{"单步移动分量均 小于 1e-6?"}
    D -->|"否"| B
    D -->|"是"| Z(["计算并返回到所有客户的欧氏距离之和"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1515 Best Position for a Service Centre.js](./1515%20Best%20Position%20for%20a%20Service%20Centre.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/best-position-for-a-service-centre/description/
 */

/**
 * @param {number[][]} positions
 * @return {number}
 */
function getMinDistSum(positions) {
    const n = positions.length;
    let [x, y] = [
        0,
        0
    ];
    for (const [px, py] of positions){
        x += px;
        y += py;
    }
    x /= n;
    y /= n;
    const decay = 0.999;
    const eps = 1e-6;
    let alpha = 0.5;
    while(true){
        let [gradX, gradY] = [
            0,
            0
        ];
        let dist = 0;
        for (const [px, py] of positions){
            const a = x - px;
            const b = y - py;
            const c = Math.sqrt(a * a + b * b);
            gradX += a / (c + 1e-8);
            gradY += b / (c + 1e-8);
            dist += c;
        }
        const dx = gradX * alpha;
        const dy = gradY * alpha;
        if (Math.abs(dx) <= eps && Math.abs(dy) <= eps) {
            return dist;
        }
        x -= dx;
        y -= dy;
        alpha *= decay;
    }
}
```

### Go

> 源码：[1515 Best Position for a Service Centre.go](./1515%20Best%20Position%20for%20a%20Service%20Centre.go)

```go
// @desc see:https://leetcode.com/problems/best-position-for-a-service-centre/description/

func getMinDistSum(positions [][]int) float64 {
	n := len(positions)
	var x, y float64
	for _, p := range positions {
		x += float64(p[0])
		y += float64(p[1])
	}
	x /= float64(n)
	y /= float64(n)
	const decay float64 = 0.999
	const eps float64 = 1e-6
	var alpha float64 = 0.5
	for {
		var gradX, gradY float64
		var dist float64
		for _, p := range positions {
			a := x - float64(p[0])
			b := y - float64(p[1])
			c := math.Sqrt(a*a + b*b)
			gradX += a / (c + 1e-8)
			gradY += b / (c + 1e-8)
			dist += c
		}
		dx := gradX * alpha
		dy := gradY * alpha
		if math.Abs(dx) <= eps && math.Abs(dy) <= eps {
			return dist
		}
		x -= dx
		y -= dy
		alpha *= decay
	}
}
```

### Rust

> 源码：[1515 Best Position for a Service Centre.rs](./1515%20Best%20Position%20for%20a%20Service%20Centre.rs)

```rust
// @desc see:https://leetcode.com/problems/best-position-for-a-service-centre/description/

// See <https://en.wikipedia.org/wiki/Geometric_median>.

use std::f64::consts;

impl Solution {
    fn iterate(positions: &[(f64, f64)], guess: (f64, f64)) -> Option<(f64, f64)> {
        let mut result = (0.0, 0.0);
        let mut denominator = 0.0;

        for &(x, y) in positions {
            let distance = (guess.0 - x).hypot(guess.1 - y);

            if distance < f64::EPSILON {
                return None;
            }

            result.0 += x / distance;
            result.1 += y / distance;
            denominator += 1.0 / distance;
        }

        result.0 /= denominator;
        result.1 /= denominator;

        Some(result)
    }

    pub fn get_min_dist_sum(positions: Vec<Vec<i32>>) -> f64 {
        const INITIAL_GUESS: (f64, f64) = (consts::E + consts::PI, consts::E / consts::PI);

        let positions = positions
            .into_iter()
            .map(|position| {
                let [x, y] = position.try_into().ok().unwrap();

                (f64::from(x), f64::from(y))
            })
            .collect::<Box<_>>();

        let mut guess = INITIAL_GUESS;

        while let Some(better_guess) = Self::iterate(&positions, guess) {
            let dx = better_guess.0 - guess.0;
            let dy = better_guess.1 - guess.1;

            guess = better_guess;

            if dx.mul_add(dx, dy * dy) < f64::EPSILON {
                break;
            }
        }

        positions.iter().map(|&(x, y)| (guess.0 - x).hypot(guess.1 - y)).sum()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1515](https://leetcode.cn/problems/best-position-for-a-service-centre/description/) · [LeetCode #1515](https://leetcode.com/problems/best-position-for-a-service-centre/description/)。
