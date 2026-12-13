# [478. 在圆内随机生成点 (Generate Random Point in a Circle)](https://leetcode.cn/problems/generate-random-point-in-a-circle/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`几何`、`数学`、`拒绝采样`、`随机化`
>
> [力扣中文题面](https://leetcode.cn/problems/generate-random-point-in-a-circle/description/) · [LeetCode 英文题面](https://leetcode.com/problems/generate-random-point-in-a-circle/description/) | 源码：[JavaScript](./478%20Generate%20Random%20Point%20in%20a%20Circle.js) · [Go](./478%20Generate%20Random%20Point%20in%20a%20Circle.go) · [Rust](./478%20Generate%20Random%20Point%20in%20a%20Circle.rs)

## 题目描述

<p>给定圆的半径和圆心的位置，实现函数 <code>randPoint</code> ，在圆中产生均匀随机点。</p>

<p>实现&nbsp;<code>Solution</code>&nbsp;类:</p>

<ul>
	<li><code>Solution(double radius, double x_center, double y_center)</code>&nbsp;用圆的半径&nbsp;<code>radius</code>&nbsp;和圆心的位置<code> (x_center, y_center)</code> 初始化对象</li>
	<li><code>randPoint()</code>&nbsp;返回圆内的一个随机点。圆周上的一点被认为在圆内。答案作为数组返回 <code>[x, y]</code> 。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入: 
</strong>["Solution","randPoint","randPoint","randPoint"]
[[1.0, 0.0, 0.0], [], [], []]
<strong>输出: </strong>[null, [-0.02493, -0.38077], [0.82314, 0.38945], [0.36572, 0.17248]]
<strong>解释:</strong>
Solution solution = new Solution(1.0, 0.0, 0.0);
solution.randPoint ();//返回[-0.02493，-0.38077]
solution.randPoint ();//返回[0.82314,0.38945]
solution.randPoint ();//返回[0.36572,0.17248]</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>0 &lt;&nbsp;radius &lt;= 10<sup>8</sup></code></li>
	<li><code>-10<sup>7</sup>&nbsp;&lt;= x_center, y_center &lt;= 10<sup>7</sup></code></li>
	<li><code>randPoint</code> 最多被调用&nbsp;<code>3 * 10<sup>4</sup></code>&nbsp;次</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 圆盘上均匀采样。若半径均匀、角度均匀，点会往圆心挤。面积元是 $r\,dr\,d\theta$，应对 $r^2$ 均匀。
>
> 取 $\textit{length}=\sqrt{U(0,R^2)}$，角度 $U(0,2\pi)$，再化为直角坐标并加上圆心。
>
> 对半径平方开方，使环形面积与概率成正比，采样才均匀。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> We need a uniform point in a disk. A uniform radius plus a uniform angle piles points near the center. The area element is $r\,dr\,d\theta$, so $r^2$ should be uniform.
>
> Draw $\textit{length}=\sqrt{U(0,R^2)}$ and an angle $U(0,2\pi)$, convert to Cartesian, and add the center.
>
> The square root of a uniform square-radius makes ring area proportional to probability.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入圆半径 radius 与圆心坐标 (x, y)"]) --> A["按面积均匀分布生成随机半径 r = radius * sqrt(U(0, 1))"]
    A --> B["生成均匀随机极角 theta = U(0, 2 * pi)"]
    B --> C["转换为直角坐标 [x + r * cos(theta), y + r * sin(theta)]"]
    C --> Z(["返回圆内随机点坐标"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[478 Generate Random Point in a Circle.js](./478%20Generate%20Random%20Point%20in%20a%20Circle.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/generate-random-point-in-a-circle/description/
 */

/**
 * @param {number} radius
 * @param {number} x_center
 * @param {number} y_center
 */
var Solution = function (radius, x_center, y_center) {
  this.radius = radius;
  this.x = x_center;
  this.y = y_center;
};

/**
 * @return {number[]}
 */
Solution.prototype.randPoint = function () {
  const r = this.radius * Math.sqrt(Math.random()), theta = 2 * Math.PI * Math.random();
  return [this.x + r * Math.cos(theta), this.y + r * Math.sin(theta)];
};
```

### Go

> 源码：[478 Generate Random Point in a Circle.go](./478%20Generate%20Random%20Point%20in%20a%20Circle.go)

```go
// @desc see:https://leetcode.com/problems/generate-random-point-in-a-circle/description/

import (
	"math"
	"math/rand"
	"time"
)

type Solution struct {
	r float64
	x float64
	y float64
}

func Constructor(radius float64, x_center float64, y_center float64) Solution {
	rand.Seed(time.Now().UnixNano())
	return Solution{radius, x_center, y_center}
}

func (this *Solution) RandPoint() []float64 {
	/*
	   a := angle()
	   r := this.r * math.Sqrt(rand.Float64())
	   x := r * math.Cos(a) + this.x
	   y := r * math.Sin(a) + this.y
	   return []float64{x, y}*/
	for {
		rx := 2*rand.Float64() - 1.0
		ry := 2*rand.Float64() - 1.0
		x := this.r * rx
		y := this.r * ry
		if x*x+y*y <= this.r*this.r {
			return []float64{x + this.x, y + this.y}
		}
	}
}

func angle() float64 {
	return rand.Float64() * 2 * math.Pi
}

/**
 * Your Solution object will be instantiated and called as such:
 * obj := Constructor(radius, x_center, y_center);
 * param_1 := obj.RandPoint();
 */
```

### Rust

> 源码：[478 Generate Random Point in a Circle.rs](./478%20Generate%20Random%20Point%20in%20a%20Circle.rs)

```rust
// @desc see:https://leetcode.com/problems/generate-random-point-in-a-circle/description/

struct Solution {
    radius: f64,
    x_center: f64,
    y_center: f64,
    seed: u64,
}

impl Solution {
    fn new(radius: f64, x_center: f64, y_center: f64) -> Self {
        Self {
            radius,
            x_center,
            y_center,
            seed: 0x9e3779b97f4a7c15,
        }
    }

    fn next_f64(&mut self) -> f64 {
        let mut x = self.seed;
        x ^= x << 13;
        x ^= x >> 7;
        x ^= x << 17;
        self.seed = x;
        ((x >> 11) as f64) * (1.0 / ((1u64 << 53) as f64))
    }

    fn rand_point(&mut self) -> Vec<f64> {
        let r = self.next_f64().sqrt() * self.radius;
        let theta = self.next_f64() * 2.0 * std::f64::consts::PI;
        vec![self.x_center + r * theta.cos(), self.y_center + r * theta.sin()]
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Go 题解实现参考自 [halfrost/LeetCode-Go](https://github.com/halfrost/LeetCode-Go)（MIT）。
- Rust 题解实现参考自 [tan-wei/leetcode-rust](https://github.com/tan-wei/leetcode-rust)。
- 题目来源：[力扣中文 #478](https://leetcode.cn/problems/generate-random-point-in-a-circle/description/) · [LeetCode #478](https://leetcode.com/problems/generate-random-point-in-a-circle/description/)。
