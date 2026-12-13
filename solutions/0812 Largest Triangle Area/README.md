# [812. 最大三角形面积 (Largest Triangle Area)](https://leetcode.cn/problems/largest-triangle-area/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`几何`、`数组`、`数学`、`多边形`
>
> [力扣中文题面](https://leetcode.cn/problems/largest-triangle-area/description/) · [LeetCode 英文题面](https://leetcode.com/problems/largest-triangle-area/description/) | 源码：[JavaScript](./812%20Largest%20Triangle%20Area.js) · [Go](./812%20Largest%20Triangle%20Area.go) · [Rust](./812%20Largest%20Triangle%20Area.rs)

## 题目描述

<p>给你一个由 <strong>X-Y</strong> 平面上的点组成的数组 <code>points</code> ，其中 <code>points[i] = [x<sub>i</sub>, y<sub>i</sub>]</code> 。从其中取任意三个不同的点组成三角形，返回能组成的最大三角形的面积。与真实值误差在 <code>10<sup>-5</sup></code> 内的答案将会视为正确答案<strong>。</strong></p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>
<img alt="" src="./images/1027.png" style="height: 369px; width: 450px;" />
<pre>
<strong>输入：</strong>points = [[0,0],[0,1],[1,0],[0,2],[2,0]]
<strong>输出：</strong>2.00000
<strong>解释：</strong>输入中的 5 个点如上图所示，红色的三角形面积最大。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>points = [[1,0],[0,0],[0,1]]
<strong>输出：</strong>0.50000
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>3 &lt;= points.length &lt;= 50</code></li>
	<li><code>-50 &lt;= x<sub>i</sub>, y<sub>i</sub> &lt;= 50</code></li>
	<li>给出的所有点 <strong>互不相同</strong></li>
</ul>

## 解题思路（中文）

### 方法一：枚举三点面积公式

> **思考**
>
> 最大三角形面积由三点叉积的一半给出。点数至多 $50$，三重枚举约 $10^5$ 次可接受。
>
> 对每组三点用向量叉积取绝对值的一半，维护全局最大值。共线三点面积为 $0$，不会干扰答案。

给定平面上三点 $(x_1, y_1)$, $(x_2, y_2)$, $(x_3, y_3)$，其面积公式为：

$$S = \frac{1}{2} \left| x_1y_2 + x_2y_3 + x_3y_1 - x_1y_3 - x_2y_1 - x_3y_2 \right|$$

我们可以枚举所有的三点组合，计算面积的最大值。

时间复杂度 $O(n^3)$，空间复杂度 $O(1)$。其中 $n$ 是点的数量。

## Solution Explanation (English)

### Solution: Enumerate Triangle Area Formula

> **Thinking**
>
> The area of a triangle is half the absolute cross product of two sides. With at most $50$ points, a triple loop is acceptable.
>
> Enumerate every triple, take $|u\times v|/2$, and keep the maximum. Collinear triples contribute $0$ and do not affect the answer.

Given three points $(x_1, y_1)$, $(x_2, y_2)$, $(x_3, y_3)$ on a plane, the area formula is:

$$S = \frac{1}{2} \left| x_1y_2 + x_2y_3 + x_3y_1 - x_1y_3 - x_2y_1 - x_3y_2 \right|$$

We can enumerate all combinations of three points and calculate the maximum area.

The time complexity is $O(n^3)$, and the space complexity is $O(1)$, where $n$ is the number of points.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入点集 points"]) --> A["初始化最大面积 ans = 0"]
    A --> B["三重循环枚举三点组合 (p1, p2, p3)"]
    B --> C["计算向量 (p2 - p1) 与 (p3 - p1)"]
    C --> D["由叉积绝对值一半算出面积并更新 ans"]
    D --> E{"全部三点组合枚举完毕?"}
    E -->|"否"| B
    E -->|"是"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[812 Largest Triangle Area.js](./812%20Largest%20Triangle%20Area.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/largest-triangle-area/description/
 */

/**
 * @param {number[][]} points
 * @return {number}
 */
function largestTriangleArea(points) {
    let ans = 0;
    for (const [x1, y1] of points){
        for (const [x2, y2] of points){
            for (const [x3, y3] of points){
                const u1 = x2 - x1, v1 = y2 - y1;
                const u2 = x3 - x1, v2 = y3 - y1;
                const t = Math.abs(u1 * v2 - u2 * v1) / 2;
                ans = Math.max(ans, t);
            }
        }
    }
    return ans;
}
```

### Go

> 源码：[812 Largest Triangle Area.go](./812%20Largest%20Triangle%20Area.go)

```go
// @desc see:https://leetcode.com/problems/largest-triangle-area/description/

func largestTriangleArea(points [][]int) float64 {
	ans := 0.0
	for _, p1 := range points {
		x1, y1 := p1[0], p1[1]
		for _, p2 := range points {
			x2, y2 := p2[0], p2[1]
			for _, p3 := range points {
				x3, y3 := p3[0], p3[1]
				u1, v1 := x2-x1, y2-y1
				u2, v2 := x3-x1, y3-y1
				t := float64(abs(u1*v2-u2*v1)) / 2.0
				ans = math.Max(ans, t)
			}
		}
	}
	return ans
}

func abs(x int) int {
	if x < 0 {
		return -x
	}
	return x
}
```

### Rust

> 源码：[812 Largest Triangle Area.rs](./812%20Largest%20Triangle%20Area.rs)

```rust
// @desc see:https://leetcode.com/problems/largest-triangle-area/description/

impl Solution {
    pub fn largest_triangle_area(points: Vec<Vec<i32>>) -> f64 {
        let mut ans: f64 = 0.0;
        for point1 in &points {
            let (x1, y1) = (point1[0], point1[1]);
            for point2 in &points {
                let (x2, y2) = (point2[0], point2[1]);
                for point3 in &points {
                    let (x3, y3) = (point3[0], point3[1]);
                    let u1 = x2 - x1;
                    let v1 = y2 - y1;
                    let u2 = x3 - x1;
                    let v2 = y3 - y1;
                    let t = ((u1 * v2 - u2 * v1) as f64).abs() / 2.0;
                    ans = ans.max(t);
                }
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #812](https://leetcode.cn/problems/largest-triangle-area/description/) · [LeetCode #812](https://leetcode.com/problems/largest-triangle-area/description/)。
